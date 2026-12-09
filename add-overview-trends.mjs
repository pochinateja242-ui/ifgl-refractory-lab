import {readFile,writeFile} from 'node:fs/promises';
const file=new URL('./dist/app.js',import.meta.url);let app=await readFile(file,'utf8');app="import {installOverviewTrends} from './overview-trends.js?v=trends1';\n"+app;
const start=app.indexOf('function analyticalDashboard(){'),end=app.indexOf('\nlet filters=',start);if(start<0||end<0)throw Error('Overview source boundary not found');
app=app.slice(0,start)+`function overviewRecords(){return state.records.filter(r=>role==='Operator'?r.testedBy===signedIn.id:role==='Administrator'||r.status!=='Draft');}
function analyticalDashboard(){const records=overviewRecords();return title('PHYSICAL PROPERTY LAB','Laboratory overview','Daily, monthly and yearly trends across laboratory physical properties.',newButton())+stats(records)+overviewTrends.view()+'<section class="card" style="margin-top:24px"><div class="card-head"><h3>Recent test results</h3><a class="text-button" href="#tests">View test register</a></div>'+table(records,{limit:6})+'</section>';}
function dashboard(){return analyticalDashboard();}
`+app.slice(end);
app=app.replace('const pages={',"const overviewTrends=installOverviewTrends({getRecords:overviewRecords,render,toast});\nconst pages={");await writeFile(file,app);
const login=new URL('./dist/login-client.js',import.meta.url);await writeFile(login,(await readFile(login,'utf8')).replace('./app.js?v=audit1','./app.js?v=trends1'));
const html=new URL('./dist/index.html',import.meta.url);await writeFile(html,(await readFile(html,'utf8')).replace('login-client.js?v=audit1','login-client.js?v=trends1'));
