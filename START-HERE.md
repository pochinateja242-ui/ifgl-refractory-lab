# Start IFGL Refractory Lab

Version 1.0.0-local · local prototype handover · 6 December 2026

1. Install Node.js 22 or later if it is not already installed.
2. Extract the source ZIP into its own folder. Do not overwrite an existing installation's runtime folder.
3. Double-click `Start-IFGL-Lab.cmd`, or run `node server.mjs` in the extracted folder. Keep the server window open.
4. Open http://127.0.0.1:4318/ in Edge or Chrome.
5. On a new installation, create the first Administrator using your own chosen credentials. On this existing installation, sign in with your retained Administrator account; no credentials were changed by finalization.
6. Use **Users** to create individual users. There are no default passwords or bundled login accounts.

The installed account directory is `runtime/users.json`. It is deliberately excluded from source delivery. Preserve it when updating an existing installation. Restarting the server signs everyone out but does not reset their credentials. Browser-local lab records and specifications remain in the original browser/profile for this URL. Clearing browser data deletes those records; export the Activity log's JSON backup first. Downloaded backups are preservation artifacts; the app does not yet implement a backup-import wizard.

The standalone `IFGL-Refractory-Lab.html` is a launcher page linking to the server; it does not bypass individual sign-in. If the site becomes unreachable, run the launcher again and keep its console open. Do not launch multiple servers against the same account file. Port 4318 is the local app; port 4319 is reserved for the separate optional laboratory API described in API-PERMISSIONS.md.

Read README.md for the delivered features and the production boundary. This package finalizes the requested local prototype; it is not a deployed Azure/SQL multiuser production laboratory system.
