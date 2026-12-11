import { aim, blink, pointWing, worldAt } from './motion.js';
import { wardrobe } from './wardrobe.js';

export const look = {bg:'#699bae',floor:'#87b7c4'};

export function buildSet(k,scene) {
  const {P,group,pos,box,ball,ring,line,tim,guo}=k;
  const car=group(scene);
  const wall='#c0d8da',metal='#6e889c';
  box(car,5.7,.42,.12,wall,0,.21,-.77);
  box(car,5.7,.40,.12,wall,0,2.82,-.77);
  box(car,.22,2.78,.12,wall,-2.55,1.42,-.77);
  box(car,.24,2.78,.12,wall,2.59,1.42,-.77);
  box(car,.14,2.63,.12,wall,-.82,1.42,-.77);
  box(car,.14,2.63,.12,wall,1.36,1.42,-.77);
  box(car,1.57,.78,.12,wall,-1.66,.78,-.77);
  box(car,1.15,.78,.12,wall,1.98,.78,-.77);
  const panelL=box(car,1.01,2.32,.066,'#a8c8d0',-.30,1.34,-.73);
  const panelR=box(car,1.01,2.32,.066,'#a8c8d0',.73,1.34,-.73);
  for(const part of [panelL,panelR]){
    box(part,.56,.75,.047,'#466e86',0,.42,.047,.05);
    box(part,.077,.36,.055,metal,part===panelL?.27:-.27,-.12,.046,.02);
  }
  box(car,1.22,.16,.52,'#76a9cb',-1.66,.44,-.41);
  box(car,1.20,.35,.12,'#76a9cb',-1.66,.61,-.64);
  line(car,[[-2.4,2.40,.12],[0,2.40,.12],[2.44,2.40,.12]],.042,metal);
  const straps=[];
  for(const x of [-1.36,-.63,.11,.85,1.58]){
    const g=pos(group(car),x,2.40,.12);
    const drop=x<0?.68:.47;
    box(g,.035,drop,.037,metal,0,-drop*.5,0,.012);
    ring(g,.105,.028,'#f5dcad',0,-drop-.11,0);
    straps.push(g);
  }
  const rider=tim(car,-.94,0,.03);rider.root.scale.setScalar(1.28);
  const penguin=guo(car,-1.9,.52,-.37,.91,true);
  const jelly=group(car);
  ball(jelly,.35,'#f6a4bb',0,0,0,[1,.65,.84]);
  const frill=ring(jelly,.27,.044,'#e78eaf',0,-.09,0);frill.rotation.x=P/2;
  for(const x of [-.093,.093])ball(jelly,.029,'#5d4071',x,-.01,.29,[1,1.34,.52]);
  const armsJ=[];
  for(let i=0;i<6;i++){
    const g=pos(group(jelly),(i-2.5)*.092,-.14,(i%2)*.14);
    line(g,[[0,0,0],[.07,-.15,.02],[-.025,-.28,.03],[.045,-.49,0]],.023,i%2?'#efafce':'#c68ac5');
    armsJ.push(g);
  }
  const grasp=group(jelly);
  line(grasp,[[-.17,-.09,0],[-.27,.09,.02],[-.36,.27,.01],[-.40,.36,-.01]],.022,'#eda7c3');
  const bubbles=Array.from({length:29},(_,i)=>ball(scene,.025+(i%4)*.018,'#a6def0',0,0,-1.3));
  return {car,rider,penguin,jelly,panelL,panelR,straps,grasp,bubbles,armsJ};
}

export function buildMotion(k,{scene,key,hemi},a){
  const {T,P,V,pos,cyl,ball,box,group,head,turnGuo,sstep,round,swing}=k;
  const {car,rider,penguin:guo,jelly,panelL,panelR,straps,grasp,bubbles,armsJ}=a;
  wardrobe(k,rider,{replace:{'#36435e':'#b96f4d','#2c374d':'#884b42','#8f8576':'#647386'},scarf:'#2f6e79',trim:'#f3ce9b',bag:'#8b5751',strap:'#683f41'});
  const token=cyl(jelly,.095,.095,.032,'#d8a355');token.rotation.x=P/2;
  const fish=Array.from({length:4},(_,i)=>{
    const swimmer=group(car);
    ball(swimmer,.118,'#426f89',0,0,0,[1.95,.68,.48]);
    box(swimmer,.128,.11,.055,'#497489',-.217,0,0,.028).rotation.z=P/4;
    return swimmer;
  });
  const bell=box(car,.137,.153,.079,'#d37465',-1.62,.87,-.52,.034);
  const button=ball(car,.041,'#ffcc8f',-1.62,.881,-.467,[1,1,.56]);
  const marks=group(car);
  for(const x of [-.095,.095])k.line(marks,[[x,.035,0],[x*1.20,.11,0],[x*1.2,.145,0]],.009,'#ffe1a6');
  pos(marks,-1.62,.885,-.447);
  const seaA=new T.Color('#83aebd'),seaB=new T.Color('#53869d');
  let gripGap=0;

  const action=t=>{
    const grab=sstep(.74,2.47,t);
    const turn=sstep(5.22,7.40,t);
    const open=sstep(8.46,9.28,t)*(1-sstep(15.14,16.35,t));
    const board=sstep(9.02,12.25,t);
    const coins=sstep(12.46,13.36,t)*(1-sstep(15.40,16.65,t));
    const brace=swing(t,17.03,6.8,1.08)*.83+swing(t,19.31,8,1.27)*.42;
    const bellPress=round(t,22.48,24.44);
    scene.background.copy(seaA).lerp(seaB,turn);scene.fog.color.copy(scene.background);
    key.intensity=3.05-.38*turn;hemi.intensity=2.5-.23*turn;
    panelL.position.x=-.30-.91*open;panelR.position.x=.73+.91*open;
    rider.root.position.set(-.91+.069*brace,0,.027);
    rider.root.rotation.set(0,.12,.086*brace);
    head(rider,.10-.15*board,.08+.68*board-.52*bellPress,.07-.16*brace);
    rider.faceAs(t<7.05?(blink(t,1.23,4.39)?'blink':'deadA_flat'):t<12.1?'shock':blink(t,14.98,19.42)?'blink':'pleased');

    const strap=straps[1], loop=strap.children[1], cable=strap.children[0];
    strap.position.x=-.49;
    strap.rotation.z=.12*brace;
    const reach=V(-.465+.10*brace,.83+.31*grab,.142);
    const actual=aim(k,rider,1,reach,.78);
    const local=strap.worldToLocal(actual.clone());
    loop.position.set(.07*local.x,k.lerp(-.79,local.y+.085,grab),k.lerp(0,local.z,grab));
    cable.position.y=(loop.position.y+.105)*.5;
    cable.scale.y=Math.abs(loop.position.y+.105)/.68;
    gripGap=actual.distanceTo(worldAt(k,loop,0,-.085,0));
    straps.forEach((g,i)=>{if(i!==1)g.rotation.z=.185*brace+.014*Math.sin(t*1.6+i*.30);});

    jelly.visible=t>=8.95;
    jelly.position.set(.35+.68*board+.075*brace,1.40+.23*board+.044*Math.sin(t*3.3),-.92+1.27*board);
    jelly.rotation.z=.18*brace;
    jelly.scale.setScalar(.91+.036*Math.sin(t*3.3));
    armsJ.forEach((g,i)=>{g.rotation.z=.25*Math.sin(t*4+i*.73)+.19*brace;});
    grasp.visible=t>=11.20;grasp.scale.setScalar(sstep(11.20,13.23,t));
    const show=coins*.18;
    token.visible=coins>.01;
    token.position.set(.15-.27*coins,-.26+show,.255);
    token.scale.setScalar(.78+.22*coins);
    token.rotation.y=2.5*Math.sin(t*2.1)*coins;
    bubbles.forEach((item,i)=>{
      pos(item,-3.02+(i%13)*.49+.17*Math.sin(t*.72+i),((t*.35+i*.71)%2.98),-1.22-i%4*.20);
    });
    fish.forEach((g,i)=>{
      const swim=sstep(4.57+i*.39,7.52+i*.36,t);
      g.visible=swim>.005&&swim<.998;
      pos(g,-2.42+5.19*swim,1.27+i*.23+.09*Math.sin(t*2.2+i),-1.03);
      g.rotation.z=.13*Math.cos(t*4+i);
    });
    turnGuo(guo,.24+.20*board-.68*bellPress,.16*brace);
    guo.root.rotation.y=.32*bellPress;
    guo.root.position.y+=.022*bellPress;
    guo.head.rotation.x=-.25*bellPress;
    const contact=worldAt(k,button,0,0,.03);
    if(t>22.14&&t<24.62)pointWing(k,guo,1,contact);
    button.position.z-= .022*bellPress;
    marks.visible=bellPress>.66;marks.scale.setScalar(.55+.40*bellPress);
  };
  return {action,shots:[
    [0,[-1.08,1.81,3.93],[-1.02,1.16,.04],{track:[.25,.09,-.10]}],
    [4.3,[1.53,2.18,4.63],[.12,1.63,-.25],{track:[.25,-.11,-.31]}],
    [8.3,[.37,1.74,4.40],[.13,1.26,-.16],{track:[.26,.10,-.19]}],
    [12.5,[1.69,1.76,4.09],[.21,1.43,.02],{track:[-.32,.09,-.27]}],
    [16.8,[.15,1.99,5.30],[-.17,1.18,.05],{fov:35}],
    [21.8,[-2.81,1.22,2.04],[-1.86,.76,-.32],{track:[.04,-.05,-.06]},26],
  ],check:t=>({strapGripGap:t>=2.49?gripGap:null})};
}
