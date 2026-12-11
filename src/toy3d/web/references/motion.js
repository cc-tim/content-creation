// Apply acting on a continuous clock, then select the shot independently.
export function bindMotion(k, world, cast, { action, shots, check }) {
  const { T, sstep, V } = k;
  const tracked=Object.entries(cast).flatMap(([name,item])=>{
    const node=item?.isObject3D?item:item?.root ?? item?.g;
    return node?.isObject3D?[[name,node]]:[];
  });
  const rest = [], lightLevels = [], fades = new Map();
  world.scene.traverse(node => {
    rest.push([node, node.position.clone(), node.quaternion.clone(), node.scale.clone(), node.visible]);
    if (node.isLight) lightLevels.push([node, node.intensity, node.color.clone()]);
    if (node.material?.transparent) fades.set(node.material, node.material.opacity);
  });
  const background = world.scene.background.clone();
  const animate = t => {
    for (const [node, at, turn, scale, visible] of rest) {
      node.position.copy(at);node.quaternion.copy(turn);node.scale.copy(scale);node.visible=visible;
    }
    for (const [node, level, color] of lightLevels) {
      node.intensity=level;node.color.copy(color);
    }
    for (const [material, opacity] of fades) material.opacity=opacity;
    world.scene.background.copy(background);
    world.scene.fog.color.copy(background);
    for (const actor of Object.values(cast)) if (actor?.faceAs) actor.faceAs('neutral');
    action(t);
  };
  const cameraAt = t => {
    const index = Math.max(0, shots.findLastIndex(shot=>t>=shot[0]));
    const [start, eye, focus, { track=[0,0,0], pan=[0,0,0], fov=32 }={}] = shots[index];
    const next = shots[index+1]?.[0] ?? shots.at(-1)[4];
    const rate = next ? sstep(start,next,t) : 0;
    world.shot(eye.map((v,i)=>v+track[i]*rate),focus.map((v,i)=>v+pan[i]*rate),fov);
  };
  const step = t => { animate(t);cameraAt(t); };
  step.check = t => {
    step(t);
    const nodes=Object.fromEntries(tracked.map(([name,node])=>{
      const at=node.getWorldPosition(V()).toArray();
      return [name,{at,visible:node.visible}];
    }));
    return { pose: nodes, contact: check?.(t) ?? {} };
  };
  return step;
}

export const blink = (t,...centers) => centers.some(center=>Math.abs(t-center)<.071);
export const worldAt = (k,node,x=0,y=0,z=0) => node.localToWorld(k.V(x,y,z));
export const hand = (k,actor,i) => worldAt(k,actor.arms[i].e);
export const wing = (k,actor,i) => worldAt(k,actor.flippers[i],i ? .18 : -.18,-.028,0);
export const place = (node,at) => node.position.copy(at);

export function grip(k,node,point,x=0,y=0,z=0) {
  const offset=k.V(x,y,z).multiply(node.scale).applyQuaternion(node.quaternion);
  node.position.copy(point).sub(offset);
}

export function aim(k,a,i,target,bend=.65) {
  const {V,T}=k;
  const {j1,j2,e}=a.arms[i];
  j1.parent.updateWorldMatrix(true,false);
  const direction=j1.parent.worldToLocal(target.clone()).sub(j1.position);
  const l1=j2.position.length(),l2=e.position.length();
  const d=T.MathUtils.clamp(direction.length(),.012,l1+l2-.0005);
  if(direction.lengthSq()<.000001)direction.set(0,-1,0);
  direction.normalize();
  const normal=V(i?bend:-bend,-.81,.21);
  normal.addScaledVector(direction,-normal.dot(direction)).normalize();
  const projection=(l1*l1-l2*l2+d*d)/(2*d);
  const elbow=direction.clone().multiplyScalar(projection).addScaledVector(normal,Math.sqrt(Math.max(0,l1*l1-projection*projection)));
  const down=V(0,-1,0);
  j1.quaternion.setFromUnitVectors(down,elbow.clone().normalize());
  const lower=direction.multiplyScalar(d).sub(elbow).normalize().applyQuaternion(j1.quaternion.clone().invert());
  j2.quaternion.setFromUnitVectors(down,lower);
  return hand(k,a,i);
}

export function pointWing(k,guo,i,target) {
  const wingNode=guo.flippers[i];
  const toward=wingNode.parent.worldToLocal(target.clone()).sub(wingNode.position).normalize();
  wingNode.quaternion.setFromUnitVectors(k.V(i?1:-1,-.13,0).normalize(),toward);
  return wing(k,guo,i);
}

export function walk(k, actor, t, from, to, start, end, heading, steps=3) {
  const u=k.sstep(start,end,t), phase=u*steps*k.P*2;
  const weight=Math.min(1,u*11,(1-u)*11);
  actor.root.position.copy(from).lerp(to,u);
  actor.root.position.y+=Math.abs(Math.sin(phase))*.039*weight;
  actor.root.rotation.set(0,heading,Math.sin(phase)*.028*weight);
  actor.legs.forEach((leg,i)=>{
    const x=Math.sin(phase+i*k.P)*weight;
    leg.j1.rotation.x=x*.58;
    leg.j2.rotation.x=Math.max(0,-x)*.52;
  });
  k.arms(actor,-.21-Math.sin(phase)*.33*weight,-.21+Math.sin(phase)*.33*weight,-.17,.17,.11,.11);
  return u;
}

export function hop(k,t,start,end,height) {
  const u=k.T.MathUtils.clamp((t-start)/(end-start),0,1);
  return height*4*u*(1-u);
}
