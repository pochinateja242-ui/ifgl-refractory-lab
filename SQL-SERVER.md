# Microsoft SQL Server package — version 2.1.0

This source includes a SQL Server database schema and a connected application repository. SQL Server 2019 or newer and Azure SQL Database are supported targets. The package does not install SQL Server or create a live remote database. The existing SQLite installation remains unchanged until you explicitly configure `IFGL_DB_PROVIDER=sqlserver`.

## 1. Provision the database

Install SQL Server and SQL Server Management Studio (SSMS), or ask your DBA for an instance. In SSMS, run `sqlserver/01-create-database.sql` to create **IFGLRefractoryLab**, then select that database and run `sqlserver/02-schema.sql`. For Azure SQL, create the database through Azure administration and run only the schema script inside it. Database creation and schema installation need DBA permissions; routine application connections do not.

The schema is additive and rerunnable. It creates:

| Object | Purpose |
|---|---|
| IFGLUsers | Login ID, email, role, account state and existing salted password hashes |
| IFGLTests | Owner reference, batch/specimen uniqueness, date, workflow status, version and complete measurements |
| IFGLMasters | Customers, product shapes and quality grades |
| IFGLSpecifications | Acceptance limits, source and revision |
| IFGLBrickDimensions | Registered brick sizes, taper dimensions and tolerances |
| IFGLState | Revision-controlled configuration, deleted master records and restore metadata |
| IFGLAuditEvents | Append-only events with a verified hash chain |
| IFGLTestResults | Reporting view exposing AP, BD, WA, CCS, weights, dimensions and review identities |

Typed relational columns enforce ownership, uniqueness, roles, workflow states and indexes. JSON columns retain full record snapshots, histories, approval specifications and future-compatible fields. Master/specification tables are maintained atomically with the versioned configuration. Use the application to change data; direct SQL edits bypass the laboratory workflow. Audit UPDATE/DELETE is blocked by a trigger and denied to the runtime role. A SQL sysadmin can still control the host/database, so retain independent backups.

## 2. Create a restricted application connection

Your DBA should create a dedicated SQL login and database user, then add that user to the supplied **ifgl_app** database role. Use the SSMS login/user dialogs to enter a private password. Do not use `sa`, `db_owner`, or a schema administrator account for the running application. Example membership after the user exists:

```sql
USE [IFGLRefractoryLab];
ALTER ROLE [ifgl_app] ADD MEMBER [ifgl_runtime];
```

Application Administrators, Operators and laboratory reviewers are managed inside the application. They are separate from the SQL connection account. This package uses SQL authentication over TLS; Windows Integrated Authentication is not configured.

## 3. Configure and connect

Install Node.js 26.13+ and run `npm ci` in the extracted source. Copy `sqlserver/.env.sqlserver.example` to a private `.env.sqlserver` file. Set server, port, database, runtime SQL user and password. Keep the file outside version control. Named instances can use `IFGL_SQL_INSTANCE` instead of `IFGL_SQL_PORT` for native connections; fixed TCP ports are recommended for deployment. The server must accept TCP connections from the application host.

```sh
node --env-file=.env.sqlserver operations/sqlserver-check.mjs
node --env-file=.env.sqlserver server.mjs
```

The first command verifies connectivity, schema version and the audit hash chain. The second starts the application using SQL Server. For a new empty database, create the first Administrator through the setup screen. Production requires a random `IFGL_SETUP_TOKEN` of at least 32 characters, `NODE_ENV=production` and an HTTPS `APP_ORIGIN`. An existing database transfer preserves account credentials; do not initialize a new Administrator before transferring.

If using an automated DBA provisioning connection, `node --env-file=.env.sqlserver operations/sqlserver-init.mjs` applies the schema to an already-created database. Use a separate temporary schema administrator configuration for that command; return to the restricted runtime account afterwards.

TLS encryption and certificate validation are enabled by default. Production refuses disabled encryption or `TrustServerCertificate` bypass. Configure the SQL Server certificate for the hostname you use. For isolated local testing only, the example's trust flag may be changed explicitly. No passwords are printed by the supplied tools.

## 4. Transfer existing SQLite server data

First back up the SQLite installation using its existing backup command. Stop the source application cleanly. Initialize a fresh SQL Server target schema with no users or laboratory data. Then run:

```sh
node --env-file=.env.sqlserver operations/sqlserver-transfer.mjs runtime/ifgl.sqlite
```

Transfer verifies the source database and audit chain, refuses an application lock or nonempty target, and commits users, tests, master configuration and audit events together in one SQL transaction. Password hashes, user identities, previously approved SERVER records and approval snapshots are retained. A transfer event is appended. The source SQLite file is preserved. If records still exist only in an old browser, first use the controlled browser migration in the SQLite application, or import that browser backup through the new SQL-backed application's Data migration page; browser approvals require review again.

Verify accounts, counts, representative test results, approval history and audit integrity before switching users to SQL Server. Switching environment variables does not copy data automatically. Rollback before new SQL writes: stop the application and restart against the preserved SQLite installation. Once users write to SQL Server, do not switch back to the older SQLite snapshot without a controlled reconciliation plan.

## 5. Docker deployment

Follow DEPLOYMENT.md for hostname/HTTPS setup. Add SQL connection settings to the private Compose `.env`. Initialize the database externally, then:

```sh
docker compose -f compose.yaml -f compose.sqlserver.yaml config --quiet
docker compose -f compose.yaml -f compose.sqlserver.yaml up -d --build
```

The override connects to an existing SQL Server; it does not include a SQL Server container or license. SQL Server must be reachable from the container network. The local volume holds the application instance lock; laboratory storage is on SQL Server. Run one application instance because login sessions are process-local. Database transactions use serializable isolation and revision checks. The runtime user cannot install schema or delete users/tests/audit history.

## 6. Backup, reporting and acceptance

Use native SQL Server backups and your DBA's restore plan. `sqlserver/03-backup-restore.sql` contains commented DBA templates. Store verified backups off-server with access restrictions and test recovery. Azure SQL uses service-managed backups and point-in-time restore. SQLite backup/restore commands refuse SQL Server mode.

Reporting example:

```sql
SELECT Batch,Specimen,TestDate,BulkDensityGPerCm3,ApparentPorosityPct,
       WaterAbsorptionPct,PeakLoadKn,ColdCrushingStrengthMPa,Status
FROM dbo.IFGLTestResults
ORDER BY TestDate DESC;
```

Run `npm test` for application regression and SQL adapter contract tests. These SQL adapter tests use a test double to check bound parameters, rollback, revision conflicts and hash verification; they do not establish live database compatibility. No SQL Server, sqlcmd or Docker runtime was available in the preparation environment, so the T-SQL schema and real SQL workflow must be checked on your target.

A real database smoke test is supplied. Create and initialize a disposable database named `IFGL_Test_Acceptance`, configure it in a private environment file with `IFGL_SQL_INTEGRATION=1`, and run:

```sh
node --env-file=.env.sqlserver-test operations/sqlserver-smoke.mjs
```

It requires an empty test database and checks actual SQL persistence, calculations, workflow permissions, approval and audit protection. It leaves clearly synthetic accounts/tests in that disposable database for inspection; it refuses other database names. After passing, repeat installation and workflow acceptance on the intended target configuration. No live database was provisioned as part of package preparation.

Implementation references: [Microsoft Node.js connection guidance](https://learn.microsoft.com/en-us/sql/connect/node-js/step-3-proof-of-concept-connecting-to-sql-using-node-js), [node-mssql driver documentation](https://tediousjs.github.io/node-mssql/), [SQL Server JSON storage](https://learn.microsoft.com/en-us/sql/relational-databases/json/store-json-documents-in-sql-tables).
