{
/* people who ask for less motion get a still page */
document.documentElement.classList.add(matchMedia('(prefers-reduced-motion:reduce)').matches?'still':'js');
/* ---- Fill these in with the builder's real details. Empty ones show as "To be added". ---- */
const SITE={builder:'',address:'',rera:'WBRERA/P/HOW/2026/004… (last digits to be confirmed)',phone:'+91 90512 30000',whatsapp:''/* e.g. 9198XXXXXXXX */,possession:'Launching soon. Date to be added'};
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),all=(q,r=document)=>[...r.querySelectorAll(q)],still=document.documentElement.classList.contains('still'),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
$('det').innerHTML=[['Homes','2 and 3 BHK flats'],['Starting price','₹51 lakh*'],['Towers','6 to 7 planned'],['Height','G+7 or G+8'],['Amenities','15+'],['Builder',SITE.builder],['Site address',SITE.address,'Bally, Howrah. Full address to be added'],['WBRERA number',SITE.rera],['Possession',SITE.possession],['Sales phone',SITE.phone]].map(([a,b,c])=>`<div><dt>${a}</dt><dd${b?'':' class="tba"'}>${a==='Sales phone'?`<a href="tel:${esc(b.replace(/ /g,''))}">${esc(b)}</a>`:esc(b||c||'To be added by the builder').replace(/\//g,'/<wbr>')}</dd></div>`).join('');
$('how').textContent=SITE.whatsapp?'Fill this in and send it to the sales team on WhatsApp.':'Fill this in to get a message you can copy and send. Nothing is sent from this page.';


const G=[['garden-dusk','The garden in the evening'],['garden','Water court and pavilion'],['play','Children’s play corner'],['dining','Dining and kitchen side'],['bedroom','Main bedroom'],['balcony','Garden view from a sixth-level balcony'],['aerial','The full society from above the street']];
const reel=$('reel');reel.innerHTML=G.map(([f,c])=>`<figure><img loading="lazy" decoding="async" src="media/${f}.jpg" alt="Concept render: ${c}"><figcaption>${c}</figcaption></figure>`).join('');
const step=d=>{const w=reel.children[1].offsetLeft-reel.children[0].offsetLeft;reel.scrollTo({left:(Math.round(reel.scrollLeft/w)+d)*w,behavior:still?'auto':'smooth'})};
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);reel.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();step(d)}};
{let s='<rect x="0" y="420" width="620" height="3" fill="var(--ink)"/>';const T=(x,n)=>{const w=230,h=36,g=42,y0=420;let o=``;for(let i=0;i<6;i++)if(i!==2&&i!==3)o+=`<rect x="${x+6+i*42}" y="${y0-g}" width="8" height="${g}" fill="#5d5148"/>`;o+=`<rect x="${x+88}" y="${y0-g}" width="54" height="${g}" fill="#2f5c66"/>`;
for(let f=0;f<n;f++){const y=y0-g-(f+1)*h;o+=`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8c7867"/>`;for(const b of[6,174])o+=`<rect x="${x+b}" y="${y+7}" width="50" height="${h-9}" fill="#2f5c66"/><rect x="${x+b-6}" y="${y+h-15}" width="62" height="13" fill="#a9cdd2"/><rect x="${x+b-6}" y="${y+h-3}" width="62" height="4" fill="#fff"/>`;for(const b of[66,144])o+=`<rect x="${x+b}" y="${y+10}" width="20" height="17" fill="#2f5c66"/><rect x="${x+b-2}" y="${y+7}" width="24" height="3" fill="#fff"/>`;o+=`<rect x="${x+104}" y="${y+4}" width="22" height="${h-6}" fill="#4c7d88"/></g>`}
o+=`<rect x="${x+94}" y="${y0-g-n*h-12}" width="7" height="${n*h+12}" fill="#3a2f2e"/><rect x="${x+129}" y="${y0-g-n*h-12}" width="7" height="${n*h+12}" fill="#3a2f2e"/><rect x="${x-3}" y="${y0-g-n*h-7}" width="${w+6}" height="8" fill="#e6e0d3"/>`;
return o+`<text x="${x+w/2}" y="452" text-anchor="middle" font-size="22" font-weight="600" fill="var(--ink)">G+${n}</text>`};
s+=T(48,7)+T(342,8);for(let f=0;f<9;f++)s+=`<text x="588" y="${f?420-42-f*36+24:404}" font-size="17" fill="var(--soft)">${f||'G'}</text>`;$('elev').innerHTML=s}

// menu
const nav=$('nav'),menu=$('menu'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));all('nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));addEventListener('keydown',e=>e.key==='Escape'&&setMenu(false));
// one engine for everything that moves with the page. It measures once, then only moves layers the phone can slide without repainting
{const FN=241,PINS={"l":[["Tower 1",0.2919,0.1388],["Tower 2",0.5,0.1308],["Tower 3",0.7081,0.1388],["Tower 4",0.7648,0.4745],["Tower 5",0.7419,0.8257],["Tower 6",0.2581,0.8257],["Tower 7",0.2352,0.4745],["Water court",0.5,0.4858],["Play",0.5993,0.5478],["Gate",0.5,0.9313]],"p":[["1",0.2124,0.3428],["2",0.5,0.3392],["3",0.7876,0.3428],["4",0.8623,0.4898],["5",0.8274,0.6404],["6",0.1726,0.6404],["7",0.1377,0.4898],["Water court",0.5,0.4934],["Play",0.646,0.5223],["Gate",0.5,0.6987]]},BEATS={"p": [[0.0, 0.0, 0.084, 0.199], [0.255, 0.315, 0.397, 0.435], [0.454, 0.482, 0.518, 0.549], [0.571, 0.614, 0.71, 0.773], [0.819, 0.864, 0.929, 0.962], 0.971], "l": [[0.0, 0.0, 0.082, 0.176], [0.217, 0.282, 0.389, 0.46], [0.493, 0.53, 0.573, 0.604], [0.621, 0.656, 0.733, 0.787], [0.83, 0.873, 0.933, 0.964], 0.973]},film=$('film'),cv=$('cv'),beats=all('.beat'),pins=$('pins'),fine=matchMedia('(pointer:fine)').matches;
let kind='',cur=0,want=0,sent=-1,cw=0,ch=0,film_;
const bigPics=async()=>{for(const m of all('#light img,#win img')){m.loading='eager';await m.decode().catch(()=>{})}};
/* the first picture is a still photo of frame one, so the page can be read at once. The film takes over when it is ready */
const heard=m=>{if(m.shown)film.classList.add('ready');if(m.p===1)bigPics()};
/* the night flight. Runs in its own background thread, so a busy page cannot hold it up; older phones run it in the page */
function filmCore(cv,say){
const FN=241,cx=cv.getContext('2d',{alpha:false}),S=self,raf=S.requestAnimationFrame?f=>S.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
let kind='',blobs=[],bits=new Map,low=new Map,busy=0,cur=0,want=0,v=0,ms=14,ahead=12,k=10,last='',on=0,prev=0,lowQ=[],lowBusy=0,done=false,ready=false,shown=false;
const wake=()=>{on||=raf(tick)};
/* one file holds every frame, spread-out frames first, so the flight is usable early and then fills in */
const load=async(url,me)=>{for(let go=0;go<4&&me===kind;go++)try{const r=await fetch(url);if(!r.ok)throw 0;const rd=r.body.getReader();let head=[],n=0,buf=null,idx,at=0,pos=0,j=0;
const put=u=>{buf.set(u,at);at+=u.length;while(j<idx.length&&pos+idx[j][1]<=at){const[i,l]=idx[j++];blobs[i]||=new Blob([buf.subarray(pos,pos+l)],{type:'image/webp'});pos+=l;if(j===31){ready=true;say({p:1})};wake()}};
for(;;){const{done:end,value:u}=await rd.read();if(me!==kind)return rd.cancel();if(end)break;if(buf){put(u);continue}head.push(u);n+=u.length;if(n<4)continue;const a=new Uint8Array(n);let o=0;for(const h of head){a.set(h,o);o+=h.length}const L=new DataView(a.buffer).getUint32(0,true);if(n<4+L)continue;idx=JSON.parse(new TextDecoder().decode(a.subarray(4,4+L)));buf=new Uint8Array(idx.reduce((s,f)=>s+f[1],0));head=[];put(a.subarray(4+L))}
if(j<idx.length)throw 0;buf=null;done=true;for(let i=0;i<FN;i+=4)lowQ.push(i);wake();return}catch{await new Promise(r=>setTimeout(r,800*(go+1)))}
if(me===kind){ready=true;say({p:1});wake()}};
const full=i=>{if(i<0||i>=FN||bits.has(i)||!blobs[i]||busy>=3)return;const me=kind,t=performance.now();bits.set(i,0);busy++;createImageBitmap(blobs[i]).then(b=>{busy--;ms+=(Math.min(80,performance.now()-t)-ms)*.15;if(me!==kind||!bits.has(i))b.close();else{bits.set(i,b);last=''}wake()},()=>{busy--;bits.delete(i)})};
/* small copies of every fourth frame stay ready for very fast flicks */
const small=()=>{if(lowBusy||busy||!lowQ.length||Math.abs(v)>4)return;const i=lowQ.shift(),me=kind;lowBusy=1;const p=kind==='p';createImageBitmap(blobs[i],{resizeWidth:p?360:640,resizeHeight:p?640:360,resizeQuality:'medium'}).then(b=>{lowBusy=0;me===kind?low.set(i,b):b.close();wake()},()=>{lowBusy=0;lowQ=[]})};
const plan=()=>{const c=Math.round(cur),dir=want>=cur?1:-1,sp=Math.abs(v),step=Math.max(1,Math.min(8,Math.ceil(sp*ms/2600))),lead=Math.min(ahead,Math.round(sp*ms/1000));
for(const[i,b]of bits)if(b&&Math.abs(i-c)>ahead+8){b.close();bits.delete(i)}
if(step===1){full(c);full(c+dir)}else full(Math.round(want));
for(let d=0;d<=ahead&&busy<3;d+=step){const i=c+dir*(lead+d);full(step>1?Math.round(i/step)*step:i);if(sp<20&&d<6)full(c-dir*d)}
if(!blobs[c]&&busy<3)for(let d=1;d<FN;d++){const i=blobs[c-d]?c-d:blobs[c+d]?c+d:-1;if(i>=0){full(i);break}}
small()};
const put=(m,o)=>{const W=cv.width,H=cv.height,s=Math.max(W/m.width,H/m.height),w=m.width*s,h=m.height*s;cx.globalAlpha=o;cx.drawImage(m,(W-w)/2,(H-h)/2,w,h)};
const seen=()=>{if(!shown){shown=true;say({shown})}};
const draw=()=>{let n=-1,l=-1;const f=Math.floor(cur),a=bits.get(f),b=bits.get(f+1),mix=Math.round((cur-f)*16)/16;
if(a&&(b||!mix)&&Math.abs(v)<70){const id=f+'|'+mix;if(id===last)return;last=id;put(a,1);if(mix)put(b,mix);seen();S._log?.push([performance.now(),cur,f+mix]);return}
for(const[i,m]of bits)if(m&&(n<0||Math.abs(i-cur)<Math.abs(n-cur)))n=i;const q=Math.round(cur/4)*4;if(low.get(q)&&(n<0||Math.abs(n-cur)>Math.abs(q-cur)+1))l=q;
if(n<0&&l<0)return;const id=l>=0?'s'+l:n+'|0';if(id===last)return;last=id;put(l>=0?low.get(l):bits.get(n),1);seen();S._log?.push([performance.now(),cur,l>=0?l:n])};
const tick=t=>{on=0;if(!ready){/* hold on frame one until the whole route is covered, then glide to where the page is */plan();draw();return}
const dt=Math.min(.05,prev?Math.max(.001,(t-prev)/1000):1/60),old=cur;cur+=(want-cur)*(1-Math.exp(-dt*k));if(Math.abs(want-cur)<.04)cur=want;v+=((cur-old)/dt-v)*.35;if(cur===want&&Math.abs(v)<1)v=0;plan();draw();if(cur!==want||v){prev=t;wake()}else prev=0};
return m=>{if(m.w&&(cv.width!==m.w||cv.height!==m.h)){cv.width=m.w;cv.height=m.h;last='';draw()}
if(m.kind&&m.kind!==kind){kind=m.kind;ahead=m.ahead;k=m.k;blobs=[];for(const M of[bits,low]){for(const b of M.values())b&&b.close();M.clear()}lowQ=[];done=ready=false;last='';load(m.url,kind)}
if('want'in m)want=m.want;wake()}}

try{if(!cv.transferControlToOffscreen||!window.Worker)throw 0;const w=new Worker(URL.createObjectURL(new Blob([filmCore+';onmessage=e=>{if(e.data.cv){self.go=filmCore(e.data.cv,m=>postMessage(m))}else go(e.data)}'],{type:'text/javascript'}))),o=cv.transferControlToOffscreen();w.onmessage=e=>heard(e.data);w.postMessage({cv:o},[o]);film_=m=>w.postMessage(m)}catch{film_=filmCore(cv,heard)}
const drawText=()=>{const A=BEATS[kind];beats.forEach((e,i)=>{const[p,q,r,s]=A[i],up=i?cl((cur-p)/(q-p)):1,dn=cl((s-cur)/(s-r)),o=Math.min(up,dn),y=((1-up)-(1-dn))*46,v=o>.002;if(e._v!==v){e._v=v;e.style.visibility=v?'visible':'hidden'}if(v){e.style.opacity=o.toFixed(3);e.style.transform=`translate3d(0,${y.toFixed(1)}px,0)`}const c=!i&&o>.6?'auto':'none';if(e._c!==c)e.style.pointerEvents=e._c=c});const on=cur>A[5];if(pins._on!==on)pins.classList.toggle('on',pins._on=on)};
const zoom=$('zoom'),win=$('win'),wimg=win.firstElementChild,light=$('light'),lens=$('lens'),limg=lens.firstElementChild;
let drawn=-1,vh=innerHeight,G0={},zc=0,lx=.34,ly=.46,tx=lx,ty=ly,free=!still,lt=0,raf=0,prev=0,sy=scrollY,ty0=null,wheelAt=0;
const abs=e=>{const r=e.getBoundingClientRect();return{t:r.top+scrollY,h:r.height,w:r.width,l:r.left}};
const measure=()=>{vh=$('ruler').offsetHeight;const f=abs(film);G0={D:lens.offsetWidth/2,f,z:abs(zoom),l:abs(light)};
if(!still){const b=cv.getBoundingClientRect(),k=b.width/b.height<.8?'p':'l',[iw,ih]=k==='p'?[720,1280]:[1280,720],s=Math.max(b.width/iw,b.height/ih),d=Math.min(devicePixelRatio||1,Math.max(1,1/s)),W=Math.round(b.width*d),H=Math.round(b.height*d);if(cw!==W||ch!==H)film_({w:cw=W,h:ch=H});
if(k!==kind){kind=k;drawn=-1;pins.innerHTML=PINS[k].map(([n],i)=>`<span style="--i:${i}">${n}</span>`).join('');film_({kind:k,url:new URL(`film3/${k}.bin`,location.href).href,ahead:fine?16:12,k:fine?14:10})}
all('span',pins).forEach((e,i)=>{const P=PINS[k][i];e.style.left=b.width/2+(P[1]-.5)*iw*s+'px';e.style.top=b.height/2+(P[2]-.5)*ih*s+'px'})}wake()};
const flag=(e,n,v)=>{if(e['_'+n]!==v)e.classList.toggle(n,e['_'+n]=v)};
const tick=now=>{raf=0;const dt=Math.min(.05,prev?(now-prev)/1000:1/60);prev=now;let again=false;const ease=(a,b,k,e)=>{const v=a+(b-a)*(1-Math.exp(-dt*k));return Math.abs(b-v)<e?b:(again=true,v)};
if(ty0!==null){sy=ease(sy,ty0,9,.4);scrollTo(0,sy);if(sy===ty0)ty0=null}else sy=scrollY;const y=sy,g=G0;
flag(nav,'solid',still||g.f.t+g.f.h-y<vh*.93);
if(!still){if(y<g.f.t+g.f.h+vh){want=Math.round(cl((y-g.f.t)/(g.f.h-vh))*(FN-1))/(FN-1);/* always come to rest on one sharp frame */cur=ease(cur,want,fine?14:10,.0002);if(want!==sent)film_({want:(sent=want)*(FN-1)});if(cur!==drawn)drawText(drawn=cur)}
if(y+vh>g.z.t&&y<g.z.t+g.z.h){let p=cl((y-g.z.t+vh*.25)/(g.z.h-vh)*1.05);p=p*p*(3-2*p);zc=ease(zc,p,12,.0004);const a=.7+.3*zc,b=.66+.34*zc,k=1.25-.25*zc;win.style.transform=`scale(${a.toFixed(4)},${b.toFixed(4)})`;wimg.style.transform=`scale(${(k/a).toFixed(4)},${(k/b).toFixed(4)})`}
}
if(y+vh>g.l.t&&y<g.l.t+g.l.h){if(free){lt+=dt;tx=.5+.3*Math.sin(lt*.7+4);ty=.46+.14*Math.sin(lt*1.1);again=true}lx=still?tx:ease(lx,tx,free?3:14,.0004);ly=still?ty:ease(ly,ty,free?3:14,.0004);const D=g.D,X=lx*g.l.w-D,Y=ly*g.l.h-D;lens.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`;limg.style.transform=`translate3d(${(-X).toFixed(1)}px,${(-Y).toFixed(1)}px,0)`}
if(again)wake();else prev=0};
const wake=()=>{raf||=requestAnimationFrame(tick)};
addEventListener('scroll',wake,{passive:true});
/* mouse wheels move in jumps, so glide between them. Touch and keyboard keep the browser's own scrolling */
if(fine&&!still)addEventListener('wheel',e=>{if(e.ctrlKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||document.body.style.overflow==='hidden')return;const t=e.target;if(t.closest&&t.closest('textarea,select'))return;e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?vh:1);if(ty0===null)sy=scrollY;ty0=cl((ty0??sy)+dy,0,document.documentElement.scrollHeight-innerHeight);wake()},{passive:false});
for(const n of['pointerdown','keydown'])addEventListener(n,()=>{ty0=null},{passive:true,capture:true});
const toLight=e=>{free=false;tx=cl((e.clientX-G0.l.l)/G0.l.w);ty=cl((e.clientY-(G0.l.t-scrollY))/G0.l.h);wake()};light.onpointermove=light.onpointerdown=toLight;
let rw=0;new ResizeObserver(()=>{cancelAnimationFrame(rw);rw=requestAnimationFrame(measure)}).observe(document.body);addEventListener('resize',measure);measure();}

// drawing room: the same drawing data as the DXF files
{const LC={HATCH:'#1f3239',CENTRE:'#c4564a',FURN:'#93a4ab',SAN:'#d58be0',ELEC:'#ffd54a',WIN:'#5aa2ff',DOOR:'#4fd0e0',WALL:'#f3ede1',DIM:'#69d08a',TAG:'#f0a35e',GRID:'#e06a5c',SECT:'#ffd54a',TEXT:'#f3ede1',FRAME:'#4a5d65'},SETS=[['Walls',['WALL','HATCH']],['Doors and windows',['DOOR','WIN','TAG']],['Furniture',['FURN','SAN','ELEC']],['Sizes',['DIM']],['Grid lines',['CENTRE','GRID','SECT']]];
const dw=$('dw'),sheet=$('sheet'),xy=$('xy'),off=new Set;let DATA,name='plan3',vb=[0,0,1,1],home=vb,full=vb,vr=0;
const setVB=()=>{dw.setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '))};
const fly=b=>{cancelAnimationFrame(vr);if(still){vb=[...b];return setVB()}const a=[...vb],t0=performance.now(),f=t=>{const k=cl((t-t0)/900),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;vb=a.map((v,i)=>v+(b[i]-v)*e);setVB();if(k<1)vr=requestAnimationFrame(f)};vr=requestAnimationFrame(f)};
const fit=([x,y,w,h],m)=>{const W=sheet.clientWidth,H=sheet.clientHeight;x-=w*m;y-=h*m;w*=1+2*m;h*=1+2*m;const s=Math.max(w/W,h/(H*(m>.05?.88:1)));return[x+w/2-W*s/2,y+h/2-H*s*(m>.05?.44:.5),W*s,H*s]};
const ink=()=>{sheet.classList.remove('draw','wait');if(still)return;requestAnimationFrame(()=>{sheet.classList.add('draw');setTimeout(()=>sheet.classList.remove('draw'),3000)})};
const show=(n,pen=true)=>{name=n;const{e,r}=DATA[n],G={};let X=[1e9,-1e9],Y=[1e9,-1e9],i=0;const small=sheet.clientWidth<700;
for(const q of e){const l=q[0];let o='';if(q[1]==='p'){for(const[a,b]of q[2]){X=[Math.min(X[0],a),Math.max(X[1],a)];Y=[Math.min(Y[0],b),Math.max(Y[1],b)]}o=`<path pathLength="1" style="--t:${(i++*.004).toFixed(3)}s" d="M${q[2].map(p=>p.join(' ')).join('L')}${q[3]?'Z':''}"/>`}
if(q[1]==='a'){const[,,[x,y],R,a,b]=q,P=d=>[(x+R*Math.cos(d*Math.PI/180)).toFixed(0),(y+R*Math.sin(d*Math.PI/180)).toFixed(0)];o=b-a>=360?`<circle pathLength="1" style="--t:${(i++*.004).toFixed(3)}s" cx="${x}" cy="${y}" r="${R}"/>`:`<path pathLength="1" style="--t:${(i++*.004).toFixed(3)}s" d="M${P(a)}A${R} ${R} 0 0 1 ${P(b)}"/>`}
if(q[1]==='t'){const[,,[x,y],s,h,al,rot]=q;o=`<text x="${x}" y="${y}" font-size="${h}" text-anchor="${al==='s'?'start':'middle'}"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}>${esc(s)}</text>`}
if(q[1]==='h')o=`<path style="stroke:none;fill:${LC.HATCH}" fill-rule="evenodd" d="${q[2].map(R=>'M'+R.map(p=>p.join(' ')).join('L')+'Z').join('')}"/>`;(G[l]||=[]).push(o)}
dw.innerHTML=Object.keys(LC).filter(l=>G[l]).map(l=>`<g class="${l}${off.has(l)?' hide':''}" stroke="${LC[l]}"${l==='CENTRE'?' stroke-opacity=".55"':''}>${G[l].join('').replace(/<text /g,`<text stroke="none" fill="${LC[l]}" `)}</g>`).join('');
full=fit([X[0],Y[0],X[1]-X[0],Y[1]-Y[0]],.01);home=small?fit(n==='section'?[-1300,-4200,13100,5300]:[-2300,-2200,15300,13800],0):full;vb=[...home];setVB();
if(pen)ink();
$('rooms').innerHTML='<option value="-1">Whole drawing</option>'+r.map((q,i)=>`<option value="${i}">${q[0]}</option>`).join('');
$('rooms').onchange=e=>{const q=r[e.target.value];fly(q?fit(q.slice(1).map(v=>v*1000),.09):full)}};
$('layers').insertAdjacentHTML('beforeend',SETS.map(([n],i)=>`<label><input type="checkbox" checked data-l="${i}">${n}</label>`).join(''));
$('layers').onchange=e=>SETS[e.target.dataset.l][1].forEach(l=>{e.target.checked?off.delete(l):off.add(l);dw.querySelector('.'+l)?.classList.toggle('hide',!e.target.checked)});
all('[data-s]').forEach(b=>b.onclick=()=>{all('[data-s]').forEach(c=>c.setAttribute('aria-pressed',c===b));$('dxf').href=`drawings/Swapnaneer-${b.dataset.f}.dxf`;if(DATA)show(b.dataset.s)});
const zoomBy=k=>{const w=cl(vb[2]*k,full[2]*.08,full[2]*1.3),h=w*vb[3]/vb[2];fly([vb[0]+(vb[2]-w)/2,vb[1]+(vb[3]-h)/2,w,h])};$('cin').onclick=()=>zoomBy(.62);$('cout').onclick=()=>zoomBy(1.6);$('call0').onclick=()=>{$('rooms').value=-1;fly(full)};
let pd=null;dw.onpointerdown=e=>{pd=[e.clientX,e.clientY];dw.setPointerCapture(e.pointerId);cancelAnimationFrame(vr);sheet.classList.add('pan')};dw.onpointermove=e=>{const s=vb[2]/sheet.clientWidth,b=sheet.getBoundingClientRect();if(e.pointerType==='mouse')xy.textContent=`X ${Math.round(vb[0]+(e.clientX-b.left)*s)}  Y ${Math.round(vb[1]+(e.clientY-b.top)*s)}`;if(!pd)return;vb[0]-=(e.clientX-pd[0])*s;vb[1]-=(e.clientY-pd[1])*s;pd=[e.clientX,e.clientY];setVB()};dw.onpointerleave=()=>{xy.textContent=''};dw.onpointerup=dw.onpointercancel=()=>{pd=null;sheet.classList.remove('pan')};
/* prepare the drawing while the page is still opening, so scrolling to it costs nothing. The pen starts when it is in view */
(async()=>{try{DATA=await(await fetch('drawings/drawings.json')).json();if(!still)sheet.classList.add('wait');show(name,false);const v=new IntersectionObserver(q=>{if(q[0].isIntersecting){v.disconnect();ink()}},{threshold:.25});v.observe(sheet)}catch{sheet.insertAdjacentHTML('beforeend','<p style="padding:24px">The drawing could not load. Use the DXF files below.</p>')}})();
let sw=sheet.clientWidth;new ResizeObserver(()=>{if(DATA&&dw.firstChild&&Math.abs(sheet.clientWidth-sw)>40){sw=sheet.clientWidth;show(name,false)}}).observe(sheet)}

// enquiry
$('f').onsubmit=e=>{e.preventDefault();const m=`Swapnaneer enquiry\nName: ${$('nm').value}\nMobile: ${$('ph').value}\nHome: ${$('ty').value}\nPreferred day: ${$('dt').value}${$('ms').value?'\nNote: '+$('ms').value:''}`;$('out').textContent=m;$('res').hidden=false;$('ra').innerHTML=SITE.whatsapp?`<a class="btn" href="https://wa.me/${encodeURIComponent(SITE.whatsapp)}?text=${encodeURIComponent(m)}">Send on WhatsApp</a>`:'<button type="button" class="btn">Copy message</button><a class="quiet" href="tel:+919051230000">Call sales</a>';$('rt').textContent=SITE.whatsapp?'Your message is ready. Send it to the sales team:':'Your message is ready. It has not been sent. Copy it, or call the sales team.';if(!SITE.whatsapp)$('ra').firstChild.onclick=async b=>{try{await navigator.clipboard.writeText(m);b.target.textContent='Copied'}catch{b.target.textContent='Select the text to copy it'}}};


// live 3D model, loaded only when asked for
const V={all:[[0,6,0],150,.42,.42],gate:[[0,5,58],34,.4,.13],garden:[[0,2,-4],52,.35,.3],tower:[[-50,15,39],52,.55,.12]};
let R,S,cam,t=[...V.all[0]],r=V.all[1],a=V.all[2],b=V.all[3],goal=null,raf=0;const st=$('stage'),bs=all('button',$('ctl'));
const load=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.body.append(s)});
// goal moves are eased by real time, so they feel the same on 60 Hz and 120 Hz screens
let last=0,va=0,vb=0,held=false,idle=false,seen=true;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,top=1.45,low=.04;
const paint=now=>{raf=0;const dt=Math.min(.05,last?(now-last)/1000:.016);last=now;let more=false;if(goal){let d=0;const e=1-Math.exp(-dt*3.4),m=(x,y,w)=>{d+=Math.abs(y-x)*w;return x+(y-x)*e};t=t.map((x,i)=>m(x,goal[0][i],1));r=m(r,goal[1],1);a=m(a,goal[2],60);b=m(b,goal[3],60);if(d<.04)goal=null;else more=true}
else if(!held){if(Math.abs(va)+Math.abs(vb)>.004){a+=va*dt;b=Math.max(low,Math.min(top,b+vb*dt));const k=Math.exp(-dt*3.2);va*=k;vb*=k;more=true}else if(idle&&seen&&!calm){a+=dt*.05;more=true}}
cam.position.set(t[0]+r*Math.sin(a)*Math.cos(b),Math.max(1.5,t[1]+r*Math.sin(b)),t[2]+r*Math.cos(a)*Math.cos(b));cam.lookAt(...t);R.render(S.scene,cam);if(more)ask();else last=0};
const ask=()=>{raf||=requestAnimationFrame(paint)};
const size=()=>{const w=st.clientWidth,h=st.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h*1.1?62:46;cam.updateProjectionMatrix();ask()};
const build=dusk=>{S?.scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose?.();o.dispose?.()});S=SapnaScene.society(R,{dusk,leaves:innerWidth<800?260:480});const h=new THREE.HemisphereLight(dusk?'#a3aee0':'#d9e9f8',dusk?'#6b5548':'#9a9a80',dusk?.75:1.25);S.scene.add(h);S.scene.traverse(o=>{if(o.material?.isMeshStandardMaterial&&o.material.metalness<.25)o.material.envMapIntensity=.4});S.scene.backgroundIntensity=1;S.scene.fog.color.set(dusk?'#efb183':'#d5e2e4');R.toneMappingExposure=dusk?.85:.46;R.shadowMap.needsUpdate=true;ask()};
$('open3d').onclick=async e=>{const B=e.currentTarget;B.disabled=true;B.textContent='Loading the model…';try{if(!window.THREE)await load('three.min.js');if(!window.SapnaScene)await load('scene.js');await document.fonts?.load('700 40px Philosopher').catch(()=>{});
R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;cam=new THREE.PerspectiveCamera(46,1,1,900);build(false);const c=R.domElement;c.setAttribute('aria-label','3D model. Drag to rotate');st.append(c);new ResizeObserver(size).observe(st);B.remove();$('ctl').hidden=false;
idle=true;new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)ask()}).observe(st);
let p=null;c.onpointerdown=e=>{p=[e.clientX,e.clientY,e.timeStamp];c.setPointerCapture(e.pointerId);goal=null;held=true;idle=false;va=vb=0};
c.onpointermove=e=>{if(!p)return;const dx=(e.clientX-p[0])*-.0055,dy=(e.clientY-p[1])*.004,q=Math.max(.008,(e.timeStamp-p[2])/1000);a+=dx;b=Math.max(low,Math.min(top,b+dy));va=va*.6+dx/q*.4;vb=vb*.6+dy/q*.4;p=[e.clientX,e.clientY,e.timeStamp];ask()};
c.onpointerup=c.onpointercancel=e=>{if(p&&e.timeStamp-p[2]>90)va=vb=0;p=null;held=false;va=Math.max(-2.5,Math.min(2.5,va));vb=Math.max(-1,Math.min(1,vb));ask()}}catch(x){console.error(x);B.disabled=false;B.textContent='The 3D model could not load. Try again'}};
const go=g=>{idle=false;va=vb=0;const turn=Math.PI*2;a=((a+Math.PI)%turn+turn)%turn-Math.PI;goal=g;if(calm){[t,r,a,b]=[[...g[0]],g[1],g[2],g[3]];goal=null}ask()};
bs.forEach(x=>{if(x.dataset.v)x.onclick=()=>{bs.forEach(y=>y.dataset.v&&y.setAttribute('aria-pressed',y===x));go(V[x.dataset.v])}});
$('zin').onclick=()=>go([[...t],Math.max(16,(goal?.[1]||r)*.78),a,b]);$('zout').onclick=()=>go([[...t],Math.min(230,(goal?.[1]||r)*1.28),a,b]);$('eve').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);build(on)};
}
