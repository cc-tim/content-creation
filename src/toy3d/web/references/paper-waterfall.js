import { grip, hop, pointWing, worldAt } from './motion.js';
import { wardrobe } from './wardrobe.js';

export const look = {bg:'#ba98b2',floor:'#c8a9bf'};

export function buildSet(k,scene) {
  const {T,P,V,pos,group,cyl,ring,plate,mug,desk,guo,bot}=k;
  const table=pos(desk(scene,1.84,1.21,1.0),-.85,0,-.19);
  const roll=pos(group(scene),-.34,1.36,.05);
  cyl(roll,.147,.147,.47,'#e6d4c3').rotation.x=P/2;
  cyl(roll,.061,.061,.482,'#ac7864').rotation.x=P/2;
  ring(roll,.109,.010,'#b68873',0,0,.242);
  const route=new T.CatmullRomCurve3([V(-.78,1.31,.10),V(-.22,1.31,.10),V(.04,1.19,.10),V(.24,.85,.10),V(.45,.42,.10),V(.76,.21,.10),V(1.05,.29,.10),V(1.31,.47,.10)]);
  const ribbonGeo=new T.PlaneGeometry(1,1,64,1);
  const ribbonMat=k.s('#fff4d6',{side:T.DoubleSide,roughness:.88});
  const ribbon=new T.Mesh(ribbonGeo,ribbonMat);ribbon.castShadow=true;ribbon.receiveShadow=true;scene.add(ribbon);
  const bill=ribbonGeo.attributes.position;
  const surfer=group(scene);
  const saucer=plate(surfer,'#ef9590',.30);
  const beanRig=bot(surfer,0,.067,0,1.22);
  const bean=beanRig.g;
  const penguin=guo(scene,1.63,0,.29,1.0,true);
  const cup=pos(mug(scene,'#91acbd'),1.83,0,.65);
  return {bean,beanRig,roll,ribbon,penguin,surfer,saucer,cup,route,bill};
}

export function buildMotion(k,{scene},a){
  const {V,P,box,sstep,round,turnGuo}=k;
  const {bean,beanRig,roll,ribbon,penguin:guo,saucer,cup,route,bill}=a;
  scene.attach(bean);scene.attach(saucer);
  const {body,head:face,arms:limbs}=beanRig;
  wardrobe(k,{root:bean,head:face,body},{hardHat:'#c28a59',hatFit:[.145,.193,0]});
  box(scene,.46,.024,.077,'#997d9b',-.96,1.277,-.22,.009);
  for(let i=0;i<7;i++)box(scene,.010,.003,.021,'#e0c4cc',-1.14+i*.060,1.290,-.204,.002);
  saucer.scale.setScalar(.80);cup.scale.setScalar(.59);
  guo.root.position.set(1.83,0,.22);
  const deckStart=V(-.84,1.273,.32),boardStart=V(-.74,1.273,.14);
  const land=V(1.48,.008,.65),tea=V(1.97,.010,.65);
  let footGap=0;
  const action=t=>{
    const push=round(t,.95,3.34);
    const unroll=sstep(2.44,7.98,t);
    const mount=sstep(5.98,7.96,t);
    const slide=sstep(8.01,14.21,t);
    const jump=sstep(14.24,16.90,t);
    const step=sstep(17.43,19.09,t);
    const moveDish=sstep(19.34,21.88,t);
    const sip=round(t,22.98,25.03);
    roll.position.set(-.53+.18*unroll,1.404,.02);
    roll.rotation.z=-20*unroll;
    ribbon.visible=unroll>.01;
    for(let row=0;row<2;row++)for(let i=0;i<=64;i++){
      const progress=unroll*i/64;
      const at=route.getPointAt(progress);
      const ripple=.011*Math.sin(t*2.1+progress*14)*Math.sin(P*progress);
      bill.setXYZ(row*65+i,at.x,at.y+ripple,at.z+(row-.5)*.492);
    }
    bill.needsUpdate=true;ribbon.geometry.computeVertexNormals();
    const point=route.getPointAt(.022+.978*slide);
    if(t<8){
      saucer.position.copy(boardStart).lerp(point,mount);
      saucer.rotation.z=-.07*round(t,6.00,7.92);
    } else if(t<14.24){
      saucer.position.copy(point);
      const slope=route.getTangentAt(.022+.978*slide);
      saucer.rotation.z=Math.atan2(slope.y,slope.x)*.71;
    } else {
      saucer.position.copy(point).lerp(land,jump).lerp(tea,moveDish);
      saucer.position.y+=.36*Math.sin(P*jump);
      saucer.rotation.z=.25*round(t,14.24,16.9)-.12*round(t,16.80,17.42);
    }
    const footContact=worldAt(k,saucer,0,.036,0);
    bean.position.copy(deckStart).add(V(push*.095,0,-.08*push)).lerp(footContact,mount);
    if(t>=16.9){
      bean.position.copy(land).add(V(0,.036,0)).lerp(V(1.21,.007,.80),step);
      bean.position.y+=hop(k,t,17.52,18.58,.062);
    }
    footGap=bean.position.distanceTo(footContact);
    bean.rotation.z=.18*Math.sin(t*8)*round(t,8.23,13.75)+.71*saucer.rotation.z*(1-step);
    bean.rotation.y=.49*push-.27*mount+.24*step;
    face.rotation.x=.24*push+.41*round(t,5.95,8.10)-.23*jump+.40*sip;
    for(const [i,limb] of limbs.entries())limb.rotation.z=(i?1:-1)*(.31+.72*round(t,7.19,16.9));
    const cupBase=tea.clone().add(V(.04,0,-.012));
    cup.position.copy(cupBase);
    if(t>=22.5){
      const handle=V(2.12,.15,.65).lerp(V(2.006,.38,.66),sip);
      const flipper=pointWing(k,guo,1,handle);
      cup.rotation.z=-.22*sip;
      if(sip>.06){
        grip(k,cup,flipper,.215,.171,.0);
        cup.position.lerp(cupBase,1-sstep(0,.32,sip));
      }
    }
    turnGuo(guo,-.57+.65*step+.24*sip,.08*jump);
    guo.head.rotation.x=.13*moveDish+.24*sip;
    if(t>=19.04&&t<21.90)pointWing(k,guo,0,worldAt(k,saucer,-.16,.041,0));
  };
  return {action,shots:[
    [0,[-1.45,1.76,2.66],[-.55,1.42,.10],{track:[.28,.08,-.12]}],
    [3.8,[.85,1.86,4.21],[-.27,1.03,.09],{track:[-.18,-.15,-.21]}],
    [7.9,[-.28,1.68,4.36],[.01,.95,.05],{track:[.60,-.37,-.22],pan:[.65,-.35,.14]}],
    [13.1,[1.29,.95,3.60],[1.05,.55,.38],{track:[.31,.04,-.25],pan:[.31,-.08,.09]}],
    [17.7,[2.18,1.27,2.91],[1.61,.38,.56],{track:[-.25,-.19,-.19]}],
    [22,[1.95,1.22,2.82],[1.57,.39,.59],{track:[-.21,-.08,-.12]},26.2],
  ],check:t=>({boardFootGap:t>8.05&&t<16.88?footGap:null})};
}
