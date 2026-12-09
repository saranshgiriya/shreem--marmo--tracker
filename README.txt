Shreem Marmo Customer Tracker
================================

A free, personal-use Progressive Web App (PWA). It is designed to be hosted on GitHub Pages and to keep customer records in the browser's local storage on your device.

Publish
-------
The repository owner can enable GitHub Pages in Settings > Pages, selecting Deploy from a branch, branch `main`, folder `/ (root)`. The app files must remain at the repository root.

Install on iPhone
-----------------
1. Open the published HTTPS Pages address in Safari.
2. Tap Share, then Add to Home Screen, then Add.
3. Open the new Home Screen icon. Use Backup to export JSON regularly.

Privacy and limitations
-----------------------
- Customer records are kept in localStorage in this browser and are not sent to GitHub or an app server.
- GitHub hosts the public application source. Never store customer records in repository files or commit backups.
- Data is not automatically synchronized across devices. Clearing Safari website data may erase it.
- Export a JSON backup regularly. Restoring replaces the currently stored customer list.
- The service worker caches the app shell for offline use after its first successful load. WhatsApp and telephone actions require network/device support.
- Contact selection depends on iOS Safari's available Contacts Picker API; manual entry is always available.
- iOS does not reliably support scheduled web push/reminders for this personal PWA.

Features
--------
Dashboard, pending and overdue follow-ups, factory visit calendar, customer search/status filters, add/edit/delete, contact picker when supported, cellular phone links, WhatsApp chat links, close/reopen, reschedule/move-to-pending, and JSON backup/restore.

This repository includes scalable SVG PWA icons. No paid developer membership, hosting subscription, or external customer-data service is required.
