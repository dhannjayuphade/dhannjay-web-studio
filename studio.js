(function(){
const css=`
.welcome{text-align:center;padding:20px}
.welcome .ring{position:relative;width:190px;height:190px;margin:auto;animation:popIn .9s cubic-bezier(.2,1.4,.4,1) both}
.welcome .ring:before{content:"";position:absolute;inset:-9px;border-radius:50%;background:conic-gradient(#ff2bd6,#8b5cf6,#22d3ee,#ff2bd6);animation:spin 1.6s linear infinite}
.welcome img{position:relative;width:100%;height:100%;border-radius:50%;object-fit:cover}
.welcome h2{font-size:38px;margin:28px 0 6px;animation:rise .7s .4s both}
.welcome p{color:#a8afc6;animation:rise .7s .7s both}
.navlogo{width:38px;height:38px;border-radius:50%;vertical-align:middle;margin-right:9px}
.herologo{width:150px;height:150px;border-radius:50%;box-shadow:0 0 40px #ff2bd666;animation:glow 3s ease-in-out infinite}
.project{position:relative;overflow:hidden}
.project img{transition:transform .6s}.project:hover img{transform:scale(1.05)}
.project:after{content:"";position:absolute;top:0;left:-80%;width:40%;height:100%;background:linear-gradient(90deg,transparent,#ffffff12,transparent);transform:skewX(-20deg);pointer-events:none;animation:shine 6s infinite}
.cardshare{position:absolute;right:16px;bottom:24px;z-index:1}
.cardshare,.fab{cursor:pointer;color:#fff;font:inherit;border:1px solid #ffffff30;border-radius:30px;padding:10px 15px;background:#161b33}
.fab{position:fixed;right:16px;bottom:18px;z-index:30;border:0;background:linear-gradient(110deg,#8b5cf6,#ff2bd6);animation:glow 3s ease-in-out infinite}
.bar{position:fixed;top:0;left:0;height:3px;z-index:40;background:linear-gradient(90deg,#ff2bd6,#22d3ee)}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes popIn{from{opacity:0;transform:scale(.3) rotate(-25deg)}}
@keyframes rise{from{opacity:0;transform:translateY(22px)}}
@keyframes glow{50%{box-shadow:0 0 30px #ff2bd699}}
@keyframes shine{60%,100%{left:140%}}`;
const add=(p,tag,cls,text)=>{const e=document.createElement(tag);e.className=cls||'';if(text)e.textContent=text;p.append(e);return e;};
add(document.head,'style','',css);
async function share(btn,data){
  try{
    if(navigator.share){await navigator.share(data);return;}
    await navigator.clipboard.writeText(data.url);
    const old=btn.textContent;btn.textContent='Link copied ✓';setTimeout(()=>btn.textContent=old,1800);
  }catch(e){}
}
const fab=add(document.body,'button','fab','🔗 Share');
fab.onclick=()=>share(fab,{title:document.title,text:document.querySelector('meta[property="og:description"]').content,url:'https://webstudio.dhananjayuphade.dpdns.org/'});
document.querySelectorAll('#toolCards .project').forEach((card,i)=>{
  card.style.animationDelay=(i%3)*.12+'s';
  const link=card.querySelector('a.btn');
  if(link.getAttribute('href').startsWith('#'))return;
  const b=add(card,'button','cardshare','🔗 Share');
  b.onclick=()=>{const t=card.querySelector('h3').textContent;share(b,{title:t,text:t+' - '+card.querySelector('p').textContent,url:link.href});};
});
const bar=add(document.body,'div','bar');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
})();
(function(){
  const s=document.createElement('section');s.id='patrika';
  s.innerHTML='<div class="wrap"><div class="panel contactbox"><div class="iconbox" style="margin:auto">💌</div><h2>Digital लग्न पत्रिका</h2><p>तुमच्या लग्नासाठी मोबाईलवर पाठवता येणारी सुंदर digital निमंत्रण पत्रिका.</p><a class="btn primary" href="#contact">चौकशी करा ↗</a></div></div>';
  s.querySelector('a').onclick=()=>{document.getElementById('visitorNote').value='मला Digital लग्न पत्रिका बनवायची आहे. वधू-वर नावे, तारीख, वेळ आणि ठिकाण: ';};
  document.getElementById('services').before(s);
})();
(function(){
const st=document.createElement('style');
st.textContent=`
.welcome{width:100%;max-width:560px}
.welcome .ring{width:clamp(160px,46vmin,260px);height:clamp(160px,46vmin,260px)}
.welcome h2{font-size:clamp(34px,8vmin,56px)}
.welcome p{font-size:clamp(16px,3.6vmin,22px);margin:0}
.cardshare{position:static;margin:18px 0 0 10px;vertical-align:bottom;padding:12px 16px}
@media(max-width:550px){
  .fab{width:54px;height:54px;padding:0;font-size:0;border-radius:50%}
  .fab:before{content:"🔗";font-size:22px}
  .actions{flex-wrap:wrap}
  .actions .btn{flex:1 1 auto;text-align:center;white-space:nowrap}
  .footer{padding-bottom:80px}
}
@media(min-width:1100px){
  .cards{gap:24px}
  .welcome .ring{width:260px;height:260px}
}`;
document.head.append(st);
})();
(function(){
const st=document.createElement('style');
st.textContent=`
html{overflow-x:hidden}
.btn.hl{color:#fff;border:2px solid transparent;font-weight:700;background:linear-gradient(#161b33,#161b33) padding-box,linear-gradient(110deg,#ff2bd6,#8b5cf6,#22d3ee) border-box;animation:glow 2.5s ease-in-out infinite}`;
document.head.append(st);
})();
