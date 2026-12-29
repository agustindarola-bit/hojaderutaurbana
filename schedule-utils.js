(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.UrbanaSchedule=factory();})(typeof window==='undefined'?this:window,function(){
'use strict';
const days=['lunes','martes','miercoles','jueves','viernes','sabado'];
const labels=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
function day(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
function minutes(value){const match=/^(\d{1,2}):(\d{2})$/.exec(String(value||''));if(!match)return null;const h=+match[1],m=+match[2];return h<24&&m<60?h*60+m:null;}
function period(c){return c&&c.periodo==='verano-2027'?'verano-2027':'2c-2026';}
function identity(c){return [c.carrera,period(c),c.materia,c.catedra,c.comision].join('||');}
function overlap(a,b){const as=minutes(a.inicio),ae=minutes(a.fin),bs=minutes(b.inicio),be=minutes(b.fin);return a.carrera===b.carrera&&period(a)===period(b)&&day(a.dia)===day(b.dia)&&days.includes(day(a.dia))&&as!==null&&ae>as&&bs!==null&&be>bs&&Math.max(as,bs)<Math.min(ae,be);}
function conflicts(selected){const result=[];for(let i=0;i<selected.length;i++)for(let j=i+1;j<selected.length;j++){const a=selected[i],b=selected[j];if(identity(a)!==identity(b)&&overlap(a,b))result.push({a,b});}return result;}
function totals(selected){return {subjects:new Set(selected.map(c=>c.materia)).size,commissions:new Set(selected.map(identity)).size,classes:selected.length,hours:selected.reduce((sum,c)=>{const s=minutes(c.inicio),e=minutes(c.fin);return sum+(s!==null&&e>s?(e-s)/60:0);},0),conflicts:conflicts(selected)};}
function escape(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function exportHTML(selected,career,targetPeriod){
const activePeriod=targetPeriod==='verano-2027'?'verano-2027':'2c-2026';
const names={cp:'Ciencia Política',comu:'Comunicación',rt:'Relaciones del Trabajo'};
const rows=selected.filter(c=>c.carrera===career&&period(c)===activePeriod).slice().sort((a,b)=>days.indexOf(day(a.dia))-days.indexOf(day(b.dia))||minutes(a.inicio)-minutes(b.inicio));
const summary=totals(rows),crossing=new Set(summary.conflicts.flatMap(p=>[p.a,p.b]));
const warn=summary.conflicts.length?'<aside class="warning"><strong>'+summary.conflicts.length+(summary.conflicts.length===1?' cruce de horario':' cruces de horario')+'</strong><span>Las clases que se superponen están resaltadas en la tabla.</span></aside>':'';
const body=rows.map(c=>'<tr'+(crossing.has(c)?' class="cross"':'')+'><td data-label="Día"><span class="day">'+escape(labels[days.indexOf(day(c.dia))]||c.dia)+'</span></td><td class="subject" data-label="Materia"><strong>'+escape(c.materia)+'</strong>'+(crossing.has(c)?'<span class="cross-label">Cruce de horario</span>':'')+'</td><td data-label="Cátedra">'+escape(c.catedra)+'</td><td data-label="Comisión"><span class="commission">'+escape(c.comision)+'</span></td><td class="time" data-label="Horario">'+escape(c.inicio+'–'+c.fin)+'</td><td data-label="Aula">'+escape(c.aula||'A confirmar')+'</td></tr>').join('');
const styles=`
@page{size:A4 landscape;margin:14mm}
*{box-sizing:border-box}
body{font:14px system-ui,-apple-system,sans-serif;color:#24382b;margin:0;background:#eef2ef;line-height:1.5}
.sheet{max-width:1100px;margin:24px auto;padding:32px 36px;background:#fff;border:1px solid #dce5de;border-radius:18px;box-shadow:0 8px 32px #16392208}
.masthead{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-bottom:24px;border-bottom:1px solid #dde6df}
.brand-logo{display:block;width:210px;max-width:48%;height:auto;filter:brightness(0);opacity:.88}
.edition{text-align:right;color:#66776b;font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.edition strong{display:block;color:#315d40;font-size:13px;letter-spacing:.04em;margin-top:4px}
.intro{margin:26px 0 22px}
.eyebrow{margin:0 0 4px;font-size:11px;font-weight:750;text-transform:uppercase;letter-spacing:.13em;color:#627969}
h1{margin:0;font-size:34px;line-height:1.2;letter-spacing:-.035em;color:#173e28}
.career{margin:7px 0 0;font-size:18px;color:#52675a}
.section-title{display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-bottom:12px}
h2{font-size:15px;margin:0;font-weight:750}
.section-title span{font-size:11px;color:#758379}
.table-wrap{border:1px solid #dce5de;border-radius:12px;overflow:auto}
table{width:100%;border-collapse:collapse;font-size:12px}
th{background:#edf4ee;text-align:left;padding:13px 12px;font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:#4f6958;font-weight:750}
td{padding:15px 12px;border-top:1px solid #e4ebe5;vertical-align:middle;overflow-wrap:anywhere}
tbody tr:nth-child(even){background:#fafcf9}
.day{font-weight:650;white-space:nowrap;color:#365e43}
.subject{min-width:180px}.subject strong{display:block;font-weight:650;color:#253c2e;overflow-wrap:anywhere}
.commission{display:inline-block;min-width:30px;text-align:center;padding:3px 7px;background:#eef3ee;border:1px solid #dce5de;border-radius:6px;font-weight:650}
.time{white-space:nowrap;font-variant-numeric:tabular-nums;font-weight:600}
tr{break-inside:avoid}thead{display:table-header-group}
.cross td{background:#fff5ef}.cross-label{display:block;color:#9b4b20;font-size:10px;margin-top:3px}
.warning{display:flex;flex-direction:column;gap:2px;padding:12px 16px;border:1px solid #eed6c5;border-left:4px solid #b86736;border-radius:9px;background:#fff8f2;margin-bottom:20px;font-size:12px;color:#895334}
.actions{max-width:1100px;margin:20px auto;padding:0 16px}
button{font:inherit;padding:12px 18px;background:#216437;color:#fff;border:0;border-radius:10px;cursor:pointer}
.actions p{font-size:12px}
@media(max-width:700px){.sheet{margin:12px;padding:20px;border-radius:14px}.brand-logo{width:170px}.masthead{gap:12px}.edition{font-size:9px}.edition strong{font-size:11px}h1{font-size:30px}.career{font-size:16px}.stats{gap:8px}.stat{padding:12px 10px}.stat strong{font-size:22px}.stat span{font-size:10px}table,tbody{display:block;width:100%}thead{display:none}tbody tr{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:18px;border-top:1px solid #e4ebe5}tbody tr:first-child{border-top:0}td{display:block;border:0;padding:0;font-size:12px}td::before{content:attr(data-label);display:block;margin-bottom:4px;font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:#728176;font-weight:650}.subject{min-width:0;grid-column:1 / -1;grid-row:2}.subject strong{font-size:14px}.time{grid-column:2;grid-row:1}td:last-child{grid-column:1 / -1}.section-title{align-items:start}.section-title span{max-width:130px;text-align:right}footer{flex-direction:column;gap:4px}}
@media print{body{background:#fff;font-size:12px}.sheet{max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none}.actions{display:none}.masthead{padding-bottom:16px}.brand-logo{width:180px}.intro{margin:18px 0}h1{font-size:28px}.career{font-size:16px}.stats{margin-bottom:20px}.stat{padding:10px 14px}.stat strong{font-size:22px}td{padding:11px 10px}th{padding:10px}table{display:table;min-width:0}tbody{display:table-row-group}thead{display:table-header-group}tbody tr{display:table-row;padding:0}td{display:table-cell}td::before{display:none}.subject{min-width:180px}.table-wrap{overflow:visible}footer{margin-top:20px;flex-direction:row}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;
const editionLabel=activePeriod==='verano-2027'?'Cursada de verano · 2027':'2º cuatrimestre · 2026';
const eyebrowLabel=activePeriod==='verano-2027'?'Tu cursada de verano, organizada':'Tu cuatrimestre, organizado';
return '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Mi horario · '+escape(names[career])+'</title><style>'+styles+'</style></head><body><div class="actions"><button onclick="window.print()">Imprimir o guardar como PDF</button><p>En la ventana de impresión, elegí “Guardar como PDF” para descargarlo.</p></div><main class="sheet"><header class="masthead"><img class="brand-logo" src="/sociales%20b.png" alt="Urbana! Ciencias Sociales UBA" width="3001" height="882"><div class="edition">Hoja de Ruta<strong>'+editionLabel+'</strong></div></header><section class="intro"><p class="eyebrow">'+eyebrowLabel+'</p><h1>Mi horario</h1><p class="career">'+escape(names[career])+'</p></section>'+warn+'<div class="section-title"><h2>Tu semana de cursada</h2><span>Ordenada por día y horario</span></div><div class="table-wrap"><table><thead><tr><th>Día</th><th>Materia</th><th>Cátedra</th><th>Comisión</th><th>Horario</th><th>Aula</th></tr></thead><tbody>'+body+'</tbody></table></div></main></body></html>';
}
return {day,minutes,period,identity,overlap,conflicts,totals,escape,exportHTML};
});
