// Motor: todo depende solo de t (segundos), así cada cuadro se puede volver a generar igual.
const BEAT=0.6;
const C={y:'#ffc91f',r:'#e8391f',b:'#1746c9',g:'#0f4a48',k:'#15130f',w:'#ffffff',p:'#ffb3c4'};
const INK={y:C.k,w:C.k,p:C.k,r:C.w,b:C.w,g:C.w,k:C.w};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const out=x=>1-Math.pow(1-cl(x),4);
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
// interpola puntos [[tiempo_en_pulsos,valor],...]
const key=(k,b)=>{if(b<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(b<k[i][0]){const[a,v]=k[i-1],[c,w]=k[i];return v+(w-v)*io((b-a)/(c-a))}return k[k.length-1][1]};
const el=(h,p)=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstElementChild;p.append(e);return e};

function build(R){
  const st=document.getElementById('stage');st.innerHTML='<div id="bgs"></div><div id="phone"><div id="glass"><div id="view"></div><div id="notch"></div></div></div><div id="over"></div>';
  const $=i=>document.getElementById(i);
  let b=0,prev=null;const S=[];
  R.scenes.forEach((s,i)=>{
    const o={...s,i,b0:b,b1:b+s.b};b+=s.b;
    o.bgE=el(`<div class="bg" style="background:${C[s.bg]}"></div>`,$('bgs'));
    o.capE=el(`<div class="cap" style="color:${INK[s.bg]};${s.size?`font-size:${s.size}px`:''}">${(s.cap||'').split('\n').map(l=>l.split(' ').map(w=>{const h=/^\*/.test(w);w=w.replace(/\*/g,'').replace(/_/g,'&nbsp;');const hb=s.bg==='y'?C.k:C.y,hc=s.bg==='y'?C.y:C.k;return `<span class="w ${h?'hl':''}"><i ${h?`style="background:${hb};color:${hc}"`:''}><em>${w}</em></i></span>`}).join(' ')).join('<br>')}</div>`,$('over'));
    o.ws=[...o.capE.querySelectorAll('i')];o.hs=[...o.capE.querySelectorAll('.hl i')];
    if(s.card)o.cardE=el(`<div class="card">${s.card}</div>`,$('over'));
    if(s.tag)o.tagE=el(`<div class="tag" style="color:${INK[s.bg]}">${s.tag}</div>`,$('over'));
    if(s.scr){ // una pantalla nueva o la misma de antes
      if(prev&&s.same)o.sc=prev;else{const d=SCREENS[s.scr[0]](...(s.scr.slice(1)));const e=el(`<div class="scr" style="background:${d.bg||'#fff'}">${d.html}${d.bg?`<div class="tb" style="background:${d.bg};color:${d.ink||'#15130f'}">${SB}</div>`:''}</div>`,$('view'));o.sc={e,up:d.up,from:o.b0,push:false};prev=o.sc}
      if(!s.real)o.ejE=el(`<div class="ej" style="color:${INK[s.bg]}">Negocio de ejemplo</div>`,$('over'));
    }
    (s.nums||[]).forEach(n=>{n.e=el(`<div class="num">${n.n}</div>`,$('glass'))});
    S.push(o);
  });
  const tapE=el('<div id="tap"></div>',$('glass'));
  const eb0=b,end=el(endHTML(R),$('over'));b+=9;
  const total=b*BEAT;
  // cortes: cada uno se une en componer.py con un efecto de Cinetic
  const cuts=[];S.forEach((s,i)=>{if(!i)return;const p=S[i-1],k=s.tr||(s.same?(s.bg===p.bg?'':'filo'):'bandas');if(k)cuts.push({t:s.b0*BEAT,tr:k})});
  cuts.push({t:eb0*BEAT,tr:'abre'});
  // la palabra resaltada hace lo que dice
  function actuar(s,b){
    const[k,a]=s.act,hb=s.bg==='y'?C.k:C.y,hc=s.bg==='y'?C.y:C.k;
    s.hs.forEach((w,j)=>{const m=w.firstElementChild;w.parentNode.style.overflow=b>1.3?'visible':'hidden';let x='';
      if(k==='toca')x=`scale(${1-.16*Math.sin(Math.PI*cl((b-s.tap[0])/.55))})`;
      if(k==='salta')(s.pops||[]).forEach(p=>{const q=cl((b-p-.06*j)/.5);if(p>1&&q>0&&q<1)x=`translateY(${-20*Math.sin(Math.PI*q)}px) rotate(${-2*Math.sin(Math.PI*2*q)}deg)`});
      if(k==='cae'){const q=back((b-a)/1);x=`translateY(${26*q}px) rotate(${7*q}deg)`;w.style.transformOrigin='0 50%'}
      if(k==='aparece')w.style.opacity=.14+.86*io((b-a)/.5);
      if(k==='seva')w.style.opacity=1-.86*io((b-a)/1.2);
      if(k==='llena'){const p=key(a,b)*100,F=s.fill||hb;w.style.background=`linear-gradient(to top,${F} ${p}%,transparent ${p}%)`;w.style.boxShadow=`inset 0 0 0 7px ${F}`;
        m.style.cssText=`font-style:normal;color:transparent;background:linear-gradient(to top,${s.fill?'#fff':hc} ${p}%,${s.fill||INK[s.bg]} ${p}%);-webkit-background-clip:text;background-clip:text`}
      if(b>1.3||k==='toca')w.style.transform+=' '+x});
  }
  function render(t){
    const B=t/BEAT;let cur=S.find(s=>B>=s.b0&&B<s.b1)||null;
    const inEnd=B>=eb0;
    S.forEach((s,i)=>{
      const vis=B>=s.b0&&B<s.b1;
      s.bgE.style.display=vis?'':'none';
      
      const on=s===cur;const ca=s.capAt||0;s.capE.style.display=on&&B>=s.b0+ca?'':'none';
      if(on)s.ws.forEach((w,j)=>{const q=i===0&&j<99?back((B-s.b0+.5-j*.05)/.5):back((B-s.b0-ca-.02-j*.13)/.62);w.style.transform=`translateY(${(1-q)*115}%)`});if(on&&s.act)actuar(s,B-s.b0);
      if(s.tagE)s.tagE.style.display=on?'':'none';if(s.ejE)s.ejE.style.display=on&&B>=s.b0+(s.phAt||0)?'':'none';
      if(s.cardE){s.cardE.style.display=on?'':'none';if(on){const q=back((B-s.b0)/.8),x=s.leave?io((B-s.leave-s.b0)/.8):0;s.cardE.style.transform=`translate(${x*-1250}px,${(1-q)*900}px) rotate(${-2.2+(1-q)*9-x*14}deg)`;
        const st=s.cardE.querySelector('.st');if(st){st.style.backgroundImage=`linear-gradient(${C.r},${C.r})`;st.style.backgroundRepeat='no-repeat';st.style.backgroundPosition='0 56%';st.style.backgroundSize=`${io((B-s.b0-(s.strike||2.2))/.8)*100}% .13em`}}}
      (s.nums||[]).forEach(n=>{const q=B>=s.b0+n.at&&on?back((B-s.b0-n.at)/.5):0,of=n.off?io((B-s.b0-n.off)/.4):0;n.e.style.display=q>0&&of<1?'':'none';n.e.style.left=n.x*1.9474+'px';n.e.style.top=n.y*1.9474+'px';n.e.style.transform=`scale(${q*(1-of)})`});
    });
    // celular
    const f=S.find(s=>s.scr),ph=$('phone');
    const show=cur&&cur.scr&&B>=cur.b0+(cur.phAt||0);
    ph.style.display=show?'':'none';tapE.style.display='none';
    if(show){
      const first=cur===f||cur.enter,a=B-cur.b0-(cur.phAt||0),q=first&&!(cur.i===0)?back(a/.9):1,bump=1+.018*Math.sin(Math.PI*cl(a/.6));
      const z=cur.zoom?key(cur.zoom.map(k=>[k[0],k[1]]),B-cur.b0):1,zy=cur.zoom?cur.zoom[0][2]||30:30;
      const y0=cur.phY||0;
      ph.style.transformOrigin=`50% ${zy}%`;
      ph.style.transform=`translateY(${(1-q)*1300+y0+Math.sin(t*1.3)*5}px) rotate(${(1-q)*8+Math.sin(t*.8)*.35}deg) scale(${z*bump})`;
      const list=[...new Set(S.filter(s=>s.sc).map(s=>s.sc))];
      list.forEach((sc,i)=>{const nx=list[i+1];const act=B>=sc.from&&(!nx||B<nx.from+.8);sc.e.style.display=act?'':'none';if(!act)return;
        const p=sc.push?out((B-sc.from)/.75):1;sc.e.style.transform=`translateX(${(1-p)*100}%)`;sc.e.style.zIndex=i;
        sc.up&&sc.up(sc.e,B-sc.from,t)});
      const lg=cur.sc.e.querySelector('.long');if(lg&&cur.scroll){const yy=-key(cur.scroll,B-cur.b0);lg.style.transform=`translateY(${yy}px)`}
      if(cur.tap){const[at,x,y]=cur.tap,d=B-cur.b0-at;if(d>-1&&d<.9){const p=out((d+1)/.8),pr=1-.28*Math.sin(Math.PI*cl(d/.4));tapE.style.display='';tapE.style.left=(x*1.9474+(1-p)*300)+'px';tapE.style.top=(y*1.9474+(1-p)*420)+'px';tapE.style.transform=`scale(${pr})`;tapE.style.opacity=cl((.9-d)/.3)}}
    }
    // cierre
    end.style.display=inEnd?'':'none';if(inEnd)endUp(end,B-eb0,t);
  }
  // marcas de sonido para la banda sonora
  const cues=[];S.forEach((s,i)=>{if(i)cues.push(['whoosh',s.b0*BEAT]);if(s.tap)cues.push(['tap',(s.b0+s.tap[0])*BEAT]);(s.nums||[]).forEach(n=>cues.push(['pop',(s.b0+n.at)*BEAT]));(s.pops||[]).forEach(p=>cues.push(['pop',(s.b0+p)*BEAT]));(s.dings||[]).forEach(p=>cues.push(['ding',(s.b0+p)*BEAT]))});
  cues.push(['whoosh',eb0*BEAT],['pop',(eb0+3.9)*BEAT],['ding',(eb0+4)*BEAT]);
  return{render,total,cues,cuts,beats:b,endAt:eb0*BEAT};
}
const LOGO=`<svg width="164" height="128" xmlns="http://www.w3.org/2000/svg" viewBox="38 56 164 128"><path d="M42 60h55l23 58-27 62z" fill="#fff"/><path d="M142 60h55l-50 120-27-62z" fill="#7fa8a2"/><path d="M120 118l27 62H93z" fill="#15211f"/></svg>`;
const TOLDO=(w=1080,h=230,n=9,c1=C.r,c2='#fff')=>{const s=w/n;let o='';for(let i=0;i<n;i++)o+=`<path d="M${i*s} 0h${s}v${h-s/2}a${s/2} ${s/2} 0 0 1-${s} 0z" fill="${i%2?c2:c1}"/><path d="M${i*s} ${h-s/2-26}h${s}v26a${s/2} ${s/2} 0 0 1-${s} 0z" fill="#000" opacity=".12"/>`;return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${o}</svg>`};
function endHTML(R){return `<div id="end" class="bg" style="background:${C.g};color:#fff"><div class="aw abs" style="left:0;top:0">${TOLDO(1080,250,9,C.y)}</div>
<div class="t abs" style="left:72px;right:72px;top:345px;font:850 122px/.96 Archivo;font-stretch:78%;letter-spacing:-.018em">${R.end||'¿Quieres la tuya? Escríbeme'}</div>
<div class="s abs" style="left:72px;right:200px;top:735px;font:600 44px/1.25 Archivo">Hago páginas para negocios pequeños en Colombia.</div>
<div class="bub">PÁGINA</div><div class="inp"><span></span><div class="snd"><svg viewBox="0 0 96 96"><path d="M30 26l42 22-42 22 7-22z" fill="#fff"/></svg></div></div><div class="us">${LOGO}@vitrinalista.co</div></div>`}
function endUp(e,b,t){
  e.querySelector('.aw').style.transform=`translateY(${(1-back((b-.2)/1))*-260}px)`;
  const T=e.querySelector('.t');T.style.transform=`translateY(${(1-out((b-.3)/.8))*80}px)`;T.style.opacity=cl((b-.3)/.4);
  e.querySelector('.s').style.opacity=cl((b-.9)/.5);
  const n=Math.floor(cl((b-1.6)/1.8)*6),sent=b>=3.9;const sp=e.querySelector('.inp span');sp.textContent=sent?'Mensaje…':'PÁGINA'.slice(0,n)+(Math.floor(b*2)%2?'|':'')||'Mensaje…';sp.style.opacity=sent||(!n)?.55:1;
  const B=e.querySelector('.bub'),q=back((b-3.9)/.6);B.style.display=sent?'':'none';B.style.transform=`scale(${q})`;
  e.querySelector('.snd').style.transform=`scale(${1-.2*Math.sin(Math.PI*cl((b-3.6)/.5))})`;
}
