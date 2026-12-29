(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.UrbanaCalendar=factory();})(typeof window==='undefined'?this:window,function(){
  'use strict';
  const source='https://www.sociales.uba.ar/wp-content/blogs.dir/219/files/2025/11/IF-2025-05171582-UBA-DCT_FSOC.pdf';
  // Student-facing dates transcribed from the supplied official calendar, pages 6–14.
  const rows=[
    ['verano-26','Cursada de verano 2026','2026-01-26','2026-03-14','cursada'],
    ['prioridad-1','Presentación de certificados para prioridad de inscripción · 1C','2026-02-02','2026-02-13','tramites'],
    ['cbc-1','Preinscripción de ingresantes del CBC · 1C','2026-02-02','2026-03-13','tramites'],
    ['reincorporacion','Solicitud de reincorporación por pérdida de regularidad','2026-02-12','2026-11-13','tramites'],
    ['feb-inscripcion','Inscripción a finales de febrero','2026-02-11','2026-02-12','finales'],
    ['feb-mesas','Mesas de finales de febrero','2026-02-18','2026-03-03','finales'],
    ['1c-inscripcion','Inscripción a materias · primer llamado 1C','2026-02-23','2026-02-24','inscripcion'],
    ['1c-resultados','Resultados del primer llamado · 1C','2026-03-06','2026-03-06','inscripcion'],
    ['1c-ballotage','Inscripción a materias · ballotage 1C','2026-03-09','2026-03-10','inscripcion'],
    ['1c-ballotage-resultados','Resultados del ballotage · 1C','2026-03-13','2026-03-13','inscripcion'],
    ['1c-cursada','Cursada del primer cuatrimestre','2026-03-16','2026-06-20','cursada'],
    ['1c-remanente','Inscripción a materias · remanente 1C','2026-03-18','2026-03-20','inscripcion'],
    ['1c-reclamos','Presentación de reclamos de inscripción · 1C','2026-03-23','2026-03-25','tramites'],
    ['1c-bajas','Baja de materias · primer cuatrimestre','2026-02-23','2026-06-02','tramites'],
    ['mayo-inscripcion','Inscripción a finales de mayo','2026-05-04','2026-05-05','finales'],
    ['mayo-mesas','Mesas de finales de mayo','2026-05-11','2026-05-16','finales'],
    ['prioridad-2','Presentación de certificados para prioridad de inscripción · 2C','2026-06-15','2026-06-26','tramites'],
    ['cbc-2','Preinscripción de ingresantes del CBC · 2C','2026-06-29','2026-08-07','tramites'],
    ['julio-inscripcion','Inscripción a finales de julio','2026-07-06','2026-07-07','finales'],
    ['julio-mesas','Mesas de finales de julio','2026-07-13','2026-07-25','finales'],
    ['2c-inscripcion','Inscripción a materias · primer llamado 2C','2026-07-13','2026-07-14','inscripcion'],
    ['2c-resultados','Resultados del primer llamado · 2C','2026-07-21','2026-07-21','inscripcion'],
    ['2c-ballotage','Inscripción a materias · ballotage 2C','2026-07-27','2026-07-28','inscripcion'],
    ['2c-ballotage-resultados','Resultados del ballotage · 2C','2026-08-05','2026-08-05','inscripcion'],
    ['2c-cursada','Cursada del segundo cuatrimestre','2026-08-10','2026-11-21','cursada'],
    ['2c-remanente','Inscripción a materias · remanente 2C','2026-08-10','2026-08-12','inscripcion'],
    ['2c-reclamos','Presentación de reclamos de inscripción · 2C','2026-08-13','2026-08-14','tramites'],
    ['2c-bajas','Baja de materias · segundo cuatrimestre','2026-07-13','2026-10-30','tramites'],
    ['oct-inscripcion','Inscripción a finales de octubre','2026-10-05','2026-10-06','finales'],
    ['oct-mesas','Mesas de finales de octubre','2026-10-13','2026-10-19','finales'],
    ['tao-recursantes','Inscripción a comisión de recursantes del TAO','2026-10-26','2026-10-28','inscripcion','comu'],
    ['titulo-secundario','Entrega del título secundario legalizado','2026-11-02','2026-11-16','tramites'],
    ['diciembre-inscripcion','Inscripción a finales de diciembre','2026-12-02','2026-12-03','finales'],
    ['diciembre-mesas','Mesas de finales de diciembre','2026-12-09','2026-12-22','finales'],
    ['verano-oferta','Publicación de oferta de verano 2027','2026-11-17','2026-11-17','inscripcion'],
    ['verano-inscripcion','Inscripción a verano 2027 · primer llamado','2026-12-03','2026-12-04','inscripcion'],
    ['verano-resultados','Resultados de inscripción a verano 2027','2026-12-10','2026-12-10','inscripcion'],
    ['verano-remanente','Inscripción a verano 2027 · remanente','2026-12-11','2026-12-11','inscripcion'],
    ['verano-27','Cursada de verano 2027','2027-01-25','2027-03-13','cursada'],
    ['verano-finales','Mesas de finales de verano 2027','2027-04-05','2027-04-10','finales']
  ];
  const events=rows.map(([id,title,start,end,type,career])=>({id,title,start,end,type,career:career||'all'}));
  function today(date=new Date()){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);}
  function list(career,from=today(),includePast=false){return events.filter(e=>(e.career==='all'||e.career===career)&&(includePast||e.end>=from)).slice().sort((a,b)=>includePast?a.start.localeCompare(b.start):a.end.localeCompare(b.end)||a.start.localeCompare(b.start));}
  function format(date){return new Intl.DateTimeFormat('es-AR',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));}
  function range(e){return e.start===e.end?format(e.start):format(e.start)+' al '+format(e.end);}
  function fold(line){let result='',length=0;for(const c of line){const size=new TextEncoder().encode(c).length;if(length+size>73){result+='\r\n ';length=1;}result+=c;length+=size;}return result;}
  function ics(e){const compact=d=>d.replace(/-/g,''),escape=s=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');const next=new Date(e.end+'T00:00:00Z');next.setUTCDate(next.getUTCDate()+1);return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Urbana Sociales//Calendario Academico//ES','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+e.id+'@hojaderutaurbana','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART;VALUE=DATE:'+compact(e.start),'DTEND;VALUE=DATE:'+compact(next.toISOString().slice(0,10)),'SUMMARY:'+escape(e.title),'DESCRIPTION:Fecha del calendario académico oficial de Sociales. Revisá la oferta y posibles modificaciones en la Facultad.','URL:'+source,'END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');}
  return {source,events,today,list,format,range,ics};
});
