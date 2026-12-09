import {readFile,writeFile} from 'node:fs/promises';
const file=new URL('./dist/app.js',import.meta.url);let app=await readFile(file,'utf8');app="import {installAuditReporting} from './audit-reporting.js?v=audit1';\n"+app;
app=app.replace('const pages={',"const auditReporting=installAuditReporting({getState:()=>state,getUser:()=>signedIn,download,toast});\nconst auditreports=()=>auditReporting.page();\nconst pages={");
app=app.replace('brickdimensions,users,audit}', 'brickdimensions,users,auditreports,audit}').replace("users:'User management',audit:","users:'User management',auditreports:'ISO audit reports',audit:");
app=app.replace("(a.dataset.page==='users'&&role!=='Administrator')", "(a.dataset.page==='users'&&role!=='Administrator')||(a.dataset.page==='auditreports'&&!['Lab In Charge','Lab Head','Administrator'].includes(role))");await writeFile(file,app);
const htmlFile=new URL('./dist/index.html',import.meta.url);let html=await readFile(htmlFile,'utf8');html=html.replace('<a href="#users"','<a href="#auditreports" data-page="auditreports"><span>▣</span> ISO audit reports</a><a href="#users"').replace('login-client.js?v=accounts1','login-client.js?v=audit1');await writeFile(htmlFile,html);
const loginFile=new URL('./dist/login-client.js',import.meta.url);await writeFile(loginFile,(await readFile(loginFile,'utf8')).replace('./app.js?v=accounts1','./app.js?v=audit1'));
