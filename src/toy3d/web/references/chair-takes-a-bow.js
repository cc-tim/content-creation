import { aim, blink, pointWing, walk, worldAt } from './motion.js';
import { wardrobe } from './wardrobe.js';

export const look = {bg:'#b3bad8',floor:'#cbd0e4'};

export function buildSet(k,scene) {
  const {group,pos,line,chair,sofa,tim,guo}=k;
  const seat=pos(chair(scene,'#dc917c'),-.08,.02,.25);
  const c=pos(sofa(scene,'#6987ad'),1.47,0,-1.00);c.rotation.y=-.19;
  const actor=tim(scene,-1.16,0,.03);
  const penguin=guo(scene,1.63,.555,-.69,1.25,true);
  const marks=group(scene);
  for(const side of [-1,1])for(let i=0;i<3;i++)line(marks,[[side*(.34+i*.039),.85+i*.049,0],[side*(.45+i*.045),.869+i*.064,0]],.011,'#f1d6b6');
  pos(marks,1.63,.42,-.05);
  return {seat,actor,penguin,c,marks};
}

export function buildMotion(k,{scene,key,hemi},a){
  const {T,V,P,pos,group,cyl,mug,round,sstep,head,turnGuo}=k;
  const {seat,actor:tim,penguin:guo,marks}=a;
  wardrobe(k,tim,{replace:{'#36435e':'#2e425a','#2c374d':'#202b3b','#8f8576':'#6c6382','#ece5d8':'#bcaaa5'},bow:'#d77375',zip:'#e6ceac'});
  const hat=cyl(guo.head,.131,.136,.070,'#82546a',0,.164,-.012);hat.rotation.z=.12;
  const band=cyl(guo.head,.135,.136,.017,'#e6b887',0,.143,-.012);band.rotation.z=.12;
  const mugProps=mug(scene,'#c49d74');mugProps.scale.setScalar(.56);pos(mugProps,2.01,.548,-.66);
  const hinge=pos(group(seat),0,.555,.02);
  const top=seat.children.slice(0,2);
  for(const part of top)hinge.attach(part);
  const spot=new T.SpotLight('#ffe0bd',0,10,.42,.64,2);pos(spot,1.23,4.0,2.1);
  spot.target.position.set(.02,.18,.14);scene.add(spot,spot.target);
  const room=new T.Color('#b3bad8'),stage=new T.Color('#676888');
  let casterHeight=0;
  const action=t=>{
    walk(k,tim,t,V(-2.07,0,.28),V(-.98,0,.10),.24,3.49,1.02,2);
    const push=round(t,3.71,4.90);
    const spin=sstep(4.08,7.78,t);
    const bow=round(t,8.88,12.97);
    const audience=sstep(12.00,15.97,t);
    const timBow=round(t,17.80,20.93);
    const encore=sstep(22.07,25.04,t);
    const theatre=sstep(9.02,11.66,t)*(1-.15*sstep(24.79,25.71,t));
    if(t>3.5)tim.root.rotation.y=k.lerp(1.02,.13,sstep(3.50,4.51,t));
    seat.rotation.y=P*2*spin+P*2*encore;
    seat.position.x=-.08+.041*push;
    hinge.rotation.x=.68*bow+.53*timBow+.17*Math.sin(P*encore);
    hinge.rotation.z=.08*round(t,7.65,8.42);
    casterHeight=seat.position.y;
    if(t>=3.57&&t<4.77){
      const gripPoint=worldAt(k,hinge,-.365,.33,-.23);
      aim(k,tim,1,gripPoint);
    } else if(t>4.8){
      k.arms(tim,-.33,-.29,-.12-.45*timBow,.16+.31*timBow,.17,.12);
    }
    tim.hips.rotation.x=.42*timBow;
    head(tim,.02+.26*bow+.27*timBow,.42-.22*audience-.33*timBow,.10*bow+.07*encore);
    tim.faceAs(t<8.10?'focus':t<13.05?'shock':blink(t,15.27,23.84)?'blink':'pleased');
    const clap=(Math.sin((t-12.42)*P*2.9)**2)*sstep(12.42,13.91,t)*(1-.59*sstep(18.1,21.21,t));
    const left=V(1.46,.87,-.40),right=V(1.72,.87,-.40);
    if(t>=12.35){
      pointWing(k,guo,0,left.clone().lerp(V(1.61,.82,-.34),clap));
      pointWing(k,guo,1,right.clone().lerp(V(1.64,.82,-.34),clap));
    }
    turnGuo(guo,-.54,.041*clap);
    marks.visible=clap>.49;
    marks.scale.setScalar(.51+.20*clap);
    scene.background.copy(room).lerp(stage,theatre);scene.fog.color.copy(scene.background);
    spot.intensity=26*theatre;key.intensity=3.05-1.55*theatre;hemi.intensity=2.5-.64*theatre;
  };
  return {action,shots:[
    [0,[-1.01,1.79,4.64],[-.53,.89,.12],{track:[.31,-.10,-.10],fov:34}],
    [4,[1.12,1.28,3.51],[-.35,.78,.22],{track:[-.23,.02,-.19]}],
    [8.3,[.89,1.53,3.32],[-.32,.80,.22],{track:[-.14,-.11,-.13]}],
    [12.3,[2.15,1.31,2.82],[1.61,.89,-.56],{track:[-.09,.03,-.20]}],
    [16.7,[.13,1.66,4.79],[.37,.79,.07],{track:[.18,-.11,-.08]}],
    [21.6,[1.11,1.43,4.21],[.33,.78,.15],{track:[-.27,-.20,-.07],fov:35},25.8],
  ],check:()=>({casterHeight})};
}
