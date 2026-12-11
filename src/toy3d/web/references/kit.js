import { THREE as T, materials, rbox, sph, mk, tube, lathe, sstep, lerp } from '../engine/core.js';
import { buildTim } from '../engine/tim.js';
import { buildGuoGuo } from '../engine/guoguo.js';
import { timFaces } from '../engine/faces.js';
import { referenceFaces } from './faces.js';
import { buildKoala, koalaFaces } from './koala.js';
import { buildBeanBot } from './bean-bot.js';

const P = Math.PI;
const V = (x,y,z) => new T.Vector3(x,y,z);
const pos = (node,x,y,z) => { node.position.set(x,y,z); return node; };
const group = (parent) => { const node = new T.Group(); parent.add(node); return node; };
const round = (t,a,b) => Math.sin(P * sstep(a,b,t));
const swing = (t,a,rate,decay) => t < a ? 0 : Math.sin((t-a)*rate)*Math.exp(-(t-a)*decay);
const s = (color,options={}) => new T.MeshStandardMaterial({color,roughness:.66,...options});
const wood = '#b77b59', white = '#fff7ee', ink = '#344256', coral = '#ed755f';

function box(p,w,h,d,c,x=0,y=0,z=0,r=0.06) { return rbox(w,h,d,r,s(c),p,[x,y,z]); }
function ball(p,r,c,x=0,y=0,z=0,scale=null) { return sph(r,typeof c==='string'?s(c):c,p,[x,y,z],scale); }
function cyl(p,r1,r2,h,c,x=0,y=0,z=0,n=40) { return mk(new T.CylinderGeometry(r1,r2,h,n),typeof c==='string'?s(c):c,p,[x,y,z]); }
function ring(p,r,w,c,x=0,y=0,z=0) { return mk(new T.TorusGeometry(r,w,10,48),s(c),p,[x,y,z]); }
function line(p,points,r,c) { return tube(points,r,s(c),p); }
function plate(p,c=white,r=.30) {
  const g = group(p);
  lathe([[0,0],[r*.52,0],[r*.58,.015],[r*.86,.032],[r,.067],[r,.081],[r*.93,.083],[r*.76,.052],[r*.5,.034],[0,.033]],s(c),g,null,48);
  const seam=ring(g,r*.86,.006,'#d9a78f',0,.059,0); seam.rotation.x=P/2;
  return g;
}
function mug(p,c='#e88e69') {
  const g=group(p);
  lathe([[0,0],[.19,0],[.205,.04],[.216,.29],[.213,.32],[.193,.32],[.184,.30],[.173,.043],[0,.042]],s(c),g,null,48);
  const handle=ring(g,.103,.031,c,.214,.171,0);handle.scale.set(.88,1,1);
  return g;
}
function desk(p,w=2.1,h=.83,d=.92) {
  const g=group(p);
  box(g,w,.105,d,wood,0,h,0);
  for(const x of [-1,1])for(const z of [-1,1]) box(g,.102,h,.102,wood,x*(w/2-.125),h/2,z*(d/2-.115),.02);
  return g;
}
function sofa(p,c='#62a193') {
  const g=group(p);
  box(g,2.12,.28,.89,c,0,.255,0,.12);
  box(g,2.05,.57,.25,c,0,.625,-.38,.11);
  for(const x of [-1,1]){
    box(g,.94,.19,.66,c,x*.478,.437,.006,.092);
    box(g,.23,.36,.9,c,x*.985,.51,.016,.10);
    for(const z of [-1,1]) cyl(g,.047,.038,.15,wood,x*.86,.105,z*.31);
  }
  return g;
}
function chair(p,c='#e99c62'){
  const g=group(p);
  box(g,.79,.14,.70,c,0,.615,0,.064);
  box(g,.76,.45,.14,c,0,.924,-.32,.065).rotation.x=-.12;
  cyl(g,.035,.036,.52,ink,0,.321,0);
  for(let i=0;i<5;i++){
    const spoke=group(g);spoke.rotation.y=i*2*P/5;
    box(spoke,.38,.045,.056,ink,.15,.084,0,.022);
    cyl(spoke,.057,.057,.045,ink,.337,.057,0,24).rotation.x=P/2;
  }
  return g;
}
function umbrella(p,r=.3,c='#f6b652'){
  const g=group(p), canopy=group(g);
  for(let i=0;i<8;i++){
    const a=i*P/4;
    const geo=new T.SphereGeometry(r,6,12,a,P/4,0,P/2);
    const m=mk(geo,s(i%2?c:'#ffe5a2',{side:T.DoubleSide}),canopy);
    m.scale.y=.42;
  }
  cyl(g,.012,.012,r*.86,wood,0,-r*.42,0,16);
  ball(g,.023,coral,0,r*.42,0);
  return {g,canopy};
}

export function createKit(bank) {
  const M = materials(bank.style, bank.office.palette);
  const tf = {...timFaces(bank.tim.palette, bank.tim.params.face), ...referenceFaces(bank.tim.palette, bank.tim.params.face)};
  const kf = koalaFaces('koala3b',bank.koala.palette,bank.koala.params.head_r);
  function face(actor,maps,name) {
    const next=maps[name];
    if (!next) throw new Error(`Unknown reference face: ${name}`);
    actor.face.material.map=next;
  }
  function tim(p,x=0,y=0,z=0) {
    const a=buildTim(bank.tim,M,tf);p.add(a.root);pos(a.root,x,y,z);a.hips.position.y=.30;
    a.faceAs=(name)=>face(a,tf,'tim_'+name);
    return a;
  }
  function koala(p,x=0,y=0,z=0){
    const a=buildKoala(bank.koala,M,kf,'koala3b');p.add(a.root);pos(a.root,x,y,z);a.faceAs=(name)=>face(a,kf,'koala3b_'+name);return a;
  }
  function guo(p,x=0,y=0,z=0,scale=.90,seated=false){
    const a=buildGuoGuo(bank.guo,bank.trace,seated);p.add(a.root);pos(a.root,x,y,z);a.root.scale.setScalar(scale);return a;
  }
  function head(a,x=0,y=0,z=0){a.neck.rotation.set(x,y,z);}
  function arms(a,lx=0,rx=0,lz=0,rz=0,le=0,re=0){
    a.arms[0].j1.rotation.set(lx,0,lz);a.arms[1].j1.rotation.set(rx,0,rz);
    a.arms[0].j2.rotation.x=le;a.arms[1].j2.rotation.x=re;
  }
  function turnGuo(a,y,z=0){
    a.head.rotation.y=a.twist.value=y;a.body.rotation.z=z;
  }

  function bot(parent,x=0,y=0,z=0,scale=1) {
    const g=pos(group(parent),x,y,z);
    g.scale.setScalar(scale);
    const rig=buildBeanBot(M);
    g.add(rig.root);
    return { ...rig, g };
  }
  return {
    T,P,V,pos,group,sstep,lerp,round,swing,s,
    box,ball,cyl,ring,line,plate,mug,desk,sofa,chair,umbrella,
    tim,koala,guo,head,arms,turnGuo,bot,
  };
}
