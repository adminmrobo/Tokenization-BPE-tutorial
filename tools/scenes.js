/* ---------- EP.05 토큰 나누기(BPE) : 장면 (si = 대사 번호, f = 대사 안 진행도 0~1, T = 파트 안 초) ---------- */
const FI=D.text.indexOf("figurines"),SN=D.snaps,LENS=D.lens,MG=D.merges,VOC=D.vocab,NM=MG.length;
const show=s=>s.replace(/ /g,"·");
const FACE={};["happy","sia_happy","moa_happy","tired"].forEach(k=>{const im=new Image();im.src=HARU[k];FACE[k]=im});
const SCN=new Image();SCN.src="images/scene_part5.webp";   // Genspark 장면 컷: 지친 하루를 시아·모아가 돕는다
const PAL=()=>[C.plain,C.drop,C.sum,C.vio,C.cyan,C.Y];
const tcol=t=>{const i=VOC.indexOf(t);return i<0?C.off:i<D.chars.length?C.dash:PAL()[(i-D.chars.length)%6]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* 토큰 조각 줄: 넘치면 다음 줄로. 돌려주는 값 = 마지막 줄 아래 y */
function chips(list,x,y,w,o={}){const s=o.s||(W<560?11:13),h=s+10,gap=o.gap??3;let cx=x,cy=y;c.font=`700 ${s}px ui-monospace,Menlo,monospace`;
  list.forEach((t,i)=>{const lab=show(t),tw=c.measureText(lab).width+10;if(cx+tw>x+w){cx=x;cy+=h+(o.ids?s+4:4)}
    const hl=o.hl?o.hl(t,i):false,col=o.col?o.col(t,i):tcol(t),al=(o.al??1)*(o.dim&&!hl?.35:1);
    c.globalAlpha=al;rr(cx,cy,tw,h,4);c.fillStyle=hl?mix(C.panel,C.sum,.55):mix(C.panel,col,t.length>1?.32:.12);c.fill();c.strokeStyle=hl?C.sum:col;c.lineWidth=hl?2:1;c.stroke();
    txt(lab,cx+tw/2,cy+h-6,{a:"center",s,mono:1,w:700,col:C.ink,al});
    if(o.ids)txt(String(VOC.indexOf(t)),cx+tw/2,cy+h+s-1,{a:"center",s:s-3,mono:1,w:600,col:C.mute,al});
    c.globalAlpha=1;cx+=tw+gap});
  return cy+h+(o.ids?s+4:0)}
function hbar(x,y,w,v,mx,col,lab,val,o={}){const lw=o.lw||110;txt(lab,x,y+12,{s:12,mono:1,w:700,col:o.hl?C.ink:C.mute});rr(x+lw,y+2,w-lw-36,12,5);c.fillStyle=C.grid;c.fill();
  rr(x+lw,y+2,Math.max(8,(w-lw-36)*v/mx),12,5);c.fillStyle=col;c.globalAlpha=o.hl?1:.55;c.fill();c.globalAlpha=1;txt(String(val),x+w,y+13,{a:"right",s:12,mono:1,w:800,col:o.hl?col:C.mute})}
function face(k,x,y,s,col){const im=FACE[k];c.save();c.beginPath();c.arc(x,y,s/2,0,7);c.closePath();c.fillStyle=C.panel;c.fill();if(im&&im.complete&&im.naturalWidth){c.clip();c.drawImage(im,x-s/2,y-s/2,s,s)}c.restore();c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();c.arc(x,y,s/2,0,7);c.stroke()}

/* ---- 3D 도우미 (EP.04와 같은 방식) ---- */
function line3(pr,a,b,col,lw=2,o={}){const A=pr(...a),B=pr(...b);c.save();if(o.dash)c.setLineDash([5,4]);c.globalAlpha=o.al??1;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.restore()}
function arrow3(pr,a,b,col,lw=3,o={}){line3(pr,a,b,col,lw,o);const A=pr(...a),B=pr(...b),ang=Math.atan2(B[1]-A[1],B[0]-A[0]),h=o.head||10;c.globalAlpha=o.al??1;c.fillStyle=col;c.beginPath();c.moveTo(B[0],B[1]);c.lineTo(B[0]-h*Math.cos(ang-.42),B[1]-h*Math.sin(ang-.42));c.lineTo(B[0]-h*Math.cos(ang+.42),B[1]-h*Math.sin(ang+.42));c.fill();c.globalAlpha=1}
function axesR(pr,L,o={}){const [lx,ly,lz]=L,o0=o.o||[0,0,0];c.lineWidth=1;
  for(let i=0;i<=lx;i++){c.strokeStyle=i%2?C.grid:C.border;c.globalAlpha=i%2?.6:1;const a=pr(o0[0]+i,o0[1],o0[2]),b=pr(o0[0]+i,o0[1],o0[2]+lz);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  for(let i=0;i<=lz;i++){c.strokeStyle=i%2?C.grid:C.border;c.globalAlpha=i%2?.6:1;const a=pr(o0[0],o0[1],o0[2]+i),b=pr(o0[0]+lx,o0[1],o0[2]+i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.globalAlpha=1;
  const nm=o.names||["x","y","z"],tk=o.tick||[v=>String(v),v=>String(v),v=>String(v)];
  [[nm[0],[lx+1.6,0,0],C.X,0,lx],[nm[1],[0,ly+1.6,0],C.Y,1,ly],[nm[2],[0,0,lz+1.6],C.Z,2,lz]].forEach(([n,e,col,k,len])=>{const E=e.map((v,j)=>v+o0[j]);arrow3(pr,o0,E,col,2.4,{head:9});const p=pr(...E),q=pr(...E.map((v,j)=>e[j]?v-.9:v)),ang=Math.atan2(p[1]-q[1],p[0]-q[0]);
    txt(n,p[0]+14*Math.cos(ang),p[1]+14*Math.sin(ang)+4,{a:"center",s:W<560?11:13,w:800,col});
    if(o.ticks!==false)for(let t=2;t<=len;t+=2){const v=[...o0];v[k]+=t;const P2=pr(...v);txt(tk[k](t),P2[0]+(k===1?-12:0),P2[1]+(k===1?4:14),{a:"center",s:9,mono:1,w:600,col,al:.9})}});
  if(o.origin!==false){const p=pr(...o0);txt("(0, 0, 0)",p[0]-6,p[1]+16,{a:"right",s:10,mono:1,w:600,col:C.mute})}}

/* 합치기 지형: x = 글자 위치(10글자 = 1), y = 조각 길이(2글자 = 1), z = 합친 횟수(2번 = 1) */
function terrain(T,upto,o={}){const NW=W<560,S=o.S||(NW?W*.03:Math.min(W*.032,H*.052)),pr=cam3(o.cx??W*.5,o.cy??H*.5,S,T,{center:[9,3,7.5],pit:-.42,yaw:.32,dist:90});
  axesR(pr,[18,8,15],{names:["x 글자 위치","y 조각 길이","z 합친 횟수"],tick:[v=>String(v*10),v=>String(v*2),v=>String(v*2)]});
  const top=Math.floor(upto),fr=upto-top;
  for(let r=0;r<=Math.min(top,NM);r++){const z=r/2,col=mix(C.plain,C.drop,r/NM),cur=r===top;let x0=0;c.save();c.globalAlpha=cur?1:.35+.4*(r/Math.max(1,top));c.strokeStyle=cur?C.sum:col;c.lineWidth=cur?2.4:1.2;c.beginPath();
    SN[r].forEach((t,i)=>{const x1=x0+t.length,h=t.length/2,a=pr(x0/10,h,z),b=pr(x1/10,h,z),g0=pr(x0/10,0,z);if(i===0){c.moveTo(g0[0],g0[1])}c.lineTo(a[0],a[1]);c.lineTo(b[0],b[1]);x0=x1});
    const g1=pr(x0/10,0,z);c.lineTo(g1[0],g1[1]);c.stroke();
    if(cur){c.globalAlpha=.14;c.fillStyle=C.sum;c.closePath();c.fill()}c.restore();
    if(cur&&o.label!==false){const p=pr(18.4,0,z);txt(`${r}번 합침 · 토큰 ${LENS[r]}`,p[0]+8,p[1]+12,{s:12,w:800,col:C.sum})}}
  return pr}

/* 토큰 수 곡선 (177 → 66) */
function lenChart(x,y,w,h,upto){const m=chart(x,y,w,h,{xr:[0,30],yr:[0,190],xt:[0,10,20,30],yt:[0,60,120,180],title:"합친 횟수에 따른 토큰 수",pl:34});
  const n=Math.floor(upto);pline(m,LENS.slice(0,n+1).map((_,i)=>i),LENS.slice(0,n+1),C.drop,2.4,{dots:0});
  const p=[m.X(n),m.Y(LENS[n])];c.fillStyle=C.sum;c.beginPath();c.arc(p[0],p[1],4.5,0,7);c.fill();txt(String(LENS[n]),p[0]+7,p[1]-7,{s:12,mono:1,w:800,col:C.sum});return m}

/* 사전 51개: 글자 21 + 조각 30 */
function vocabGrid(x,y,w,o={}){const NW=W<560,s=NW?10:12,h=s+20;let cx=x,cy=y;c.font=`700 ${s}px ui-monospace,Menlo,monospace`;
  VOC.forEach((t,i)=>{const lab=show(t),tw=Math.max(28,c.measureText(lab).width+12);if(cx+tw>x+w){cx=x;cy+=h+5}
    const isC=i<D.chars.length,on=o.show?o.show(i):true,hl=o.hl&&o.hl(i);c.globalAlpha=on?1:.18;rr(cx,cy,tw,h,4);c.fillStyle=hl?mix(C.panel,C.sum,.5):mix(C.panel,isC?C.dash:C.drop,isC?.1:.28);c.fill();c.strokeStyle=hl?C.sum:isC?C.border:C.drop;c.lineWidth=hl?2:1;c.stroke();
    txt(String(i),cx+4,cy+s-1,{s:8,mono:1,w:600,col:C.mute,al:on?1:.18});txt(lab,cx+tw/2,cy+h-5,{a:"center",s,mono:1,w:700,col:C.ink,al:on?1:.18});c.globalAlpha=1;cx+=tw+4});return cy+h}

const S=[
// 1 인트로: 지형이 쌓인다
(si,f,T)=>{const NW=W<560,up=si===0?0:si===1?ease(f)*4:4+ease(f)*26;
  terrain(T,up,{cx:NW?W*.56:W*.52,cy:NW?H*.5:H*.5,label:!NW});
  badge(si<2?"한 글자 = 토큰 하나 · 177":`${LENS[0]}글자 → 토큰 ${LENS[Math.floor(up)]}`,NW?W/2:W*.2,24,{s:NW?12:14,col:si<2?C.plain:C.sum});
  if(!NW&&si===2)txt("z(합친 횟수)가 커질수록 조각은 길어지고(y), 줄은 짧아져요",W/2,H-10,{a:"center",s:12,col:C.mute,w:600,al:ease(f*2)})},
// 2 가장 많은 짝
(si,f,T)=>{const NW=W<560,pad=NW?12:24,w=W-pad*2,tp=D.tops[0];
  txt(si<2?"0번 합침 · 한 글자씩 177개":"1번 합침 · i + n → in · 168개",pad,22,{s:13,w:800,col:si<2?C.ink:C.sum});
  const yb=chips(si<2?SN[0]:SN[1],pad,32,w,{s:NW?9:11,gap:1,hl:si<2?(t,i)=>si>0&&((t==="i"&&SN[0][i+1]==="n")||(t==="n"&&SN[0][i-1]==="i")):(t)=>t==="in",dim:si>0});
  const by=Math.min(H-6*22-10,yb+18);txt("붙어 있는 짝 횟수 (많은 순)",pad,by-4,{s:12,w:800,col:C.mute});
  tp.forEach(([a,b,n],j)=>hbar(pad,by+4+j*22,Math.min(w,460),n,tp[0][2],j?C.drop:C.sum,`'${show(a)}' + '${show(b)}'`,n+"번",{hl:j===0&&si>0,lw:NW?96:120}))},
// 3 낱말이냐 글자냐
(si,f,T)=>{const NW=W<560,pad=NW?10:20,w=W-pad*2,ph=(H-40)/3;
  [["낱말 사전",`서로 다른 낱말 ${D.words.length}가지`],["한 글자씩",`토큰 ${LENS[0]}개`],["BPE 조각",`토큰 ${LENS[NM]}개`]].forEach(([n,s2],k)=>{const y=12+k*(ph+6),al=k===0?1:k===1?(si>=2?1:.25):(si>=2?ease(f*2-1)*.9+.1:.15);c.globalAlpha=al;panel(pad,y,w,ph);c.globalAlpha=1;
    txt(n,pad+10,y+18,{s:12,w:800,col:[C.vio,C.plain,C.drop][k],al});txt(s2,pad+w-10,y+18,{a:"right",s:11,w:700,col:C.mute,al});
    const inner=y+26;
    if(k===0){chips(D.words.map(t=>t+" "),pad+10,inner,w-20,{s:NW?9:11,gap:2,col:()=>C.vio,al});
      if(si>=1){const yy=y+ph-16;c.globalAlpha=ease(f*3);badge("figurnes  →  사전에 없음 ✗",pad+w/2,yy,{s:12,col:C.plain});c.globalAlpha=1}}
    if(k===1)chips(SN[0],pad+10,inner,w-20,{s:NW?7:9,gap:1,al,hl:(t,i)=>si>=2&&i>=FI&&i<FI+9});
    if(k===2)chips(SN[NM],pad+10,inner,w-20,{s:NW?8:10,gap:1,al,hl:t=>si>=2&&t==="figurines "})});
  if(si>=2&&!NW)txt("figurines: 한 글자씩이면 9조각, BPE면 1조각",W/2,H-6,{a:"center",s:11,w:700,col:C.sum})},
// 4 사전과 번호
(si,f,T)=>{const NW=W<560,pad=NW?10:22,w=W-pad*2;
  txt(si===0?`처음 사전: 글자 ${D.chars.length}개 (0~${D.chars.length-1}번)`:`사전 ${VOC.length}개 = 글자 ${D.chars.length} + 합친 조각 ${NM}`,pad,22,{s:13,w:800,col:si===0?C.ink:C.drop});
  const n=si===0?D.chars.length:si===1?D.chars.length+Math.ceil(ease(f*1.4)*NM):VOC.length;
  const yb=vocabGrid(pad,34,w,{show:i=>i<n,hl:i=>si===2&&VOC[i]==="haru"});
  if(si===2){const y=Math.min(H-60,yb+22);txt("글의 첫 부분을 번호로",pad,y,{s:12,w:800,col:C.mute});chips(SN[NM].slice(0,9),pad,y+10,w,{s:NW?10:12,ids:1,hl:t=>t==="haru"})}},
// 5 30번의 합치기 (하루가 지치고, 시아·모아가 돕는다)
(si,f,T)=>{const NW=W<560,ends=[3,10,20,21,25,30],st=[0,3,10,20,21,25],up=st[si]+(ends[si]-st[si])*ease(f);
  terrain(T,up,{cx:NW?W*.5:W*.34,cy:NW?H*.42:H*.5,S:NW?W*.03:Math.min(W*.03,H*.05),label:!NW});
  const r=Math.max(1,Math.ceil(up)),[a,b,n]=MG[r-1];
  badge(`${r}번째: '${show(a)}' + '${show(b)}' → '${show(a+b)}' (${n}번)`,NW?W/2:W*.36,22,{s:NW?11:13,col:C.sum});
  if(!NW)lenChart(W*.68,H*.12,W*.3,H*.5,up);else if(si>=4)lenChart(10,H*.7,W-20,H*.28,up);
  const who=si===1?["tired",C.vio,"하루: 숨차요…"]:si===2||si===3?["sia_happy",C.ink,"시아가 셈"]:si===4?["moa_happy",C.plain,"모아가 곡선"]:null;
  if(!NW&&si>=1&&si<=4&&SCN.complete&&SCN.naturalWidth){const z=Math.min(W*.3,H*.34),x=W*.98-z,y=H*.97-z,al=ease(f*3);c.globalAlpha=al;c.drawImage(SCN,x,y,z,z);c.strokeStyle=C.border;c.lineWidth=2;c.strokeRect(x,y,z,z);c.globalAlpha=1;
    if(who)txt(who[2],x-8,y+z-6,{a:"right",s:12,w:800,col:who[1],al})}
  else if(who&&!NW){face(who[0],W*.74,H*.82,54,who[1]);txt(who[2],W*.74+34,H*.82+5,{s:12,w:800,col:who[1]})}},
// 6 배운 뒤: 새 낱말 자르기
(si,f,T)=>{const NW=W<560,pad=NW?12:28,w=W-pad*2,rows=[["figurines ","배운 낱말",0],["haru ","배운 이름",1],["morning ","처음 보는 낱말",2],["figurnes ","철자가 틀린 낱말",3]];
  txt("합치기 목록 30개를 같은 순서로 따라 자르기",pad,24,{s:13,w:800,col:C.mute});
  rows.forEach(([wd,lab,k],j)=>{const y=48+j*((H-60)/4),on=k===0||si>=k,al=on?(k===si?1:.7):.15,ps=D.enc[wd];
    txt(lab,pad,y+14,{s:12,w:800,col:k===si?C.sum:C.mute,al});txt(show(wd),pad,y+34,{s:NW?14:17,mono:1,w:800,col:C.ink,al});
    txt("→",pad+(NW?110:180),y+34,{s:16,w:800,col:C.mute,al});chips(ps,pad+(NW?130:210),y+18,w-(NW?130:210),{s:NW?12:15,al,hl:()=>k===si&&k>0});
    txt(`${ps.length}조각`,pad+w,y+14,{a:"right",s:12,mono:1,w:800,col:C.mute,al})})},
// 7 출처와 한글
(si,f,T)=>{const NW=W<560,pad=NW?12:28,w=W-pad*2;
  if(si<2){const ev=[["1994","필립 게이지","파일 압축법 Byte Pair Encoding",C.plain],["2016","센리히 · 해도 · 버치","번역 모델의 드문 낱말을 조각으로",C.drop]];const y0=H*.45;
    c.strokeStyle=C.border;c.lineWidth=2;c.beginPath();c.moveTo(pad,y0);c.lineTo(pad+w,y0);c.stroke();
    ev.forEach(([yr,who,what,col],k)=>{const x=pad+w*(.22+k*.5),al=k<=si?1:.2;c.globalAlpha=al;c.fillStyle=col;c.beginPath();c.arc(x,y0,8,0,7);c.fill();c.globalAlpha=1;
      txt(yr,x,y0-28,{a:"center",s:NW?20:28,mono:1,w:800,col,al});txt(who,x,y0+32,{a:"center",s:NW?12:14,w:800,al});txt(what,x,y0+52,{a:"center",s:NW?10:12,w:600,col:C.mute,al})});return}
  const ko=D.ko,ch=[...ko.text],bx=Math.min(54,(w)/ch.length-4),y=H*.22;txt(`한글 ${ko.chars}글자`,pad,y-14,{s:13,w:800,col:C.vio});
  let x=pad;const bys=[];ch.forEach((g,i)=>{const n=new TextEncoder().encode(g).length;rr(x,y,bx,bx,6);c.fillStyle=mix(C.panel,C.vio,.25);c.fill();c.strokeStyle=C.vio;c.lineWidth=1;c.stroke();txt(g===" "?"·":g,x+bx/2,y+bx*.68,{a:"center",s:bx*.5,w:700});bys.push([x,n,g]);x+=bx+4});
  if(si>=3){const y2=y+bx+46,al=ease(f*2);txt(`UTF-8 바이트 ${ko.bytes}개`,pad,y2-10,{s:13,w:800,col:C.cyan,al});
    bys.forEach(([x0,n,g])=>{const bw=(bx-2*(n-1))/n;for(let k=0;k<n;k++){c.globalAlpha=al;rr(x0+k*(bw+2),y2,bw,bx*.7,3);c.fillStyle=mix(C.panel,C.cyan,.3);c.fill();c.strokeStyle=C.cyan;c.stroke();c.globalAlpha=1}
      c.strokeStyle=C.dash;c.globalAlpha=al*.6;c.beginPath();c.moveTo(x0+bx/2,y+bx);c.lineTo(x0+bx/2,y2);c.stroke();c.globalAlpha=1});
    txt(`'하루' = ${ko.haru.join(" ")}  (한 글자에 3바이트)`,pad,y2+bx*.7+24,{s:NW?11:13,mono:1,w:700,col:C.cyan,al})}},
// 8 코드: 핵심 줄 — 한 판의 흐름
(si,f,T)=>{const NW=W<560,steps=[["① 한 글자씩","list(text)","6"],["② 짝 세기","Counter(zip(…))","9"],["③ 가장 많은 짝","max(pairs)","10"],["④ 글 전체에서 붙이기","tokens[i:i+2] = …","13–15"],["⑤ 사전 · 번호","vocab.index(t)","18–19"]];
  const on=[[0],[1,2],[3],[4]][si],bw=NW?W-24:Math.min(190,(W-40)/5-8),bh=NW?(H-30)/5-8:120;
  steps.forEach(([a,b,l],k)=>{const x=NW?12:20+k*(bw+8),y=NW?12+k*(bh+8):H*.3,hl=on.includes(k);c.globalAlpha=hl?1:.35;panel(x,y,bw,bh);if(hl){c.strokeStyle=C.sum;c.lineWidth=2;rr(x,y,bw,bh,10);c.stroke()}c.globalAlpha=1;
    txt(a,x+10,y+(NW?18:26),{s:NW?12:14,w:800,col:hl?C.sum:C.ink,al:hl?1:.5});txt(b,x+10,y+(NW?36:56),{s:NW?10:11,mono:1,w:600,col:C.mute,al:hl?1:.5});txt(`${l}번 줄`,x+bw-10,y+(NW?18:bh-12),{a:"right",s:10,mono:1,w:700,col:C.mute,al:hl?1:.5})});
  if(!NW){const y=H*.3+150;txt("②~④를 30번 되풀이",W/2,y,{a:"center",s:13,w:800,col:C.drop});c.strokeStyle=C.drop;c.lineWidth=1.6;c.setLineDash([5,4]);c.beginPath();const x1=20+3*(bw+8)+bw/2,x0=20+1*(bw+8)+bw/2;c.moveTo(x1,H*.3+122);c.lineTo(x1,y-18);c.lineTo(x0,y-18);c.lineTo(x0,H*.3+122);c.stroke();c.setLineDash([])}},
// 9 결과: 조각 → 숫자 → 벡터 (3D)
(si,f,T)=>{const NW=W<560;
  if(si<2){const pad=NW?14:40,w=W-pad*2,mx=LENS[0],y=H*.3;[["한 글자씩",LENS[0],C.plain],["BPE 30번",LENS[NM],C.drop]].forEach(([n,v,col],k)=>{const yy=y+k*70;txt(n,pad,yy-8,{s:13,w:800,col});rr(pad,yy,w*v/mx,30,8);c.fillStyle=col;c.globalAlpha=.85;c.fill();c.globalAlpha=1;txt(`${v} 토큰`,pad+w*v/mx+8,yy+21,{s:16,mono:1,w:800,col})});
    if(si===1)badge(`${D.ratio}배 짧아짐`,W/2,y+170,{s:18,col:C.sum,al:ease(f*2)});return}
  const S3=NW?W*.2:Math.min(W*.16,H*.27),pr=cam3(NW?W*.5:W*.4,H*.52,S3,T,{center:[0,0,0],pit:-.45,yaw:.7+T*.05*(REDUCE?0:1),dist:40});
  axesR(pr,[2,2,2],{o:[-1,-1,-1],ticks:false,origin:false});const o=pr(0,0,0);txt("(0, 0, 0)",o[0]-6,o[1]+14,{a:"right",s:10,mono:1,w:600,col:C.mute});
  const pts=Object.entries(D.emb).map(([t,v])=>[t,v,pr(v[0],v[1],v[2])]).sort((a,b)=>a[2][2]-b[2][2]),KEY=["haru","figurines ","robot"," the ","ing","sorting"];
  pts.forEach(([t,v,p])=>{const k=KEY.slice(0,NW?3:6).includes(t);line3(pr,[v[0],-1,v[2]],v,C.grid,1,{al:.6});c.fillStyle=k?tcol(t):C.dash;c.globalAlpha=k?1:.6;c.beginPath();c.arc(p[0],p[1],k?6:3.5,0,7);c.fill();c.globalAlpha=1;
    if(k&&(si===3||t==="haru")){const L=KEY.indexOf(t)%2;txt(`${show(t)} · ${VOC.indexOf(t)}번`,p[0]+(L?-9:9),p[1]+(L?12:-6),{a:L?"right":"left",s:11,mono:1,w:800,col:tcol(t)})}});
  if(!NW){const h=pts.find(p=>p[0]==="haru")[1];badge(`'haru' → 43번 → (${h.map(v=>v.toFixed(2)).join(", ")})`,W*.78,H*.16,{s:12,col:C.sum});txt("이 글 안에서 함께 나온 횟수로 계산한 3차원 좌표",W*.78,H*.16+32,{a:"center",s:11,w:600,col:C.mute})}},
// 10 정리와 대가
(si,f,T)=>{const NW=W<560,pad=NW?12:28,w=W-pad*2;
  const yb=chips(SN[NM],pad,20,w,{s:NW?10:12,gap:2,ids:!NW,dim:si===1,hl:()=>false});
  const y=Math.min(H-70,yb+26);
  if(si===1){txt("이 글에서만 배운 대가",pad,y,{s:13,w:800,col:C.plain});chips(D.enc["morning "].slice(0,5),pad,y+12,w,{s:NW?14:17,hl:()=>true})}
  else if(si>=3){[["tired",C.vio],["sia_happy",C.ink],["moa_happy",C.plain]].forEach(([k,col],i)=>face(i===0?"happy":k,W/2+(i-1)*70,y+28,54,col));}
  else badge(si===0?"가장 자주 붙는 짝을 하나씩 합친다":"실제 모델: 아주 많은 글 · 합치기 수만 번",W/2,y+20,{s:NW?12:15,col:C.sum})}
];
