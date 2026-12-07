/* Ark — menu + "Le Tour" intro */
(()=>{
const d=document;
/* mobile menu */
const b=d.querySelector('.burger'),m=d.getElementById('menu');
if(b&&m){
  const set=o=>{b.setAttribute('aria-expanded',o);m.hidden=!o;d.body.style.overflow=o?'hidden':''};
  b.addEventListener('click',()=>set(m.hidden));
  m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
  d.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)set(false)});
}
/* hero */
const mark=d.getElementById('mark');if(!mark)return;
const hero=mark.closest('.hero');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.documentElement.classList.add('js');
const E={io:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,q4:t=>t<.5?8*t**4:1-(-2*t+2)**4/2};
const cl=x=>Math.max(0,Math.min(1,x)),seg=(t,a,b,e=E.io)=>e(cl((t-a)/(b-a))),L=(a,b,p)=>a+(b-a)*p,f=n=>+n.toFixed(2);
const PI=Math.PI,G=4.2,D0=Math.asin(G/45);
const W={AL:'M7 184V121.83A45 45 0 0 1 47.8 77.03',AR:'M97 184V121.83A45 45 0 0 0 56.2 77.03',RS:'M155 72V184',RL:'M190 131A26 26 0 0 1 216 157V184',KS:'M270 72V184'};
const archD=(r,leg,g)=>{const h=f(-Math.sqrt(r*r-g*g));return `M${f(-r)} ${f(leg)}V0A${f(r)} ${f(r)} 0 0 1 ${-g} ${h}M${f(r)} ${f(leg)}V0A${f(r)} ${f(r)} 0 0 0 ${g} ${h}`};
const arcD=(cx,cy,r,a0,a1)=>`M${f(cx+r*Math.cos(a0))} ${f(cy+r*Math.sin(a0))}A${f(r)} ${f(r)} 0 0 1 ${f(cx+r*Math.cos(a1))} ${f(cy+r*Math.sin(a1))}`;
const filled=mark.innerHTML;
mark.innerHTML=`<svg viewBox="-2 60 352.4 136" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="14">${Object.keys(W).map(k=>`<path data-k="${k}" d="${W[k]}"/>`).join('')}<path data-k="G"/><path data-k="Q1"/><path data-k="Q2"/></g></svg>`;
const r={};mark.querySelectorAll('[data-k]').forEach(n=>{r[n.dataset.k]=n;if(n.getAttribute('d'))n._L=n.getTotalLength()});
const dash=(el,v)=>{el.style.strokeDasharray=`${el._L*v} ${el._L+4}`};
function tour(t){
  dash(r.AL,seg(t,0,1.2));dash(r.AR,seg(t,0,1.2));
  const on=t>=1.2?1:0;r.G.style.opacity=on;r.Q1.style.opacity=on;r.Q2.style.opacity=on;
  const k=seg(t,1.5,2.8,E.q4);
  r.G.setAttribute('d',archD(L(45,26,k),L(62.17,35,k),G));
  r.G.setAttribute('transform',`translate(${f(L(52,190,k))} ${f(L(121.83,105,k)-70*Math.sin(PI*k))}) rotate(${f(90*k)})`);
  dash(r.RS,seg(t,2.5,3.2));dash(r.RL,seg(t,2.8,3.5));
  const a=seg(t,3.2,4.4,E.q4),c=seg(t,3.35,4.55,E.q4),a0=PI+PI*a;
  r.Q1.setAttribute('d',arcD(L(52,285.4,a),L(121.83,72,a)-60*Math.sin(PI*a),L(45,56,a),a0,a0+PI/2-D0*(1-a)));
  r.Q2.setAttribute('d',arcD(L(52,285.4,c),L(121.83,184,c)-60*Math.sin(PI*c),L(45,56,c),1.5*PI+D0*(1-c),2*PI));
  dash(r.KS,seg(t,3.9,4.5));
}
const DUR=4.6;let t0=null;tour(0);
const tick=now=>{if(t0===null)t0=now+250;const t=Math.max(0,(now-t0)/1000);tour(Math.min(t,DUR));
  if(t<DUR)requestAnimationFrame(tick);else{mark.innerHTML=filled;hero.classList.add('ready')}};
requestAnimationFrame(tick);
})();
