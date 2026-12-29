(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.UrbanaScheduleCalendar=factory();})(typeof window==='undefined'?globalThis:window,function(){
  'use strict';
  const zone='America/Argentina/Buenos_Aires';
  const days=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
  const labels=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function date(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Revisá las fechas de tu cursada.');const d=new Date(s+'T00:00:00Z');if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s)throw Error('Revisá las fechas de tu cursada.');return d;}
  function minutes(s){const m=/^(\d{2}):(\d{2})$/.exec(s||'');if(!m||+m[1]>23||+m[2]>59)throw Error('Esta clase no tiene un horario válido.');return +m[1]*60 + +m[2];}
  function utc(day,time){return new Date(day+'T'+time+':00-03:00');}
  const compact=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  function event(block,start,end){
    const a=date(start),b=date(end);if(a>b)throw Error('La fecha de fin debe ser igual o posterior al inicio.');
    const target=days.indexOf(normalize(block.dia));if(target<0)throw Error('Esta clase no tiene un día válido.');
    if(minutes(block.fin)<=minutes(block.inicio))throw Error('El horario de fin debe ser posterior al inicio.');
    a.setUTCDate(a.getUTCDate()+(target-a.getUTCDay()+7)%7);if(a>b)throw Error('No hay clases de este día dentro del período elegido.');
    const first=a.toISOString().slice(0,10);
    return {block,first,start:compact(utc(first,block.inicio)),end:compact(utc(first,block.fin)),until:compact(new Date(end+'T23:59:59-03:00')),day:labels[target],title:block.materia+' · '+(block.catedra||'Cátedra por confirmar'),description:'Comisión '+(block.comision||'por confirmar')+'\nHorario generado por Hoja de Ruta Urbana. Revisá feriados y cambios de la cátedra.',location:block.aula?'Aula '+block.aula:'Aula por confirmar'};
  }
  function google(e){const query=new URLSearchParams({action:'TEMPLATE',text:e.title,dates:e.start+'/'+e.end,ctz:zone,details:e.description,location:e.location,recur:'RRULE:FREQ=WEEKLY;UNTIL='+e.until});return 'https://calendar.google.com/calendar/render?'+query;}
  function defaults(periods,today,targetId){
    const exact=targetId?periods.find(e=>e.id===targetId):null;
    const p=exact||periods.filter(e=>e.type==='cursada'&&e.end>=today).sort((a,b)=>a.start.localeCompare(b.start))[0];
    return p?{start:p.start>today?p.start:today,end:p.end,title:p.title}:{start:today,end:today,title:'Elegí las fechas de tu cursada'};
  }
  return {event,google,defaults};
});
