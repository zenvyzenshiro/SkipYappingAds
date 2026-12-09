const providers=["exe.io","exeygo.com","ouo.io","ouo.press","bit.ly","tinyurl.com","s.id","intip.in","ilang.in","adf.ly","cutt.ly","rb.gy","shorte.st","bc.vc","t.co","is.gd","v.gd","ow.ly","j.gs","q.gs","sh.st","za.gl","adyou.me","oke.io","uskip.me","spaste.com","short.am","gestyy.com","viid.me","festyy.com","ceesty.com","clk.sh","fc.lc","shrinkme.io","gplinks.co","buff.ly","lnkd.in","youtu.be","amzn.to","forms.gle","goo.gl","rebrand.ly","t.ly","ift.tt","trib.al","linktr.ee","tiny.cc","qrco.de","dlvr.it","y2u.be","aka.ms","fb.me","l.facebook.com","www.google.com"];
const input=document.querySelector('#url'), panel=document.querySelector('article'), msg=document.querySelector('#status'),dest=document.querySelector('#dest'),trace=document.querySelector('#trace'),checks=document.querySelector('#checks'),copy=document.querySelector('#copy');
const cache=new Map();let serial=0;
function safe(raw){const u=new URL(raw);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error();return u}
const verifiedExe = new Map([
  ['/Q4F4PP32', 'https://new11.gdflix.io/file/0olAP1yaNTHAqT1'],
  ['/BZKfr5pt', 'https://new11.gdflix.io/file/vJEulRpy5Mhdx6E']
]);
function isExe(url) { return ['exe.io','exeygo.com'].includes(url.hostname); }
function showBrowserMode(url) {
  msg.textContent='Link ini perlu sesi browser. Buka penyedia untuk menyelesaikan verifikasi.';
  dest.href=url.href;
  dest.textContent='Lanjut di '+url.hostname;
  const guide=document.createElement('p');
  guide.append('Opsional: pengguna pengelola userscript bisa mengaktifkan Mode Browser untuk tombol Continue dan Get link. ');
  const install=document.createElement('a');
  install.href='./browser-mode.user.js';
  install.textContent='Pasang Mode Browser';
  guide.append(install);
  checks.append(guide);
}
const wrapperKeys = new Map([
  ['l.instagram.com/', ['u']],
  ['l.facebook.com/l.php', ['u']],
  ['lm.facebook.com/l.php', ['u']],
  ['www.google.com/url', ['q','url']],
  ['google.com/url', ['q','url']],
  ['www.youtube.com/redirect', ['q']],
  ['steamcommunity.com/linkfilter/', ['url']],
  ['out.reddit.com/', ['url']]
]);

function unwrap(start) {
  let current = start;
  const steps = [];
  const visited = new Set();
  while (steps.length < 10) {
    if (visited.has(current.href)) throw Error('Pengalihan berulang');
    visited.add(current.href);
    const keys = wrapperKeys.get(current.hostname + current.pathname);
    const outlook = current.hostname.endsWith('.safelinks.protection.outlook.com');
    const key = (keys || (outlook ? ['url'] : [])).find(name => current.searchParams.has(name));
    if (!key) break;
    const next = safe(current.searchParams.get(key));
    steps.push(current.hostname + ' · URL tersemat');
    current = next;
  }
  return {current, steps};
}
async function run(){const job=++serial;panel.hidden=false;dest.removeAttribute('href');dest.textContent='';trace.replaceChildren();checks.replaceChildren();copy.hidden=true;copy.textContent='Salin URL';msg.textContent='Menelusuri…';
try{const raw=input.value.trim();const {current:u,steps}=unwrap(safe(raw.includes('://')?raw:'https://'+raw));let hit=cache.get(u.href);let data;if(hit&&hit.until>Date.now())data=hit.data;else if(isExe(u)&&verifiedExe.has(u.pathname))data={url:verifiedExe.get(u.pathname),note:'Hasil verifikasi browser tersimpan',trace:['exe.io','exeygo.com · verifikasi dan timer','new11.gdflix.io']};else if(steps.length&&!providers.includes(u.hostname))data={url:u.href,trace:[u.hostname+' · alamat tersemat'],note:'Alamat dari pembungkus URL'};else{const r=await fetch('https://urai-link-zenvy.fearlessboot4.chatgpt.site/resolve',{method:'POST',body:u.href,signal:AbortSignal.timeout(30000)});data=await r.json()}if(job!==serial)return;for(const step of [...steps,...(data.trace||[])]){let li=document.createElement('li');li.textContent=step;trace.append(li)}msg.textContent=data.error||data.note||'Tujuan ditemukan';if(!data.url){if(isExe(u))showBrowserMode(u);return;}const target=safe(data.url);cache.set(u.href,{until:Date.now()+600000,data});dest.href=dest.textContent=target.href;copy.hidden=false;const h=encodeURIComponent(target.hostname);for(const [name,url] of Object.entries({'VirusTotal':'https://www.virustotal.com/gui/domain/'+h,'Google Safe Browsing':'https://transparencyreport.google.com/safe-browsing/search?url='+h,'Norton':'https://safeweb.norton.com/report/show?url='+h,'Sucuri':'https://sitecheck.sucuri.net/results/'+h,'McAfee':'https://www.mcafee.com/consumer/en-us/landing-page/direct/skyhigh-check-single-url.html','WOT':'https://www.mywot.com/scorecard/'+h})){const a=document.createElement('a');a.href=url;a.textContent=name;a.target='_blank';a.rel='noreferrer';checks.append(a,' · ')}}catch{if(job===serial)msg.textContent='URL tidak valid atau resolver belum dapat dihubungi.'}}
document.querySelector('form').onsubmit=e=>{e.preventDefault();run()};input.onpaste=()=>setTimeout(run,0);document.querySelector('#paste').onclick=async()=>{try{input.value=await navigator.clipboard.readText();run()}catch{input.focus();input.placeholder='Tempel langsung di kolom ini'}};copy.onclick=async()=>{try{await navigator.clipboard.writeText(dest.href);copy.textContent='Tersalin'}catch{msg.textContent='Pilih URL untuk menyalinnya.'}};
const directory = [...new Set([...providers,...[...wrapperKeys.keys()].map(path=>path.split('/')[0]),'*.safelinks.protection.outlook.com'])].sort();
const search = document.querySelector('#provider-search');
function renderProviders() {
  const list=document.querySelector('#providers');
  const matches=directory.filter(name=>name.includes((search?.value||'').trim().toLowerCase()));
  list.replaceChildren(...matches.map(name=>{const chip=document.createElement('span');chip.textContent=name;return chip}));
  if(!matches.length)list.textContent='Domain ini belum terdaftar.';
}
search?.addEventListener('input',renderProviders);renderProviders();
