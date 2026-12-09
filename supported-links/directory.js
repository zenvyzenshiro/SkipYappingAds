const groups=[["Pembungkus URL",["l.instagram.com","l.facebook.com","lm.facebook.com","www.google.com","google.com","www.youtube.com","steamcommunity.com","out.reddit.com","*.safelinks.protection.outlook.com"]],["Dengan iklan",["exe.io","exeygo.com","ouo.io","ouo.press","adf.ly","shorte.st","bc.vc","j.gs","q.gs","sh.st","za.gl","adyou.me","oke.io","uskip.me","spaste.com","short.am","gestyy.com","viid.me","festyy.com","ceesty.com","clk.sh","fc.lc","shrinkme.io","gplinks.co"]],["Redirect biasa",["bit.ly","tinyurl.com","s.id","intip.in","ilang.in","cutt.ly","rb.gy","t.co","is.gd","v.gd","ow.ly","buff.ly","lnkd.in","youtu.be","amzn.to","forms.gle","goo.gl","rebrand.ly","t.ly","ift.tt","trib.al","linktr.ee","tiny.cc","qrco.de","dlvr.it","y2u.be","aka.ms","fb.me"]]];
const search=document.querySelector('#search');
const list=document.querySelector('#list');
let selected=-1;
function render(){
 const query=search.value.trim().toLowerCase();
 list.replaceChildren();
 groups.forEach(([label,domains],index)=>{
  if(selected!==-1 && selected!==index)return;
  for(const domain of [...domains].sort()){
   if(!domain.includes(query))continue;
   const card=document.createElement('div');card.className='domain';
   const symbol=document.createElement('span');symbol.className='symbol g'+index;symbol.setAttribute('aria-hidden','true');symbol.textContent=['↗','◷','⇄'][index];
   const info=document.createElement('div'),name=document.createElement('strong'),kind=document.createElement('small');name.textContent=domain;kind.textContent=label;info.append(name,kind);card.append(symbol,info);list.append(card);
  }
 });
 document.querySelector('#total').textContent=list.childElementCount+' domain';
 if(!list.childElementCount)list.textContent='Domain ini belum terdaftar. Coba nama yang lebih pendek.';
}
search.addEventListener('input',render);
for(const button of document.querySelectorAll('[data-filter]'))button.addEventListener('click',()=>{selected=Number(button.dataset.filter);for(const item of document.querySelectorAll('[data-filter]'))item.setAttribute('aria-pressed',String(item===button));render()});
render();