// Follow-up dates are independent of factory visits. A scheduled or already-visited
// customer with a follow-up date must remain in follow-up lists until the lead is closed.
(function () {
  isPending = function (customer) {
    return customer.status !== 'closed' && (!customer.visitDate || Boolean(customer.followUp));
  };

  isOverdue = function (customer) {
    return customer.status !== 'closed' && Boolean(customer.followUp) && customer.followUp < today();
  };

  renderDashboard = function () {
    const pendingLeads = customers.filter(c => c.status !== 'closed' && !c.visitDate);
    const openCustomers = customers.filter(c => c.status !== 'closed');
    const visits = openCustomers.filter(c => c.visitDate === today());
    const due = openCustomers.filter(c => c.followUp === today());
    const overdue = openCustomers.filter(isOverdue);
    app.innerHTML = `<div class="welcome"><div><p class="eyebrow">YOUR BUSINESS, AT A GLANCE</p><h2>Today</h2><p class="muted">${dateText(today())} · Your customer data stays on this device.</p></div><button class="primary add-large" id="addDash">＋ Add customer</button></div><div class="stats"><button class="stat" data-goto="pending"><span>Pending leads</span><strong>${pendingLeads.length}</strong></button><button class="stat" data-goto="calendar"><span>Visits today</span><strong>${visits.length}</strong></button><button class="stat" data-goto="pending"><span>Follow-ups due</span><strong>${due.length}</strong></button><button class="stat alert" data-goto="pending"><span>Overdue follow-ups</span><strong>${overdue.length}</strong></button></div><div class="two-col"><section class="panel"><div class="section-head"><h3>Follow-ups for today</h3><button class="text-btn" data-goto="pending">View follow-ups</button></div>${list(due,'No follow-ups due today.')}</section><section class="panel"><div class="section-head"><h3>Factory visits today</h3><button class="text-btn" data-goto="calendar">Open calendar</button></div>${list(visits,'No factory visits scheduled for today.')}</section></div>${overdue.length ? `<section class="panel"><div class="section-head"><h3 class="danger-text">Overdue follow-ups</h3><span class="muted">These remain active even after a factory visit.</span></div>${list(overdue)}</section>` : ''}`;
    document.querySelector('#addDash').addEventListener('click', () => openForm());
    app.querySelectorAll('[data-goto]').forEach(button => button.addEventListener('click', () => setView(button.dataset.goto)));
    bindDetails();
  };

  renderPending = function () {
    const items = customers.filter(isPending).sort((a, b) => (a.followUp || '9999').localeCompare(b.followUp || '9999'));
    app.innerHTML = `<div class="page-head"><div><p class="eyebrow">OPEN LEADS & FOLLOW-UPS</p><h2>Pending customers</h2><p class="muted">Customers with follow-up dates stay listed here even when a factory visit is scheduled or completed. Close a lead to stop follow-ups.</p></div><button class="primary" id="addPending">＋ Add customer</button></div>${list(items,'No open leads or follow-ups. Add a customer to get started.')}`;
    document.querySelector('#addPending').addEventListener('click', () => openForm());
    bindDetails();
  };

  render();
})();
