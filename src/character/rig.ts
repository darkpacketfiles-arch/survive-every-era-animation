/* eslint-disable */
// @ts-nocheck
/**
 * Survive Every Era: explorer boy, 2D rig (drawing core).
 * DO NOT redesign here. This file is the single source of truth for how the
 * character looks, so he stays identical in every video.
 * Coordinates: character box is 240 x 440 units, feet on y ~ 412.
 */
export const C={skin:'#f3c29c',skinD:'#dc9f78',hair:'#1d1b22',hairL:'#3a3742',jak:'#a97b46',jakD:'#7c5631',jakL:'#c69c63',tee:'#efe3c6',jean:'#41597a',jeanD:'#2f4360',boot:'#6c4329',bootD:'#3b2517',bag:'#7b4b2c',bagD:'#5a341d',bagL:'#94603a',iris:'#5b3a22',lip:'#b5584a',brass:'#c9a24a'};
let uid=0;
const R=(a)=>a*Math.PI/180;
const rnd=[0,1,.6,.9,.3,1,.7,.2,.95,.5,.8,.4,1,.6,.85,.3,.9,.55];
function hairPath(cx,cy,t,back){
  const pts=[];const a0=back?215:(t>0.8?235:200+t*25),a1=back?-35:-18+t*6,n=14;
  for(let i=0;i<=n;i++){const a=R(a0+(a1-a0)*i/n);const r=(i%2?56+rnd[i]*6:48);pts.push([cx+Math.cos(a)*r,cy-Math.sin(a)*r*1.02-4,a,r])}
  const f=v=>v.toFixed(1);
  let d=`M${f(pts[0][0])} ${f(pts[0][1])}`;
  for(let i=1;i<=n;i++){const [x,y,a,r]=pts[i],[px,py,pa,pr]=pts[i-1];const tip=i%2===1;
    const ca=tip?pa+(a-pa)*0.25:pa+(a-pa)*0.75,cr=tip?r*0.97:pr*0.93;
    d+=` Q${f(cx+Math.cos(ca)*cr)} ${f(cy-Math.sin(ca)*cr*1.02-4)} ${f(x)} ${f(y)}`}
  if(back){d+=` L${cx+40} ${cy+28} L${cx+28} ${cy+42} L${cx+16} ${cy+34} L${cx+4} ${cy+46} L${cx-10} ${cy+35} L${cx-22} ${cy+44} L${cx-32} ${cy+30} L${cx-46} ${cy+20}`}
  else if(t>0.8){d+=` L${cx+36} ${cy-18} L${cx+26} ${cy-6} L${cx+18} ${cy-22} L${cx+6} ${cy-12} L${cx-2} ${cy-20} L${cx-6} ${cy+4} L${cx-16} ${cy+22} L${cx-30} ${cy+30} L${cx-42} ${cy+18}`}
  else{const s=t*10;d+=` L${cx+42+s} ${cy-4} L${cx+30+s} ${cy-24} L${cx+22+s} ${cy-10} L${cx+12+s} ${cy-28} L${cx+2+s} ${cy-12} L${cx-8+s} ${cy-30} L${cx-16+s} ${cy-14} L${cx-28+s} ${cy-26} L${cx-36+s} ${cy-6} L${cx-46+s*0.4} ${cy+6}`}
  return d+'Z';
}
export const EX={
 happy:{brow:[0,0],mouth:'smile',eye:1,look:[0,0]},
 excited:{brow:[-6,-6],mouth:'grin',eye:1.08,look:[0,0]},
 surprised:{brow:[-10,-10],mouth:'o',eye:1.2,look:[0,0],small:1},
 scared:{brow:[-8,6],mouth:'scream',eye:1.15,look:[0,1],small:1,sweat:1},
 worried:{brow:[-3,7],mouth:'wavy',eye:1,look:[-1,1]},
 determined:{brow:[4,-6],mouth:'flat',eye:.85,look:[0,0]},
 thinking:{brow:[-7,2],mouth:'side',eye:1,look:[2,-3]}
};
export const EXN={happy:'Khush',excited:'Excited',surprised:'Hairan',scared:'Dara hua',worried:'Pareshan',determined:'Pakka irada',thinking:'Soch'};
function eye(id,x,y,sx,open,e){
  const ry=10*e.eye*Math.max(open,0.02),rx=8.5*sx*(e.eye>1?1.08:1);
  if(open<0.15)return `<path d="M${x-rx} ${y+1} Q${x} ${y+5} ${x+rx} ${y+1}" stroke="${C.hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const lx=x+e.look[0]*sx+ (sx<1?2:0),ly=y+e.look[1],ir=e.small?4.2:6;
  return `<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath>
  <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${C.hair}" stroke-width="1.6"/>
  <g clip-path="url(#${id})"><ellipse cx="${lx}" cy="${ly+1}" rx="${ir*sx}" ry="${ir}" fill="${C.iris}"/><circle cx="${lx}" cy="${ly+1}" r="${ir*0.5}" fill="#120c08"/><circle cx="${lx+2}" cy="${ly-2}" r="1.8" fill="#fff"/></g>
  <path d="M${x-rx-1} ${y-ry*0.55} Q${x} ${y-ry-3} ${x+rx+1} ${y-ry*0.55}" stroke="${C.hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
}
function mouth(x,y,k,m,sx){
  const w=sx;
  if(m>0.05)return `<path d="M${x-8*w} ${y} Q${x} ${y-2} ${x+8*w} ${y} Q${x} ${y+4+m*12} ${x-8*w} ${y}Z" fill="#6e2a22"/><path d="M${x-4*w} ${y+2+m*7} Q${x} ${y+m*5} ${x+4*w} ${y+2+m*7}" fill="#e36f68"/>`;
  const s=`stroke="${C.hair}" stroke-width="2.4" fill="none" stroke-linecap="round"`;
  switch(k){
   case 'grin':return `<path d="M${x-12*w} ${y-2} Q${x} ${y-1} ${x+12*w} ${y-2} Q${x} ${y+16} ${x-12*w} ${y-2}Z" fill="#6e2a22"/><path d="M${x-10*w} ${y-1} Q${x} ${y} ${x+10*w} ${y-1} L${x+8*w} ${y+3} Q${x} ${y+4} ${x-8*w} ${y+3}Z" fill="#fff"/><path d="M${x-5*w} ${y+10} Q${x} ${y+7} ${x+5*w} ${y+10}" fill="#e36f68"/>`;
   case 'o':return `<ellipse cx="${x}" cy="${y+3}" rx="${5*w}" ry="7" fill="#6e2a22"/>`;
   case 'scream':return `<path d="M${x-9*w} ${y+2} Q${x} ${y-5} ${x+9*w} ${y+2} Q${x+7*w} ${y+16} ${x} ${y+15} Q${x-7*w} ${y+16} ${x-9*w} ${y+2}Z" fill="#6e2a22"/><path d="M${x-7*w} ${y+1} Q${x} ${y-3} ${x+7*w} ${y+1}" stroke="#fff" stroke-width="2.5" fill="none"/>`;
   case 'wavy':return `<path d="M${x-9*w} ${y+3} q${3*w} -4 ${6*w} 0 t${6*w} 0 t${6*w} 0" ${s}/>`;
   case 'flat':return `<path d="M${x-9*w} ${y+2} Q${x} ${y} ${x+9*w} ${y+1}" ${s}/>`;
   case 'side':return `<path d="M${x-3*w} ${y+3} Q${x+5*w} ${y+3} ${x+10*w} ${y-1}" ${s}/>`;
   default:return `<path d="M${x-11*w} ${y-1} Q${x} ${y+10} ${x+11*w} ${y-2}" ${s}/><path d="M${x+10*w} ${y-4} q2 2 1 4" ${s} stroke-width="1.8"/>`;
  }
}
export function head(p){
  const t=p.back?0:p.turn,cx=120+t*6,cy=96,e=EX[p.expr]||EX.happy,id=(p.idPrefix||'c')+'_'+(++uid);
  let o=`<g class="head" transform="rotate(${p.tilt||0} 120 150)">`;
  const ear=(x,flip)=>`<g><ellipse cx="${x}" cy="${cy+4}" rx="8" ry="12" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1.5"/><path d="M${x+(flip?-2:2)} ${cy-2} q${flip?-3:3} 6 0 12" stroke="${C.skinD}" stroke-width="2" fill="none"/></g>`;
  if(p.back){o+=ear(cx-45,1)+ear(cx+45)+`<ellipse cx="${cx}" cy="${cy}" rx="45" ry="50" fill="${C.skinD}"/><path d="${hairPath(cx,cy,0,1)}" fill="${C.hair}"/></g>`;return o}
  o+=`<rect x="${cx-11-t*6}" y="135" width="22" height="26" fill="${C.skinD}"/>`;
  if(t<0.95)o+=ear(cx-45+t*34,1);
  if(t<0.3)o+=ear(cx+45);
  // face
  if(t>0.8){o+=`<path d="M${cx-44} ${cy-6} Q${cx-46} ${cy+40} ${cx-6} ${cy+50} Q${cx+26} ${cy+54} ${cx+36} ${cy+38} L${cx+38} ${cy+30} Q${cx+44} ${cy+24} ${cx+42} ${cy+20} L${cx+46} ${cy+14} Q${cx+54} ${cy+10} ${cx+46} ${cy+2} Q${cx+48} ${cy-40} ${cx} ${cy-48} Q${cx-44} ${cy-46} ${cx-44} ${cy-6}Z" fill="${C.skin}"/>`}
  else o+=`<path d="M${cx-45} ${cy-6} Q${cx-46} ${cy+36} ${cx-6+t*10} ${cy+50} Q${cx+t*14} ${cy+53} ${cx+8+t*16} ${cy+49} Q${cx+46+t*4} ${cy+34} ${cx+45+t*2} ${cy-6} Q${cx+44} ${cy-48} ${cx} ${cy-49} Q${cx-44} ${cy-48} ${cx-45} ${cy-6}Z" fill="${C.skin}"/>`;
  o+=`<ellipse cx="${cx-24+t*22}" cy="${cy+22}" rx="${8-t*2}" ry="5" fill="#f19c8a" opacity=".45"/>`;
  if(t<0.6)o+=`<ellipse cx="${cx+24+t*14}" cy="${cy+22}" rx="${8-t*5}" ry="5" fill="#f19c8a" opacity=".45"/>`;
  const eyY=cy+4,eL=cx-18+t*30,eR=cx+18+t*14,open=p.blink,b=e.brow;
  const brow=(x,dy,dyi,sx,flip)=>{const w=11*sx,i=flip?-1:1;return `<path d="M${x-w*i} ${eyY-15+dy} Q${x} ${eyY-21+Math.min(dy,dyi)} ${x+w*i} ${eyY-16+dyi}" stroke="${C.hair}" stroke-width="5.5" stroke-linecap="round" fill="none"/>`};
  if(t<0.85){o+=eye(id+'a',eL,eyY,1-t*0.55,open,e)+brow(eL,b[0],b[1],1-t*0.5,0)}
  o+=eye(id+'b',eR+(t>0.85?8:0),eyY,t>0.85?.62:1-t*0.1,open,e)+brow(eR+(t>0.85?8:0),b[1],b[0],t>0.85?.7:1,1);
  if(t<=0.8)o+=`<path d="M${cx+t*26-2} ${cy+14} q${4+t*4} 4 ${0+t*2} 7" stroke="${C.skinD}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  o+=mouth(cx+t*24+(t>0.8?8:0),cy+29,e.mouth,p.mouth||0,1-t*0.45);
  if(e.sweat)o+=`<path d="M${cx+40} ${cy-24} q6 10 0 14 q-6 -4 0 -14Z" fill="#8fd0f0" stroke="#3f8fbf" stroke-width="1.2"/>`;
  o+=`<path d="${hairPath(cx,cy,t,0)}" fill="${C.hair}"/><path d="M${cx-22} ${cy-40} q10 -6 22 -4" stroke="${C.hairL}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  return o;
}
function arm(x,y,a,f,flip,front,noPatch){
  const sl=front?C.jak:C.jakD;
  return `<g class="arm" transform="translate(${x} ${y}) rotate(${a})"><path d="M-12 -6 Q0 -14 12 -6 L10 46 L-10 46Z" fill="${sl}"/>
  <g transform="translate(0 48) rotate(${f})"><rect x="-7" y="0" width="14" height="52" rx="7" fill="${C.skin}"/><ellipse cx="0" cy="56" rx="9" ry="10" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1.2"/><path d="M${flip?4:-4} 50 l${flip?6:-6} 4" stroke="${C.skinD}" stroke-width="2" stroke-linecap="round"/></g>
  <rect x="-12" y="38" width="24" height="12" rx="5" fill="${C.jakL}"/>${!flip&&front&&!noPatch?`<path d="M-9 4 l9 -3 l9 3 l-2 13 l-7 4 l-7 -4Z" fill="#2f6fb0" stroke="#e8d9b0" stroke-width="1.5"/><path d="M-6 10 l6 -4 l6 4 l-2 6 h-8Z" fill="#d6463a"/><path d="M-4 14 h8 l-1 3 h-6z" fill="#f0c442"/>`:''}</g>`;
}
function leg(x,y,a,side){
  const toe=side?`<path d="M-14 96 L12 96 Q30 98 32 112 L32 120 L-14 120Z" fill="${C.boot}"/><rect x="-15" y="117" width="49" height="7" rx="3" fill="${C.bootD}"/>`
   :`<path d="M-15 94 L15 94 L17 112 Q20 122 10 122 L-10 122 Q-20 122 -17 112Z" fill="${C.boot}"/><rect x="-18" y="119" width="36" height="7" rx="3" fill="${C.bootD}"/>`;
  return `<g class="leg" transform="translate(${x} ${y}) rotate(${a})"><path d="M-14 0 L14 0 L13 100 L-13 100Z" fill="${C.jean}"/><path d="M4 6 L5 96" stroke="${C.jeanD}" stroke-width="2"/>${toe}<path d="M-12 100 h26" stroke="${C.bootD}" stroke-width="2"/><path d="M-6 104 l12 0 M-6 109 l12 0" stroke="${C.bootD}" stroke-width="1.6"/></g>`;
}
export function draw(p){
  const t=p.turn,side=!p.back&&t>0.8,bob=p.bob||0,cx=120;
  let o=`<ellipse cx="120" cy="412" rx="${70-bob*0.8}" ry="9" fill="#000" opacity=".14"/><g transform="translate(${p.x||0} ${-bob})">`;
  const W=side?30:44-t*10,hipY=270;
  // backpack behind
  if(!p.back){ if(side)o+=`<g class="backpack"><rect x="${cx-74}" y="162" width="52" height="94" rx="14" fill="${C.bag}"/><rect x="${cx-82}" y="200" width="22" height="40" rx="7" fill="${C.bagL}"/><path d="M${cx-74} 176 Q${cx-50} 158 ${cx-26} 176 L${cx-26} 205 L${cx-74} 205Z" fill="${C.bagD}"/><rect x="${cx-55}" y="196" width="8" height="18" rx="2" fill="${C.brass}"/></g>`;
   else o+=`<g class="backpack"><rect x="${cx-W-16+t*-10}" y="168" width="${30+t*16}" height="80" rx="12" fill="${C.bag}"/><rect x="${cx+W-14}" y="168" width="${30-t*22}" height="80" rx="12" fill="${C.bagD}"/></g>`}
  // back arm (side)
  const aL=p.armL??8,aR=p.armR??-8,fL=p.foreL??-6,fR=p.foreR??6;
  if(side)o+=arm(cx+2,170,aL,fL,1,0);
  // legs
  if(side)o+=leg(cx-4,hipY,p.legL||0,1)+leg(cx+4,hipY,p.legR||0,1);
  else o+=leg(cx-16+t*4,hipY,p.legL??2,0)+leg(cx+16-t*2,hipY,p.legR??-2,0);
  // torso
  o+=`<g class="torso"><path d="M${cx-W} 162 Q${cx} 150 ${cx+W} 162 L${cx+W-2} 276 Q${cx} 282 ${cx-W+2} 276Z" fill="${C.jak}"/>`;
  if(p.back)o+=`<path d="M${cx-30} 160 L${cx-26} 120 M${cx+30} 160 L${cx+26} 120" /><rect x="${cx-34}" y="166" width="68" height="94" rx="14" fill="${C.bag}"/><path d="M${cx-34} 184 Q${cx} 158 ${cx+34} 184 L${cx+34} 214 L${cx-34} 214Z" fill="${C.bagD}"/><rect x="${cx-20}" y="206" width="8" height="20" rx="2" fill="${C.brass}"/><rect x="${cx+12}" y="206" width="8" height="20" rx="2" fill="${C.brass}"/><rect x="${cx-26}" y="232" width="52" height="24" rx="6" fill="${C.bagL}"/><path d="M${cx-34} 170 L${cx-40} 160 M${cx+34} 170 L${cx+40} 160" stroke="${C.bagD}" stroke-width="8"/>`;
  else if(side)o+=`<path d="M${cx+W-4} 166 L${cx+W-2} 270" stroke="${C.jakD}" stroke-width="3"/><rect x="${cx-4}" y="228" width="${W}" height="24" rx="4" fill="${C.jakD}"/><path d="M${cx-W+6} 164 L${cx-W+14} 250" stroke="${C.bagD}" stroke-width="8" stroke-linecap="round"/>`;
  else{const m=cx+t*12,tw=16-t*4;
   o+=`<path d="M${m-tw} 160 L${m+tw} 160 L${m+tw-2} 274 L${m-tw+2} 274Z" fill="${C.tee}"/>
   <path d="M${m-tw} 158 L${m-tw-12} 176 L${m-tw-2} 200 L${m-tw+1} 276" stroke="${C.jakD}" stroke-width="4" fill="none" stroke-linejoin="round"/>
   <path d="M${m+tw} 158 L${m+tw+12} 176 L${m+tw+2} 200 L${m+tw-1} 276" stroke="${C.jakD}" stroke-width="4" fill="none" stroke-linejoin="round"/>
   <rect x="${cx-W+6}" y="226" width="${24-t*6}" height="24" rx="4" fill="${C.jakD}"/><rect x="${cx+W-30+t*4}" y="226" width="${24-t*10}" height="24" rx="4" fill="${C.jakD}"/>
   <rect x="${cx+W-28+t*4}" y="180" width="${18-t*6}" height="18" rx="3" fill="${C.jakD}"/>
   <path d="M${cx-W+2} 164 L${cx-W+10} 262" stroke="${C.bag}" stroke-width="7" stroke-linecap="round"/><path d="M${cx+W-2} 164 L${cx+W-10} 262" stroke="${C.bag}" stroke-width="7" stroke-linecap="round"/>
   <path d="M${m-9} 160 Q${m} 192 ${m} 196 Q${m} 192 ${m+9} 160" stroke="#3a2a1a" stroke-width="1.6" fill="none"/>
   <circle cx="${m}" cy="203" r="8" fill="${C.brass}" stroke="#7a5a1e" stroke-width="2"/><path d="M${m} 197 l2 6 l-2 6 l-2 -6Z" fill="#7a1f1a"/>`}
  o+=`<rect x="${cx-W+2}" y="266" width="${W*2-4}" height="10" rx="3" fill="${C.jakD}"/></g>`;
  if(!side){o+=arm(cx-W+2,172,aL,fL,1,1)}
  o+=head(p);
  if(!side)o+=arm(cx+W-2,172,aR,fR,0,1,p.back);
  else o+=arm(cx-2,170,aR,fR,0,1);
  return o+'</g>';
}
