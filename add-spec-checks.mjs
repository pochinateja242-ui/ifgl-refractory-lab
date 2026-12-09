import {readFile,writeFile} from 'node:fs/promises';
const path=new URL('./dist/app.js',import.meta.url);let app=await readFile(path,'utf8');
app=app.replace('methodReferences,specProperties,validateSpecification','methodReferences,specProperties,validateSpecification,assessSpecification').replace('specifications.js?v=specs1','specifications.js?v=specchecks1');
const helper=`function specificationCell(record){const result=assessSpecification(record,state.specifications||[]);const failed=result.status==='Out of spec';return '<span class="spec-status '+(failed?'out-of-spec':result.status==='Within spec'?'within-spec':'unchecked-spec')+'">'+esc(result.status)+'</span>'+(result.profile?'<span class="cell-secondary">'+esc(result.profile.reference)+' · Rev '+esc(result.profile.revision)+'</span>':'')+result.failures.map(f=>'<span class="spec-failure">'+esc(f.label)+': '+fmt(f.value)+' ('+(f.min!=null?'min '+esc(f.min):'')+(f.min!=null&&f.max!=null?', ':'')+(f.max!=null?'max '+esc(f.max):'')+')</span>').join('')+(result.missing?.length?'<span class="cell-secondary">Missing: '+esc(result.missing.join(', '))+'</span>':'');}
`;
app=app.replace('function table(records,',helper+'function table(records,');
app=app.replace('<th>Status</th><th></th>', '<th>Status</th><th>Specification check</th><th></th>');
app=app.replace('shown.map(r=>`<tr><td>', 'shown.map(r=>`<tr class="${assessSpecification(r,state.specifications||[]).status===\'Out of spec\'?\'out-of-spec-row\':\'\'}"><td>');
app=app.replace('<td>${badge(r.status)}</td><td>', '<td>${badge(r.status)}</td><td class="spec-check-cell">${specificationCell(r)}</td><td>');
app=app.replace('colspan="11"','colspan="12"');
await writeFile(path,app);
const htmlPath=new URL('./dist/index.html',import.meta.url);await writeFile(htmlPath,(await readFile(htmlPath,'utf8')).replace('app.js?v=specs1','app.js?v=specchecks1'));
