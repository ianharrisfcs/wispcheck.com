(function(){
  const holder=document.getElementById('categoryResults');
  let record;
  try{record=JSON.parse(localStorage.getItem('wispcheckResults')||'null');}catch(_){record=null;}
  if(!record||!Array.isArray(record.answers)||record.answers.length!==20)return;
  const categories=[
    ['Program foundation',[0,1]],['Risk and inventory',[2,3]],['Identity and access',[4,5,6]],['Technical safeguards',[7,8,9]],['Testing and recovery',[10,11]],['People and physical security',[12,13]],['Data lifecycle',[14]],['Service providers',[15,16]],['Incident response',[17]],['Program maintenance and governance',[18,19]]
  ];
  if(holder)categories.forEach(([label,indexes])=>{
    const earned=indexes.reduce((sum,i)=>sum+Number(record.answers[i]||0),0),possible=indexes.length*2,pct=Math.round(earned/possible*100);
    const card=document.createElement('article');card.className='wisp-category';
    const heading=document.createElement('strong');heading.textContent=label;
    const score=document.createElement('span');score.textContent=pct+'%';
    const bar=document.createElement('div');bar.className='wisp-category-bar';
    const fill=document.createElement('i');fill.style.width=pct+'%';bar.appendChild(fill);
    card.append(heading,score,bar);holder.appendChild(card);
  });
  document.getElementById('exportAssessment')?.addEventListener('click',()=>{
    const blob=new Blob([JSON.stringify({format:'WispCheck self-assessment',exported:new Date().toISOString(),...record},null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='wispcheck-assessment.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  document.getElementById('clearAssessment')?.addEventListener('click',()=>{
    if(confirm('Delete your locally saved WispCheck assessment answers from this browser?')){localStorage.removeItem('wispcheckResults');location.href='/assessment/';}
  });
})();