export function wardrobe(k, actor, options) {
  const {T,P,s,group,pos,box,ball,cyl,ring,line}=k;
  const body=actor.torso ?? actor.body;
  const head=actor.head;
  const colors=options.replace ?? {};
  const matches=Object.fromEntries(Object.entries(colors).map(([a,b])=>[new T.Color(a).getHexString(),b]));
  actor.root.traverse(node=>{
    if(!node.isMesh||!node.material?.color)return;
    const replacement=matches[node.material.color.getHexString()];
    if(replacement)node.material.color.set(replacement);
  });
  if (options.scarf) {
    const tone=options.scarf;
    const neck=ring(body,.104,.029,tone,0,.379,.011);
    neck.rotation.x=P/2; neck.scale.set(1.20,.9,1);
    const tail=box(body,.087,.17,.037,tone,.071,.297,.145,.012);
    tail.rotation.z=.12;
    box(body,.08,.023,.042,options.trim??'#f0d6bd',.081,.215,.158,.009).rotation.z=.12;
  }
  if (options.zip) {
    box(body,.019,.25,.018,options.zip,0,.21,.177,.006);
    box(body,.032,.051,.021,options.zip,0,.326,.18,.007);
  }
  if (options.bow) {
    const tie=group(body);pos(tie,0,.348,.167);
    for(const side of [-1,1]){
      const wing=ball(tie,.044,options.bow,side*.035,0,0,[1,.68,.44]);
      wing.rotation.z=side*.27;
    }
    ball(tie,.022,options.bow,0,0,.014);
  }
  if (options.bag) {
    const strap=options.strap??'#934b45';
    line(body,[[-.124,.371,.094],[-.076,.30,.169],[.035,.206,.198],[.147,.115,.136]],.020,strap);
    box(body,.23,.16,.11,options.bag,.218,.097,.052,.031);
    box(body,.229,.050,.117,strap,.218,.157,.052,.014);
  }
  if (options.hardHat) {
    const fit=options.hatFit ?? [.19,.15,.027];
    const cap=pos(group(head),0,fit[1],fit[2]);
    const shell=new T.Mesh(new T.SphereGeometry(fit[0],28,16,0,2*P,0,P*.48),s(options.hardHat));
    shell.scale.y=.62;shell.castShadow=true;cap.add(shell);
    cyl(cap,fit[0]*1.06,fit[0]*1.08,.028,options.hardHat);
    box(cap,fit[0]*1.62,.03,fit[0]*.60,options.hardHat,0,-.004,fit[0]*.59,.015);
  }
}
