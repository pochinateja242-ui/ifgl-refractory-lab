import {readFile,writeFile} from 'node:fs/promises';
const base=new URL('./dist/',import.meta.url);
let html=await readFile(new URL('index.html',base),'utf8');
const section=`<section class="ccs-section" aria-label="Cold crushing strength"><div class="section-rule"><h3>Cold crushing strength (CCS)</h3><span>Circular loaded face</span></div><div class="form-grid"><label>Sample radius (mm)<input name="radiusMm" type="number" step="any" min="0.001" placeholder="e.g. 25"></label><label>Peak load (kN)<input name="peakLoadKn" type="number" step="any" min="0" placeholder="e.g. 100"></label></div><div id="ccs-error" class="error" role="alert"></div><div class="calc-results geometry-results"><div><span>Loaded area</span><strong id="calc-area">—</strong><small>mm² · π × radius²</small></div><div><span>Cold crushing strength</span><strong id="calc-ccs">—</strong><small>MPa (N/mm²)</small></div></div><p class="helper">CCS (MPa) = peak load (kN) × 1,000 ÷ (π × radius² in mm). Enter radius, not diameter. This calculation assumes a circular loaded face; sample preparation and the compression test procedure require laboratory validation. Leave both fields blank if CCS was not tested.</p></section>`;
html=html.replace('<label>Laboratory notes',section+'<label>Laboratory notes').replace('app.js?v=inchargeedit1','app.js?v=ccs1');await writeFile(new URL('index.html',base),html);
let app=await readFile(new URL('app.js',base),'utf8');
function replace(a,b){if(!app.includes(a))throw Error('Missing source: '+a.slice(0,70));app=app.replaceAll(a,b);}
replace('calculate,dimensions,statistics','calculate,dimensions,coldCrushingStrength,statistics');replace('engine.js?v=inchargeedit1','engine.js?v=ccs1');
replace("$('#dimension-error').textContent='';$('#calc-volume')", "$('#dimension-error').textContent='';$('#ccs-error').textContent='';$('#calc-area').textContent='—';$('#calc-ccs').textContent='—';$('#calc-volume')");
replace("'depthMm','notes']", "'depthMm','radiusMm','peakLoadKn','notes']");
replace("function readDimensions(bd)",`function readCCS(){const r=form.elements.radiusMm.value,p=form.elements.peakLoadKn.value;if(r===''&&p==='')return {radiusMm:null,peakLoadKn:null,loadedAreaMm2:null,ccsMpa:null};if(r===''||p==='')throw Error('Enter sample radius and peak load together, or leave both blank.');return coldCrushingStrength(Number(r),Number(p));}
function updateCCS(){ $('#calc-area').textContent='—';$('#calc-ccs').textContent='—';$('#ccs-error').textContent='';try{const c=readCCS();if(c.ccsMpa!=null){$('#calc-area').textContent=fmt(c.loadedAreaMm2,2);$('#calc-ccs').textContent=fmt(c.ccsMpa,2);}}catch(e){$('#ccs-error').textContent=e.message;}}
form.addEventListener('input',updateCCS);
function readDimensions(bd)`);
replace('...readDimensions(calc.bd),status:', '...readDimensions(calc.bd),...readCCS(),status:');
replace("'weightKg','notes']", "'weightKg','radiusMm','peakLoadKn','loadedAreaMm2','ccsMpa','notes']");
replace('<th>AP (%)</th>', '<th>Peak load (kN)</th><th>CCS (MPa)</th><th>AP (%)</th>');
replace('<td>${fmt(r.ap)}</td>', '<td>${fmt(r.peakLoadKn)}</td><td><strong>${fmt(r.ccsMpa)}</strong></td><td>${fmt(r.ap)}</td>');
replace('colspan="9"','colspan="11"');
replace("['Estimated product weight',r.weightKg?fmt(r.weightKg,3)+' kg':'Not entered']", "['Estimated product weight',r.weightKg?fmt(r.weightKg,3)+' kg':'Not entered'],['Sample radius',r.radiusMm!=null?fmt(r.radiusMm,2)+' mm':'Not tested'],['Peak load',r.peakLoadKn!=null?fmt(r.peakLoadKn,2)+' kN':'Not tested'],['Cold crushing strength',r.ccsMpa!=null?fmt(r.ccsMpa,2)+' MPa':'Not tested']");
replace("['WA (%)','wa'],", "['WA (%)','wa'],['Sample radius (mm)','radiusMm'],['Peak load (kN)','peakLoadKn'],['Loaded area (mm2)','loadedAreaMm2'],['CCS (MPa)','ccsMpa'],");
await writeFile(new URL('app.js',base),app);
