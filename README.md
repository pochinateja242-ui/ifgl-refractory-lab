# IFGL Refractory Lab

Version **1.0.0-local** · finalized local prototype · 6 December 2026.

## Start

Requires Node.js 22 or later; no external packages are required. Double-click `Start-IFGL-Lab.cmd`, or run `npm start`. Keep the console open, then visit http://127.0.0.1:4318/. A new installation asks you to create its initial Administrator; the existing installation retains its Administrator credentials. See [START-HERE.md](START-HERE.md).

## Delivered features

- IFGL branding, responsive desktop/mobile browser screens, uniform blue/orange buttons.
- Individual login IDs, emails, roles and passwords. Administrator-only user creation/edit/reset/deactivation/delete/restore, salted scrypt password storage, eight-hour sessions and temporary-password changes. Active limits: unlimited Operators, 15 Lab In Charges, 2 Lab Heads, 2 Administrators.
- Operator experiment entry, draft editing and submission. Lab In Charge may edit measurements during their review stage and submit to Lab Head. Lab Head approves or rejects forwarded entries. Rejection requires a reason.
- Live AP/BD/WA calculations; circular loaded-face CCS; rectangular and linearly tapered volume in dm³ and estimated mass in kg.
- Customer, product, quality and acceptance-specification masters with create/edit/delete/restore. Lab In Charge manages the first three. Lab Head and Administrator manage all four.
- Brick register with named sizes, drawing references and dimension tolerances; two breadths for tapered bricks; searchable selection from test entry and stored under/over-size assessments.
- AP/BD/WA/CCS specification assessment, exception details and translucent red out-of-spec rows. Multiple matching revisions require clarification; they are never arbitrarily selected as a pass.
- Daily/monthly/yearly overview trends, customer/product/grade/date filters and 1800×1050 JPEG downloads. Missing measurements are excluded from period means.
- Result search/filter/pagination, Excel-compatible CSV, printable specimen reports and local activity/JSON backup downloads.
- ISO audit evidence drafts with four property graphs, grouped statistics, full unpaginated result tables, exceptions and approval/edit history; downloadable HTML, CSV, JSON and browser print-to-PDF.
- Separate bearer-authenticated laboratory API with server-side calculations, role/record-ownership checks, review sequencing and optimistic record versions.

## Storage and production boundary

**Accounts and account-management permissions are server-backed. Laboratory records, masters, specifications, drawing register and local activity history still live in browser localStorage.** The browser is not connected to the separate laboratory API. Browser data is not synchronized across devices and is editable by its owner; client-side workflow controls do not provide a production server security boundary. This is a finalized local prototype, not a production Azure/SQL release or a validated electronic-signature system.

Account data persists in `runtime/users.json`. The optional API persists its own independent records in `runtime/lab.json`. Neither file is included in source delivery. Preserve the installed runtime directory and original browser/profile during updates. Never clear browser data without exporting the laboratory backup first. No backup-import wizard or cloud/offline synchronization is implemented.

No default passwords are provided. The retained Administrator account on this machine is unchanged. Additional users can be provisioned through Users. The standalone HTML is now a server launcher and cannot bypass login. Audit exports are drafts requiring authorized review, actual controlled documents and confirmed procedure/calibration evidence before auditor submission.

## Calculations

All specimen weights are grams: AP = (S−D)/(S−W) × 100; BD = D/(S−W) g/cm³; WA = (S−D)/D × 100. BD assumes liquid density 1 g/cm³. Volume = length × mean breadth × depth / 1,000,000 dm³ for dimensions in mm; mean breadth equals breadth 1 for a rectangular solid, or (breadth 1 + breadth 2)/2 for linear taper. Estimated mass (kg) = volume (dm³) × BD (g/cm³). Circular CCS = peak load (kN) × 1,000 / (π × radius² in mm), in MPa. Invalid/nonfinite inputs are rejected. Internal precision is retained; display rounding does not determine pass/fail.

Test references are metadata and do not implement every standard's preparation procedure. Product/grade acceptance limits must come from an approved specification or customer drawing; none are invented from a grade name. See [STANDARDS-AND-SPECIFICATIONS.md](STANDARDS-AND-SPECIFICATIONS.md).

## Source and validation

- `dist/`: editable application HTML, CSS and ES modules (the actual frontend source).
- `server.mjs`, `auth.mjs`, `user-store.mjs`: local app/account service.
- `api.mjs`, `api-server.mjs`: independent optional laboratory API.
- `npm test`: calculation, permission, account and reporting tests.
- `npm run build`: regenerate the standalone server-launcher HTML.
- `npm run release`: syntax/import checks, full tests, rebuild, versioned source ZIP, integrity manifest and verification report.

The release package deliberately excludes live accounts/password hashes, browser test data, tokens, hosting/Git metadata, screenshots and obsolete one-time source-editing scripts. Edit the actual source files rather than rerunning historical migration scripts from the development folder.

## Detailed guides

- [USER-MANAGEMENT.md](USER-MANAGEMENT.md): accounts and login security.
- [API-PERMISSIONS.md](API-PERMISSIONS.md): independent API setup and role matrix.
- [STANDARDS-AND-SPECIFICATIONS.md](STANDARDS-AND-SPECIFICATIONS.md): references and acceptance profiles.
- [ISO-AUDIT-REPORTS.md](ISO-AUDIT-REPORTS.md): evidence report preparation and exports.
- [RELEASE-NOTES.md](RELEASE-NOTES.md): delivery scope and production continuation.
