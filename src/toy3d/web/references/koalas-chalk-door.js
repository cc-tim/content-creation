import { aim, blink, grip, hop, place, pointWing, walk, wing } from './motion.js';
import { wardrobe } from './wardrobe.js';

export const look = {bg:'#d6bdc3',floor:'#dfc8cd'};

export function buildSet(k,scene) {
  const {pos,group,box,ball,ring,line,koala,guo,head}=k;
  box(scene,3.47,1.67,.15,'#eacbb5',.28,.83,-.53,.035);
  const frame=group(scene);
  const outline='#fdf1e3';
  const segments=[
    [[-.49,.01,-.44],[-.51,.41,-.44],[-.53,.83,-.44],[-.43,1.11,-.44]],
    [[-.43,1.11,-.44],[-.13,1.16,-.44],[.17,1.15,-.44],[.64,1.11,-.44]],
    [[.64,1.11,-.44],[.74,.90,-.44],[.73,.44,-.44],[.70,.012,-.44]],
    [[.70,.012,-.44],[.34,.023,-.44],[.05,.020,-.44],[-.49,.012,-.44]],
  ].map(points=>line(frame,points,.020,outline));
  const portal=box(scene,1.20,1.11,.028,'#73abc8',.11,.565,-.432,.018);
  const mountain=group(scene);
  ball(mountain,1,'#c6e7f9',-.12,.37,-.397,[.47,.31,.035]);
  ball(mountain,1,'#e4f7ff',.22,.28,-.365,[.48,.21,.038]);
  ball(mountain,1,'#eef9ff',.12,.12,-.343,[.53,.09,.028]);
  const gate=pos(group(scene),-.49,0,-.405);
  box(gate,1.18,1.09,.049,'#e2baa4',.59,.554,.022,.025);
  const knob=ring(gate,.042,.014,outline,1.005,.50,.057);
  const kid=koala(scene,-1.0,.01,.34);kid.root.scale.multiplyScalar(1.44);
  const chalk=box(scene,.068,.115,.062,'#fff2df',-.55,.40,-.38,.019);
  const penguin=guo(scene,.26,0,-.12,.78);
  const powder=Array.from({length:12},(_,i)=>{
    const a=i*2.4;return ball(penguin.head,.045,'#edf8ff',Math.cos(a)*.12,.105+(i%3)*.032,Math.sin(a)*.103);
  });
  const snowball=ball(scene,.133,'#f5fbff');
  return {kid,chalk,penguin,snowball,gate,knob,segments,portal,mountain,powder};
}

export function buildMotion(k,{scene},a){
  const {P,V,T,group,pos,box,ball,line,ring,sstep,round,head,turnGuo}=k;
  const {kid,chalk,penguin:guo,snowball,gate,knob,segments,portal,mountain,powder}=a;
  box(kid.body,.156,.13,.092,'#b76c56',0,.079,.063,.025);
  box(kid.body,.017,.103,.022,'#f1bb80',0,.083,.113,.006);
  box(kid.body,.146,.124,.079,'#837ea3',0,.068,-.077,.023);
  for(const x of [-.042,.042])line(kid.body,[[x,.13,-.10],[x,.174,.02],[x,.11,.102]],.010,'#eab999');
  const scarf=ring(guo.head,.119,.028,'#a0606e',0,-.05,.017);scarf.rotation.x=P/2;scarf.scale.set(1.02,.70,1);
  const littleStep=group(scene);
  box(littleStep,1.84,.13,.53,'#91a3a8',.02,.06,-.07,.05);
  box(littleStep,1.61,.095,.40,'#aebbb6',.025,.172,-.15,.034);
  box(scene,.19,.067,.13,'#798d9d',-.88,.040,.54,.015);
  const mitten=group(scene);
  box(mitten,.127,.084,.047,'#af6776',0,0,0,.023);
  ball(mitten,.029,'#af6776',.057,.023,0,[1.15,1,.67]);
  box(mitten,.065,.025,.052,'#dc9c99',-.047,-.028,0,.011);
  box(chalk,.026,.19,.024,'#c99264',0,-.11,0,.008);
  chalk.scale.set(.72,.72,.72);
  const dust=Array.from({length:7},(_,i)=>ball(scene,.010+i%3*.004,'#f9ebd7'));
  const sy=.73;
  const threshold=.226;
  for(const segment of segments){segment.scale.y=sy;segment.position.y=threshold;}
  portal.scale.y=sy;portal.position.y=portal.position.y*sy+threshold;
  mountain.scale.y=sy;mountain.position.y=threshold;
  gate.scale.y=sy;gate.position.y=threshold;

  const action=t=>{
    const pull=sstep(.46,2.38,t);
    const climb=sstep(2.59,4.13,t);
    const scribble=sstep(4.23,8.87,t);
    const knock=round(t,9.67,10.32)+round(t,10.69,11.31);
    const clear=sstep(11.50,12.79,t);
    const open=sstep(12.97,14.17,t);
    const shut=sstep(23.10,25.20,t);
    const stepOut=sstep(15.77,17.52,t);
    const ballRoll=sstep(14.01,16.42,t);
    const give=sstep(18.03,20.05,t),wedge=sstep(22.56,24.94,t);
    const measured=scribble*4;
    const idx=Math.min(3,Math.floor(measured)), u=measured-idx;
    const currentPath=segments[idx].geometry.parameters.path;
    const trace=currentPath.getPointAt(u);trace.y=trace.y*sy+threshold;
    segments.forEach((segment,i)=>{
      const count=segment.geometry.index.count;
      segment.visible=scribble>i*.25;
      segment.geometry.setDrawRange(0, i<idx?count:i===idx?Math.floor(u*count/6)*6:0);
    });
    gate.visible=t>12.92;
    gate.rotation.y=-1.22*open+.97*shut;
    portal.visible=mountain.visible=t>13.07;
    knob.visible=t>12.92;

    if(t<4.23){
      walk(k,kid,t,V(-.94,0,.61),V(-.55,.215,.11),2.45,4.13,2.68,2);
      kid.root.position.y=.123*sstep(2.45,3.12,t)+.090*sstep(3.15,4.13,t)+hop(k,t,2.55,3.25,.047)+hop(k,t,3.24,4.01,.042);
    } else if(t<9.10){
      kid.root.position.set(trace.x-.16,.213,.08);
      kid.root.rotation.y=2.72;
      kid.hips.position.y=.053+.026*round(t,4.80,7.43);
    } else if(t<11.55){
      const stand=sstep(9.10,9.68,t);
      kid.root.position.set(k.lerp(-.65,.28,stand),.213,.11);
      kid.root.rotation.y=2.93;
    } else if(t<13.30){
      walk(k,kid,t,V(.28,.213,.11),V(-.85,0,.65),11.55,13.10,-1.12,3);
    } else {
      const lean=sstep(16.84,19.43,t);
      kid.root.position.set(-.85+.18*lean,0,.65);
      kid.root.rotation.y=.82+ .23*lean;
    }

    const pick=V(-.90,.089,.53);
    const gripOn=t>1.40&&t<9.36;
    if(t>=4.22&&t<8.95){
      const wrist=aim(k,kid,0,V(trace.x-.02,k.T.MathUtils.clamp(trace.y-.11,.355,.60),-.025),.32);
      const axis=trace.clone().sub(wrist);
      chalk.quaternion.setFromUnitVectors(V(0,1,0),axis.clone().normalize());
      chalk.scale.y=k.T.MathUtils.clamp((axis.length())/.20,.40,2.80);
      grip(k,chalk,wrist,0,-.156,0);
    } else if(gripOn){
      const wrist=aim(k,kid,0,pick.clone().lerp(V(kid.root.position.x-.105,.20+kid.root.position.y,.40),pull),.34);
      chalk.rotation.z=-.22;
      grip(k,chalk,wrist,0,-.12,0);
    } else place(chalk,pick);
    chalk.visible=t<9.36;
    if(knock>.002)aim(k,kid,0,V(.39,.539,.012-.15*knock));
    head(kid,.36-.51*round(t,5.06,7.52)+.16*give,.11-.41*give,.08-.15*knock);
    kid.faceAs(blink(t,1.92,10.12,19.75,24.79)?'blink':'neutral');

    snowball.visible=t>=14.01;
    snowball.position.set(.17+.66*ballRoll,.132+threshold*(1-sstep(14.63,15.56,t)),-.265+1.33*ballRoll);
    snowball.rotation.x=10*ballRoll;
    guo.root.visible=t>=15.30;
    guo.root.position.set(.13+.42*stepOut,threshold*(1-sstep(16.57,17.30,t))+hop(k,t,16.45,17.44,.040),-.30+1.09*stepOut);
    guo.root.rotation.y=-.44*stepOut;
    turnGuo(guo,-.46*stepOut+.43*wedge,.12*Math.sin(P*4*stepOut));
    guo.head.rotation.x=.27*round(t,17.43,19.31);
    powder.forEach((p,i)=>{p.scale.setScalar(.65-.57*sstep(17.70+i*.11,19.01+i*.08,t));});
    mitten.visible=t>=16.99;
    const handover=V(-.49,.27,.76).lerp(V(.28,.34,.77),give);
    if(t>17&&t<20.05){
      const wrist=aim(k,kid,1,handover);
      mitten.position.copy(wrist).lerp(handover,sstep(18.05,20.05,t)*.75);
    } else if(t>=20.05){
      pointWing(k,guo,0,V(.26,.34,.76).lerp(V(.56,.18,.39),wedge));
      mitten.position.copy(wing(k,guo,0)).lerp(V(.53,.250,-.03),wedge);
    }
    mitten.rotation.z=.19+.22*wedge;
    dust.forEach((g,i)=>{
      const p=(t*1.2+i*.172)%1;g.visible=t>=4.35&&t<8.80;
      pos(g,trace.x+.05*p*Math.cos(i*2.4),trace.y-.12*p,-.398+.08*p);
      g.scale.setScalar(.8-.7*p);
    });
  };
  return {action,shots:[
    [0,[-1.76,1.09,2.89],[-.75,.48,.31],{track:[.22,.04,-.12]}],
    [4.2,[.85,1.31,3.47],[.06,.58,-.10],{track:[-.25,.12,-.14]}],
    [9,[1.66,1.05,2.91],[.34,.58,-.13],{track:[-.28,.00,-.04]}],
    [12.8,[-.39,.83,3.80],[.07,.53,.18],{track:[.46,-.09,-.18]}],
    [17,[1.14,.94,3.50],[-.13,.57,.34],{track:[-.13,.03,-.14]}],
    [21.8,[.73,1.14,3.47],[.03,.55,.23],{track:[-.27,-.11,-.14]},26],
  ]};
}
