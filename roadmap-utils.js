(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.UrbanaRoadmap=factory();})(typeof window==='undefined'?this:window,function(){
'use strict';
function approved(value){try{const ids=JSON.parse(value||'[]');return new Set(Array.isArray(ids)?ids.map(String):[]);}catch{return new Set();}}
function generate(data,approved,previous,limit,canTake,rank,cost=()=>1){
  if(!Number.isInteger(limit)||limit<1||limit>10)throw new Error('Carga inválida');
  const known=new Set(data.map(m=>String(m.id))),past=new Set([...approved].map(String)),seen=new Set(),board={};
  let last=0;
  Object.keys(previous||{}).sort((a,b)=>Number(a.slice(7))-Number(b.slice(7))).forEach(key=>{
    if(!/^cuatri-[1-9]\d*$/.test(key)||!Array.isArray(previous[key]))return;
    board[key]=previous[key].map(String).filter(id=>known.has(id)&&!past.has(id)&&!seen.has(id)&&(seen.add(id),true));
    if(board[key].length)last=Math.max(last,Number(key.slice(7)));
  });
  const byId=new Map(data.map(m=>[String(m.id),m]));
  let pending=data.filter(m=>!past.has(String(m.id))&&!seen.has(String(m.id))),added=0,addedCredits=0;
  for(let i=1;i<=Math.max(last+data.length+1,1)&&pending.length;i++){
    const key='cuatri-'+i,existing=board[key]||[];
    const available=pending.filter(m=>canTake(m,past)).sort((a,b)=>{
      const score=id=>pending.filter(m=>(m.requiere||m.req||[]).map(String).includes(String(id))).length;
      return score(b.id)-score(a.id);
    });
    const chosen=[];
    let capacity=Math.max(0,limit-existing.reduce((sum,id)=>sum+cost(byId.get(id)),0));
    while(available.length){
      if(rank){
        const context={past,pending,current:existing.concat(chosen.map(m=>String(m.id))),limit};
        available.sort((a,b)=>rank(b,context)-rank(a,context));
      }
      const next=available.findIndex(m=>cost(m)<=capacity);
      if(next<0)break;
      const subject=available.splice(next,1)[0];
      capacity-=cost(subject);chosen.push(subject);
      if(cost(subject)===0)addedCredits++;
    }
    board[key]=existing.concat(chosen.map(m=>String(m.id)));
    const chosenIds=new Set(chosen.map(m=>String(m.id)));
    pending=pending.filter(m=>!chosenIds.has(String(m.id)));added+=chosen.length;
    board[key].forEach(id=>past.add(id));
    if(!chosen.length&&!existing.length&&i>=last)break;
  }
  return {board,added,addedCredits,remaining:pending.map(m=>String(m.id)),terms:Object.values(board).filter(ids=>ids.length).length};
}
function canTakeComu(m,past,data){
  const completed=data.filter(x=>past.has(String(x.id))),mats=completed.filter(x=>['comunicacional','cs-sociales','problematicas'].includes(x.area)).length;
  const workshops=completed.filter(x=>x.area==='practica').length,communication=completed.filter(x=>x.area==='comunicacional').length;
  if(m.id==='c-idioma_2'&&!past.has('c-idioma_1'))return false;
  if(m.id==='c-idioma_3'&&!past.has('c-idioma_2'))return false;
  return (m.requiere||[]).every(req=>req==='CBC'?past.has('CBC'):req==='7mat+1taller'?mats>=7&&workshops>=1:req==='2talleres+4mat'?workshops>=2&&mats>=4&&communication>=2:req==='10mat+2talleres+PP1'?mats>=10&&workshops>=2&&past.has('c-pp1'):past.has(String(req)));
}
function canTakeRt(m,past,data){return (m.req||[]).every(req=>req==='6 materias aprobadas'?data.filter(x=>!['idioma','optativa'].includes(x.tipo)&&past.has(String(x.id))).length>=6:past.has(String(req)));}
// Editorial priorities guide suggestions; they do not create prerequisites.
function comuRank(data){
  const initial=['c-teorias','c-derecho','c-hist-med','c-corrientes'];
  const workshops=['c-escritura','c-radio','c-audiovisual','c-redaccion'];
  const byId=new Map(data.map(m=>[String(m.id),m]));
  return (m,{past,pending,current,limit})=>{
    const currentSubjects=current.map(id=>byId.get(String(id))).filter(m=>m&&m.id!=='c-pp1');
    const sameArea=currentSubjects.filter(x=>x.area===m.area).length;
    const workshopCount=currentSubjects.filter(x=>x.area==='practica').length;
    const early=initial.some(id=>!past.has(id)&&pending.some(x=>x.id===id));
    let score;
    if(initial.includes(m.id))score=1000-initial.indexOf(m.id)*10;
    else if(m.area==='practica'){
      score=850-workshops.indexOf(m.id)*10;
      if(early&&limit>=2&&currentSubjects.length>=Math.min(2,limit-1)&&!workshopCount)score+=300;
      if(workshopCount)score-=600;
    }
    else if(m.id==='c-pp1')score=950;
    else if(m.area==='comunicacional')score=800;
    else if(m.area==='cs-sociales')score=early?300:760;
    else if(m.area==='problematicas')score=early?250:800;
    else score=450;
    if(!initial.includes(m.id)&&m.area!=='practica')score-=sameArea*180;
    // The site's own advice recommends a foundation before Comu 2 and Comu 3.
    if(m.id==='c-cultura'&&!past.has('c-teorias'))score-=500;
    if(m.id==='c-invest'&&(!past.has('c-teorias')||!past.has('c-corrientes')))score-=500;
    if(m.id==='c-metodo')score-=40;
    return score;
  };
}
return {generate,canTakeComu,canTakeRt,comuRank,approved};
});
