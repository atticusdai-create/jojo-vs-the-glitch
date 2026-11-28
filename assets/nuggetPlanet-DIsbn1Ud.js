import{B as e,H as t,I as n,S as r,T as i,V as a,a as o,c as s,f as c,g as l,i as u,j as d,m as f,u as p,v as m,w as h,z as g}from"./index-cD0HC_Qz.js";function _(e){let t=o(1,.13,e),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getY(e);t>.5&&n.setY(e,.5+(t-.5)*.15)}return t.computeVertexNormals(),t}var v=class extends u{constructor(e,t){super(e,t),this.dressTheme=`nugget`,this.dressOpts={density:.95,maxScale:1.3},this.killY=-3.5,this.dustColor=`#f3d79a`,this.cups=[],this.splashed=!1}nuggetPlatform(e,t,n,r,i=2.2,a=1){let o=_(a),s=new d(o,m(a%2?`#e3a43c`:`#d99634`));s.scale.set(r,i,r),s.position.set(e,t-.52*i,n),s.castShadow=!0,s.receiveShadow=!0,this.group.add(s),r>4&&this.cameraBlockers.push(s);let c=p(e,n,r*.93,t-i*1.2,t);return c.mesh=s,this.colliders.push(c),{mesh:s,col:c}}fryBridge(e,t,n,r,i=`z`,a=1.4,o=2.3){let s=i===`z`?o:r,u=i===`z`?r:o,d=this.box([e,t,n],[s,a,u],{mat:m(`#ffcf4a`),geo:l(s,a,u,.3,1),camBlock:!1});return c(d,.04),d}carton(e,t,n,r=4){let i=t+6;this.box([e,t,n],[r,i,r],{color:`#e8282b`,rounded:.3,camBlock:!1}),this.box([e,t-.6,n],[r+.05,.7,r+.05],{color:`#ffd23f`,collide:!1});for(let i=0;i<5;i++){let a=s(1.2+i%3*.4,.35);a.position.set(e-r/2+.5+i*((r-1)/4),t+.5,n-r/2+.3),a.rotation.z=(i-2)*.1,this.group.add(a)}}sauceCup(e,t,n,r=`#c0542a`,o=11){let s=new i,l=new d(new h(2.1,1.7,1.4,28,1,!0),m(`#ffffff`,{side:2}));l.position.y=.7;let u=new d(new a(2.1,.12,8,28),m(`#f0f0f0`));u.rotation.x=Math.PI/2,u.position.y=1.4;let f=new d(new h(2,1.9,.3,28),m(r,{emissive:r,emissiveIntensity:.25}));f.position.y=1.15;let g=new d(new h(1.7,1.7,.1,20),m(`#ffffff`));s.add(l,u,f,g),s.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),c(u,.04),s.position.set(e,t,n),this.group.add(s);let _=p(e,n,2,t,t+1.3);this.colliders.push(_),_.bounce=o,_.color=r;let v={group:s,squish:0};return _.onBounce=()=>{v.squish=1},this.cups.push(v),_}build(){this.setupEnvironment({skyTop:`#ff9e5e`,skyMid:`#ffd88a`,skyBottom:`#ffb36b`,fog:`#ffd9a0`,fogNear:90,fogFar:330,sun:`#fff1d6`,sunIntensity:1.45,hemiSky:`#fff2d0`,hemiGround:`#d9603a`,hemiIntensity:.85,sunDir:[.4,1,.6],clouds:.55,cloudColor:`#fff3dc`,rim:`#ffcf8a`,rimIntensity:.6}),this.buildSea(),this.buildBackground(),this.flock(0,22,-60,38,9,`#ffffff`),this.ambient({colors:[`#ffd36b`,`#ffb02e`,`#fff0b8`],count:180,spread:40,rise:.35,drift:.5,size:.14,glow:1.6}),this.cyl([0,0,0],9,1.6,{color:`#eae3d6`,radiusTop:9,segments:40});let e=new d(new a(9,.35,8,48),m(`#e8e1d2`));e.rotation.x=Math.PI/2,e.position.y=.05,this.group.add(e),this.spawn.set(0,0,5),this.spawnYaw=Math.PI,this.sign(-4,0,1,`SPACE = JUMP
Hold it = higher!`,.4),this.sign(4,0,-4,`Press it again
in the air =
DOUBLE JUMP`,-.4),this.scatterToys(`nugget`,-4.5,0,-2.5,1.8,7,1),this.scatterToys(`nugget`,4.8,0,2.2,1.4,4,2),this.pile(`nugget`,-4.5,0,-2.5,1,45),this.pile(`nugget`,4.8,0,2.2,.8,30),this.kicks(6.2,0,-1.2),this.nuggetLine([0,1.1,-1],[0,1.1,-7],4),[[0,-13],[2.5,-19.5],[-2,-26],[1,-32.5]].forEach(([e,t],n)=>{this.nuggetPlatform(e,0,t,2.5,1.8,n+3),this.nugget(e,1.3,t)}),this.nuggetPlatform(0,.5,-46,8.5,2.6,7),this.sign(-5,.5,-39.5,`Jump ON
Glitch Blobs
to pop them!`,.3),this.blob(-3,.5,-46,{range:2.5}),this.blob(3.5,.5,-49,{range:2.5}),this.heart(5.5,1.8,-42),this.sign(5,.5,-51,`In the air:
SHIFT =
GROUND POUND`,-.5),this.crate(-5,.5,-50,5),this.power(`mech`,5,.5,-46.5),this.crate(2.5,.5,-41.8,3,1.8),this.checkpoint(0,.5,-52,Math.PI),this.fryBridge(0,.5,-61,14),this.fryBridge(3,.5,-74,14),this.nuggetLine([0,1.6,-56],[0,1.6,-66],4),this.nuggetLine([3,1.6,-69],[3,1.6,-79],4),this.flyer(1.6,3.2,-72,{line:[[1.6,3.2,-66],[1.6,3.2,-80]],pathSpeed:.9}),this.carton(3,2.5,-86.5),this.carton(-1,5,-92),this.carton(3,7.5,-97.5),this.nugget(3,3.8,-86.5),this.nugget(-1,6.3,-92),this.nugget(3,8.8,-97.5),this.carton(12,11,-97.5),this.nuggetArc([5,8.5,-97.5],[11,12,-97.5],2.5,4),this.figurine(`teddy`,12,11,-97.5);let t=this.nuggetPlatform(3,7.5,-104,2.4,1.6,11);this.mover(t.mesh,t.col,[3,7.5,-104],[3,7.5,-116.5],5),this.nuggetLine([3,8.8,-105],[3,8.8,-115],3),this.nuggetPlatform(0,6,-128,9,2.6,13),this.sauceCup(-5,6,-125,`#7a3a1c`,11.5),this.sauceCup(5.5,6,-131,`#ffc928`,9),this.sign(-1,6,-121.5,`Sauce cups are
BOUNCY!`,.2),this.nuggetLine([-5,9,-125],[-5,15,-125],4),this.nuggetPlatform(-13,16,-128,2.8,1.6,17),this.figurine(`bunbun`,-13,16,-128),this.nuggetRing([-13,17,-128],2.2,6),this.blob(2,6,-125,{range:3.5}),this.blob(-2,6,-132,{range:3,chaseSpeed:5}),this.crate(6,6,-124,5),this.checkpoint(0,6,-134,Math.PI),this.power(`rocket`,0,6,-137.5),this.sign(4,6,-136,`HOLD E
(or X) to FLY
with the FRY ROCKET!`,-.4),this.nuggetPlatform(0,7,-154,3.2,1.8,19),this.nuggetPlatform(-4,9,-172,3.2,1.8,23),this.nuggetPlatform(2,11,-190,3.2,1.8,29),this.nuggetRing([0,10,-146],2.2,8,!0),this.nuggetRing([-2,12,-163],2.2,8,!0),this.nuggetRing([-1,14,-181],2.2,8,!0),this.flyer(-2,11,-163,{pathRadius:3,pathSpeed:.7}),this.flyer(0,13,-181,{pathRadius:3,pathSpeed:.9}),this.nuggetPlatform(13,22,-172,2.4,1.4,31),this.figurine(`ellie`,13,22,-172),this.nuggetLine([-2,13,-172],[10,22,-172],6),this.nuggetPlatform(0,12,-214,12,3,37),this.checkpoint(0,12,-205,Math.PI),this.heart(-5,13.3,-206),this.blob(-5,12,-213,{range:3}),this.blob(5,12,-213,{range:3}),this.blob(0,12,-218,{range:3,chaseSpeed:5.2}),this.blob(4,12,-208,{range:2.5,spiky:!0,chase:!1}),this.fryBridge(-8,13.5,-216,6,`z`,1.5),this.fryBridge(8,13.5,-216,6,`z`,1.5),this.nuggetRing([0,13.3,-214],6,10);let n=new i,r=new d(o(1.5,.15,9),m(`#ffcc33`,{emissive:`#ffaa00`,emissiveIntensity:.6}));n.add(r),c(r,.05),this.goal(0,12,-223,n)}buildSea(){let e=new g({uniforms:{time:{value:0},fogColor:{value:new r(`#ffd9a0`)},skyColor:{value:new r(`#ffc27a`)},sunColor:{value:new r(`#fff1d6`)},sunDir:{value:new t(.4,1,.6).normalize()}},vertexShader:`
        uniform float time; varying vec2 vPos; varying float vDist; varying vec3 vWorld;
        void main() {
          vec3 p = position;
          p.z += sin(p.x * 0.15 + time * 1.5) * 0.4 + cos(p.y * 0.12 + time) * 0.4;
          vPos = position.xy;
          vWorld = (modelMatrix * vec4(p, 1.0)).xyz;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float time; uniform vec3 fogColor, skyColor, sunColor, sunDir;
        varying vec2 vPos; varying float vDist; varying vec3 vWorld;
        // the height of the ketchup at a spot (big slow swells + small ripples)
        float H(vec2 p) {
          return 0.4 * sin(p.x * 0.15 + time * 1.5) + 0.4 * cos(p.y * 0.12 + time)
            + 0.09 * sin(p.x * 0.9 + p.y * 0.6 + time * 2.3) + 0.07 * sin(p.y * 1.3 - p.x * 0.45 - time * 1.9)
            + 0.03 * sin(p.x * 2.7 - p.y * 2.1 + time * 3.1);
        }
        void main() {
          float h = H(vPos);
          // which way the surface faces (from how steep the waves are)
          float e = 0.15;
          float dx = (H(vPos + vec2(e, 0.0)) - h) / e;
          float dy = (H(vPos + vec2(0.0, e)) - h) / e;
          vec3 N = normalize(vec3(-dx, 1.0, dy));
          vec3 V = normalize(cameraPosition - vWorld);
          vec3 L = normalize(sunDir);
          vec3 Hv = normalize(L + V);
          // deep red in the troughs, brighter "see-through" red on the crests
          vec3 c = mix(vec3(0.42, 0.012, 0.01), vec3(0.92, 0.1, 0.05), smoothstep(-0.7, 0.8, h));
          c *= 0.6 + 0.5 * max(dot(N, L), 0.0);
          float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
          c = mix(c, skyColor * vec3(1.0, 0.45, 0.3), fres * 0.3);
          float spec = pow(max(dot(N, Hv), 0.0), 160.0);
          c += sunColor * spec * 2.2;
          // cartoon glints: streaky sparkles that slide over the surface
          vec2 q = vec2(vPos.x * 0.8 + vPos.y * 0.3, vPos.y * 0.6 - vPos.x * 0.25);
          float n = sin(q.x + time * 1.7 + sin(q.y * 0.7) * 2.0) * sin(q.y * 1.3 - time * 1.1 + sin(q.x * 0.5) * 2.5);
          float glint = smoothstep(0.88, 0.97, n) * (0.5 + 0.5 * sin(vPos.x * 0.05 + vPos.y * 0.07));
          c += vec3(1.0, 0.7, 0.6) * glint * 0.4;
          float f = smoothstep(90.0, 330.0, vDist);
          c = mix(c, fogColor * 0.85, f);
          gl_FragColor = vec4(c, 1.0);
        }`}),i=new d(new n(900,900,90,90),e);i.rotation.x=-Math.PI/2,i.position.set(0,-4,-110),i.raycast=()=>{},this.group.add(i),this.seaMat=e}buildBackground(){let t=y(42);for(let e=0;e<26;e++){let n=(e%2?1:-1)*(30+t()*60),r=20-t()*270,i=s(14+t()*18,2.2);i.position.set(n,-2,r),i.rotation.set((t()-.5)*.7,t()*3,(t()-.5)*.7),this.group.add(i)}let n=o(1,.16,5,4);for(let e=0;e<18;e++){let r=e%2?1:-1,i=new d(n,m(`#e3a43c`)),a=4+t()*8;i.scale.setScalar(a),i.position.set(r*(35+t()*70),8+t()*40,10-t()*280),i.rotation.set(t()*3,t()*3,0),i.userData.spin=(t()-.5)*.3,this.group.add(i),this.addObject({update:(t,n)=>{i.rotation.y+=i.userData.spin*t,i.position.y+=Math.sin(n*.5+e)*.01}})}let r=(t,n,r,i,o,s)=>{let c=new d(new e(i,32,20),f(o,1));c.position.set(t,n,r),this.group.add(c);let l=new d(new a(i*1.6,i*.12,6,48),f(s,1.1));l.rotation.set(1.2,.3,0),l.position.copy(c.position),this.group.add(l)};r(-160,120,-300,40,`#e8452c`,`#ffd23f`),r(200,90,-150,26,`#ffc928`,`#ffffff`),r(60,170,-420,30,`#7a3a1c`,`#ff9e5e`);let c=m(`#fff8ea`),l=new e(1,14,10);for(let e=0;e<14;e++){let e=new i;for(let n=0;n<5;n++){let r=new d(l,c);r.scale.setScalar(4+t()*4),r.position.set(n*5-10,t()*2,t()*3),e.add(r)}e.position.set((t()-.5)*300,45+t()*40,20-t()*320),this.group.add(e)}}onUpdate(e,n){this.seaMat.uniforms.time.value=n;for(let t of this.cups){t.squish>0&&(t.squish=Math.max(0,t.squish-e*3));let n=Math.sin(t.squish*Math.PI*3)*t.squish*.35;t.group.scale.set(1+n*.5,1-n,1+n*.5)}let r=this.player.pos;r.y<-3&&!this.splashed&&(this.splashed=!0,this.game.particles.landing(new t(r.x,-3.8,r.z),1.5,`#d41a14`),this.game.particles.sparkle(new t(r.x,-3.5,r.z),`#ff2a1a`,16,6)),r.y>0&&(this.splashed=!1)}};function y(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}export{v as NuggetPlanet};