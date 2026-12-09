// iOS Safari does not provide the native Contacts Picker API. Offer a private
// on-device vCard import instead, while retaining native picker support where available.
(() => {
  const button = document.querySelector('#pickContact');
  const hint = document.querySelector('#contactHint');
  if (!button) return;

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.vcf,text/vcard,text/x-vcard';
  fileInput.hidden = true;
  fileInput.setAttribute('aria-label', 'Choose a contact vCard file');
  document.body.append(fileInput);

  function unescapeVCard(value = '') {
    return value.replace(/\\n/gi, ', ').replace(/\\([\\,;:])/g, '$1').trim();
  }

  function unfold(text) {
    return text.replace(/\r?\n[ \t]/g, '');
  }

  function firstProperty(lines, property) {
    const line = lines.find(row => row.slice(0, row.indexOf(':')).split(';')[0].toUpperCase() === property);
    return line ? line.slice(line.indexOf(':') + 1).trim() : '';
  }

  function decodeCard(text) {
    const lines = unfold(text).split(/\r?\n/);
    const fn = firstProperty(lines, 'FN');
    const n = firstProperty(lines, 'N');
    const name = unescapeVCard(fn || (n ? n.split(';').filter(Boolean).reverse().join(' ') : ''));
    const telLine = lines.find(row => /^TEL(?:;[^:]*)?:/i.test(row));
    const phone = telLine ? unescapeVCard(telLine.slice(telLine.indexOf(':') + 1)) : '';
    const adrLine = lines.find(row => /^ADR(?:;[^:]*)?:/i.test(row));
    let location = '';
    if (adrLine) {
      const parts = adrLine.slice(adrLine.indexOf(':') + 1).split(';').map(unescapeVCard);
      location = [parts[3], parts[4], parts[6]].filter(Boolean).join(', ');
    }
    if (!name && !phone) throw new Error('No name or phone number was found in that contact file.');
    return { name, phone, location };
  }

  function fillFields(contact) {
    if (contact.name) document.querySelector('#name').value = contact.name;
    if (contact.phone) document.querySelector('#phone').value = contact.phone;
    if (contact.location) document.querySelector('#location').value = contact.location;
    if (hint) hint.textContent = 'Contact details filled in. Check them, add any other information, then save.';
  }

  button.addEventListener('click', async event => {
    event.preventDefault();
    event.stopImmediatePropagation();

    if (window.isSecureContext && navigator.contacts && typeof navigator.contacts.select === 'function') {
      try {
        const selected = await navigator.contacts.select(['name', 'tel'], { multiple: false });
        if (selected && selected[0]) {
          fillFields({ name: selected[0].name?.[0] || '', phone: selected[0].tel?.[0] || '' });
          return;
        }
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }

    if (hint) hint.textContent = 'Choose a .vcf contact file. On iPhone: Contacts → open a contact → Share Contact → Save to Files. Then select that file here. Your contact file is read on this device only.';
    fileInput.click();
  }, true);

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      const contact = decodeCard(await file.text());
      fillFields(contact);
    } catch (error) {
      if (hint) hint.textContent = error.message || 'Could not read that contact file. Try sharing the contact as a .vcf file, or enter details manually.';
    } finally {
      fileInput.value = '';
    }
  });
})();
