import { blink, grip, pointWing, worldAt } from './motion.js';
import { wardrobe } from './wardrobe.js';

export const look = {bg:'#9bbec3',floor:'#b4cdd1'};

export function buildSet(k,scene) {
  const {group,box,ball,ring,desk,umbrella,bot,guo}=k;
  const surface=desk(scene,4.2,.66,1.78);surface.position.z=-.09;
  const snail=group(scene);
  ball(snail,.084,'#80ac86',.045,.045,0,[2.0,.56,1]);
  ball(snail,.064,'#80ac86',.17,.086,0,[1,1.21,1]);
  ball(snail,.133,'#c98062',-.038,.142,0,[.88,1,.71]);
  for(const [size,z] of [[.077,.089],[.039,.100]])ring(snail,size,.009,'#a76255',-.036,.145,z);
  for(const z of [-.032,.041]){
    box(snail,.022,.095,.021,'#79a981',.192,.143,z,.008).rotation.z=-.27;
    ball(snail,.017,'#354352',.205,.193,z);
  }
  const beanRig=bot(scene,-1.28,.73,.23,1.37);
  const bean=beanRig.g;
  const mini=umbrella(scene,.174);
  const penguin=guo(scene,1.03,.71,-.36,1.17);
  const drops=Array.from({length:65},(_,i)=>{
    const m=ball(scene,.021,'#d1eaff',0,0,0,[.52,4.8,.52]);m.castShadow=false;
    return {m,i,x:Math.sin(i*21.39)*1.96,z:Math.sin(i*5.57)*.9};
  });
  return {snail,beanRig,bean,mini,penguin,drops,surface};
}

export function buildMotion(k,{scene,key,hemi},a){
  const {P,pos,box,ball,cyl,ring,group,sstep,round,turnGuo}=k;
  const {snail,beanRig,bean,mini,penguin:guo,drops}=a;
  const {body,head:beanHead,eyes,arms:limbs}=beanRig;
  wardrobe(k,{root:bean,head:beanHead,body},{hardHat:'#e7aa52',hatFit:[.145,.187,0]});
  const pivot=pos(group(scene),.78,1.65,-.29);
  box(scene,.22,.036,.29,'#93aeb8',.79,.732,-.28,.016);
  cyl(scene,.028,.042,.91,'#7d99a7',.78,1.186,-.29);
  box(pivot,1.49,.055,1.10,'#d6e0dc',-.675,.022,.261,.036);
  box(pivot,1.37,.019,.045,'#a5bbc0',-.675,.052,.751,.01);
  const knob=ball(scene,.049,'#eaba79',.79,1.17,-.21);
  const ripples=Array.from({length:3},()=>ring(scene,.086,.006,'#c0e7ed'));
  bean.position.set(-1.29,.726,.19);guo.root.position.set(1.08,.720,-.08);

  const action=t=>{
    const move=sstep(.32,23.10,t),hurry=sstep(4.74,8.12,t),open=sstep(9.09,11.08,t);
    const notice=sstep(13.11,15.92,t),fold=sstep(17.08,20.16,t),clear=sstep(22,26.43,t);
    snail.position.set(-.65+.96*move,.727,.37);snail.scale.set(1+.061*Math.sin(t*5)*Math.sin(P*move),1,1);
    bean.position.set(-1.29+.53*hurry+.66*move,.73+.056*Math.abs(Math.sin(hurry*7*P))*Math.sin(P*hurry),.15);
    bean.rotation.set(0,.17+.43*open-.42*notice,.11*Math.sin(hurry*8*P)*Math.sin(P*hurry));
    beanHead.rotation.set(.26-.44*fold,.33*notice,.11*open-.13*clear);
    eyes.forEach(e=>{e.scale.y*=blink(t,5.78,11.75,16.04,23.25)?.20:1;});
    limbs[0].rotation.set(-.27*open,0,-.23-.22*hurry);
    limbs[1].rotation.set(-.40*open,0,.34+.74*open);
    const distal=worldAt(k,limbs[1],.013,-.107,.018);
    mini.g.visible=t>8.13;
    mini.g.rotation.set(0,0,.15-.18*open);
    mini.canopy.scale.set(.10+.90*open,.38+.60*open,.10+.90*open);
    grip(k,mini.g,distal,0,-.139,0);
    mini.g.position.x+=.035;
    turnGuo(guo,-.34-.28*notice+.48*fold,.09*notice);
    guo.head.rotation.x=.27*notice-.47*fold;
    knob.position.z=-.21+.10*round(t,16.42,19.1);
    if(t>15.30)pointWing(k,guo,0,worldAt(k,knob));
    pivot.rotation.y=-1.35+1.30*fold;
    pivot.rotation.z=-.72+.72*fold;
    // The canopy turns above the helmet and is supported by the post throughout.
    key.intensity=2.83+.51*clear;hemi.intensity=2.45+.24*clear;
    drops.forEach(({m,i,x,z})=>{
      const h=2.91-((t*1.31+i*.273)%2.18), wet=(i%19)/19>clear;
      const under=fold>.7&&x>-.63&&x<.80&&z>=-.57&&z<.53&&h<1.64;
      const small=open>.70&&Math.abs(x-mini.g.position.x)<.17&&Math.abs(z-mini.g.position.z)<.16&&h<mini.g.position.y;
      m.visible=wet&&!under&&!small;
      pos(m,x+(h-1.51)*.13,h,z);m.rotation.z=.12;
    });
    ripples.forEach((r,i)=>{
      const f=(t*.53+i/3)%1;r.visible=clear<.84&&f>.05;
      r.rotation.x=P/2;pos(r,-.43+i*.41,.731,.53-i*.087);
      r.scale.setScalar(.15+f*.78);
    });
  };
  return {action,shots:[
    [0,[.58,1.12,2.34],[-.57,.88,.30],{track:[-.16,.07,-.17]}],
    [4.3,[-1.71,1.34,2.95],[-.76,1.06,.20],{track:[.36,.01,-.11]}],
    [8.5,[.03,1.63,2.85],[-.36,1.06,.19],{track:[.16,-.08,-.11]}],
    [12.6,[1.90,1.60,3.02],[.72,1.10,-.07],{track:[-.17,.05,-.17]}],
    [17,[1.02,1.80,3.72],[.28,1.09,.04],{track:[-.21,-.11,-.20]}],
    [22,[.68,1.66,3.33],[.40,1.05,.15],{track:[-.10,-.02,-.18]},27],
  ]};
}
