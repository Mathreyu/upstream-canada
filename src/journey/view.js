/** Materials, sky, water and the drawing steps. Everything here is shared by all reaches. */
import * as THREE from 'three';
import { makePace } from './pace.js';
export { THREE };
export const clock = { value: 0 };
/** Phones get a lighter version from the start. ?lite and ?full force one or the other for testing. */
const ask = new URLSearchParams(location.search);
export const LITE = ask.has('lite') || (!ask.has('full') && navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 700);
export const FOG = LITE ? [38, 124] : [48, 168];
/** Drops when frames run slow: share of small plants drawn, and how far away they still show. */
export const quality = { plants: 1 };
const N2 = `float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}`;

/** Gives a plain material pixel grain, ragged leafy edges and wind. */
export function skin(m, o = {}) {
  const { amt = 0.18, f = 7, local = false, leaf = 0, sway = 0, grad = 0 } = o;
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = clock;
    s.vertexShader = `varying vec3 vW;varying float vUp;uniform float uT;\n${s.vertexShader}`
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
      ${
        sway
          ? `#ifdef USE_INSTANCING
      float sd=instanceMatrix[3][0]*.37+instanceMatrix[3][2]*.21;transformed.x+=(sin(uT*1.3+sd)+.5*sin(uT*2.9+sd*2.))*${sway.toFixed(3)}*(position.y+${leaf ? '1.' : '0.'});
      #endif`
          : ''
      }`,
      )
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
      vec4 wq=vec4(position,1.);
      ${
        local
          ? ''
          : `#ifdef USE_INSTANCING
      wq=instanceMatrix*wq;
      #endif
      wq=modelMatrix*wq;`
      } vW=wq.xyz;vUp=position.y;`,
      );
    s.fragmentShader =
      `varying vec3 vW;varying float vUp;float h3(vec3 p){p=fract(p*.1031+.07);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}\n${s.fragmentShader}`.replace(
        '#include <normal_fragment_begin>',
        `#include <normal_fragment_begin>
      ${o.even ? 'normal=normalize(vNormal);' : ''}
      float g1=h3(floor(vW*${f.toFixed(1)}+.31)),g2=h3(floor(vW*${(f * 0.4).toFixed(2)}+.17));
      ${
        leaf
          ? `float rim=abs(dot(normal,normalize(vViewPosition)));if(rim<${leaf.toFixed(2)}*h3(floor(vW*5.+.4)))discard;
      diffuseColor.rgb*=mix(.62,1.3,smoothstep(.15,.9,g1*.55+g2*.45));`
          : `diffuseColor.rgb*=1.+(g1-.5)*${amt.toFixed(3)}+(g2-.5)*${(amt * 0.6).toFixed(3)};`
      }
      ${grad ? `diffuseColor.rgb*=mix(${(1 - grad).toFixed(2)},1.12,smoothstep(-.9,.8,vUp));` : ''}`,
      );
  };
  m.customProgramCacheKey = () => JSON.stringify(o);
  return m;
}
const L = (o) => new THREE.MeshLambertMaterial(o);
export const MAT = {
  solid: skin(L({ vertexColors: true }), { amt: 0.2, f: 6 }),
  moving: skin(L({ vertexColors: true, side: THREE.DoubleSide }), { amt: 0.12, f: 9, local: true }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
  land: skin(L({ vertexColors: true }), { amt: 0.3, f: 4.5 }),
  leaf: skin(L({}), { f: 4.2, leaf: 0.5, sway: 0.035, grad: 0.34 }),
  needle: skin(L({}), { f: 5, leaf: 0.3, sway: 0.02, grad: 0.3 }),
  wood: skin(L({}), { amt: 0.34, f: 7 }),
  rock: skin(L({ flatShading: true }), { amt: 0.26, f: 6 }),
  grass: skin(L({ side: THREE.DoubleSide }), { amt: 0.14, f: 6, sway: 0.16, grad: 0.3 }),
  crop: skin(L({ side: THREE.DoubleSide }), { amt: 0.14, f: 6, sway: 0.12, grad: 0.3, even: true }), // both sides of a leaf get the same light
};

/** Where the sun or moon stands, from its place on the screen: [left-right, height]. */
export const sunDir = ([x, y]) => {
  const z = -Math.sqrt((1 - y * y) / (1 + x * x));
  return new THREE.Vector3(x * -z, y, z).normalize();
};

export function makeSky(k) {
  const C = (c) => ({ value: new THREE.Color(c) });
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      time: clock,
      a: C(k.sky[0]),
      b: C(k.sky[1]),
      c: C(k.sky[2]),
      k: C(k.sun[2]),
      cl: C(k.cloud[0]),
      cs: C(k.cloud[1]),
      rg: C(k.range),
      sun: { value: sunDir(k.sun) },
      night: { value: k.snow ? 1 : 0 },
      cover: { value: k.cover },
      disc: { value: k.disc },
      hills: { value: k.hills ?? 1 },
    },
    vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;}',
    fragmentShader: `varying vec3 p;uniform vec3 a,b,c,k,cl,cs,rg,sun;uniform float time,night,cover,disc,hills;${N2}
    float den(vec2 q){return fbm(q)+.28*fbm(q*3.7+4.);}
    void main(){vec3 d=normalize(p);float h=d.y,az=atan(d.x,-d.z);
      vec3 o=mix(c,b,smoothstep(-.02,.24,h));o=mix(o,a,smoothstep(.18,.72,h));
      float ang=acos(clamp(dot(d,sun),-1.,1.));o+=k*(exp(-ang*9.)*.34+exp(-ang*3.)*.07)*mix(1.,.45,night);
      if(night>.5){vec2 g=vec2(az*95.,h*120.);vec2 id=floor(g);float s=h2(id),tw=.6+.4*sin(time*(1.+s*4.)+s*40.);vec2 f=fract(g)-.5;float st=step(.972,s)*step(max(abs(f.x),abs(f.y)),.16+.3*step(.994,s));
        float band=smoothstep(.34,.0,abs(h-.36-az*.28));o+=band*fbm(vec2(az*5.,h*9.))*vec3(.10,.13,.24);o+=st*tw*(.5+s)*smoothstep(.04,.3,h)*vec3(.85,.92,1.)*(1.+band);
        o+=step(.985-band*.03,h2(floor(vec2(az*330.,h*400.))))*.05*smoothstep(.1,.4,h);}
      float dm=1.-smoothstep(disc,disc+.005,ang);vec3 face=k*mix(2.6,1.5,night);if(night>.5)face*=.72+.45*smoothstep(.3,.62,fbm(vec2(az,h)*62.));o=mix(o,face,dm);
      /* thin high streaks */
      if(h>.02){vec2 q=d.xz/(h+.2);float ci=fbm(q*vec2(.55,2.1)+vec2(time*.006,0.));o=mix(o,mix(cl,b,.25),smoothstep(.56,.86,ci)*.34*smoothstep(.06,.34,h)*(1.-dm));}
      /* heaped clouds, lit from the sun's side */
      vec2 q=vec2(az*3.1+time*.005,h*6.6);float e=den(q),band2=1.-smoothstep(.03,.30,abs(h-.21));float body=smoothstep(cover,cover+.1,e*(.55+.45*band2));
      vec2 to=normalize(vec2((atan(sun.x,-sun.z)-az)*3.1,(sun.y+.12-h)*6.6)+1e-3);float lit=clamp(.46+(e-den(q+to*.16))*3.4+(1.-smoothstep(0.,.35,e*(.55+.45*band2)-cover))*.32,0.,1.);
      vec3 cc=mix(cs,cl,floor(lit*7.)/7.+fract(lit*7.)*.06);cc+=k*exp(-ang*3.6)*.4*lit;o=mix(o,cc,body*.94);
      /* three ranges of far hills */
      for(int i=0;i<3;i++){float fi=float(i);float r=(.128-fi*.034+(.085-fi*.012)*(fbm(vec2(az*(2.2+fi*1.7)+fi*11.,fi*3.))-.35))*hills;float in_=step(h,r);float tree=h2(floor(vec2(az*230.,1.+fi)))*.004*fi;in_=step(h,r+tree);
        vec3 rc=mix(rg,c,.74-fi*.2);rc=mix(rc,c,smoothstep(r,r-.09,h)*.6);rc+=k*.10*smoothstep(.5,0.,ang);o=mix(o,rc,in_);}
      o=mix(o,c,smoothstep(.025,-.02,h));gl_FragColor=vec4(o,1.);}`,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 20), m);
  s.name = 'sky';
  s.renderOrder = 9; // last, behind everything: the sky costs the most to draw, so only the part you can see is worked out
  s.frustumCulled = false;
  return s;
}

/** geos: the river in pieces, so the ones out of view are skipped. */
export function makeWater(geos, k) {
  const C = (c) => ({ value: new THREE.Color(c) });
  const uniforms = {
    time: clock,
    boat: { value: new THREE.Vector4() },
    mirror: { value: null },
    tm: { value: new THREE.Matrix4() },
    has: { value: 1 },
    deep: C(k.water[0]),
    mid: C(k.water[1]),
    bed: C(k.water[3]),
    sunC: C(k.sun[2]),
    sun: { value: sunDir(k.sun) },
    low: C(k.sky[2]),
    fogC: C(k.fog),
    glit: { value: k.snow ? 0.7 : 1.5 },
  };
  const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader:
        'attribute float aD;varying float d;varying vec3 w;varying vec4 r;uniform mat4 tm;void main(){d=aD;w=position;r=tm*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: `varying float d;varying vec3 w;varying vec4 r;uniform float time,has,glit;uniform vec4 boat;uniform sampler2D mirror;uniform vec3 deep,mid,bed,sunC,sun,low,fogC;${N2}
    float wave(vec2 p){return n2(vec2(p.x*.5,p.y*.85-time*.9))*.55+n2(vec2(p.x*1.5+time*.5,p.y*2.3-time*1.3))*.28+n2(p*4.2+vec2(-time*.7,-time*1.6))*.12;}
    void main(){vec2 p=w.xz;vec3 v=cameraPosition-w;float l=length(v);v/=l;
      vec2 q=vec2(p.x-boat.x-(p.y-boat.y)*boat.z,p.y-boat.y);float arm=abs(q.x)-.42-max(q.y+1.6,0.)*.27;float trail=smoothstep(-2.4,-1.4,q.y)*smoothstep(17.,2.,q.y);float ripple=exp(-abs(arm)*2.6)*trail*boat.w;
      float e=.12,a=wave(p);vec2 g=vec2(wave(p+vec2(e,0.))-a,wave(p+vec2(0.,e))-a)/e;g+=ripple*sin(arm*7.-time*3.)*.5;float far_=smoothstep(8.,75.,l);vec3 n=normalize(vec3(-g.x*mix(.34,.12,far_),1.,-g.y*mix(.34,.12,far_)));
      float fr=.05+.95*pow(1.-max(dot(v,n),0.),3.6);
      vec2 uv=r.xy/r.w+n.xz*mix(.09,.035,far_);vec3 ref=mix(low,texture2D(mirror,clamp(uv,.002,.998)).rgb,has);
      float sh=smoothstep(3.6,.0,d+a*.7);float ca=smoothstep(.12,.0,abs(n2(p*1.6+time*.35)-n2(p*1.9-time*.3)))*.35;
      vec3 c=mix(deep,mid,smoothstep(.28,.72,a)*.55+far_*.2);c=mix(c,bed*(1.+ca),sh*.62);c=mix(c,ref,clamp(fr*1.08+.06,0.,.93));
      vec3 hv=normalize(v+sun);float sp=pow(max(dot(n,hv),0.),mix(520.,190.,far_));c+=sunC*step(.28,sp)*glit*(.5+sp);
      float edge=.10+.13*sin(time*1.2+p.y*.55+p.x*.2)+n2(p*1.9+time*.2)*.34;float foam=smoothstep(edge+.07,edge,d)*smoothstep(.22,.5,n2(p*1.3+vec2(time*.25,0.)));foam=max(foam,smoothstep(.09,.0,abs(d-edge-.42-n2(p*.8)*.35))*.45*step(.42,n2(p*2.6-time*.3)));
      float wk=smoothstep(.24,.0,abs(arm+(n2(p*1.7)-.5)*.5)-.015*q.y)*trail*smoothstep(.36+q.y*.03,.5+q.y*.03,n2(p*vec2(4.2,2.6)+time*.5));wk=max(wk,step(abs(q.x),.42)*smoothstep(7.,1.4,q.y)*step(1.6,q.y)*step(.6,n2(p*4.+vec2(0.,time*2.))));
      c=mix(c,mix(vec3(1.),low,.25),max(foam*.62,wk*boat.w*.55));c=mix(c,fogC,smoothstep(${FOG[0]}.,${FOG[1]}.,l));gl_FragColor=vec4(c,1.);}`,
    }),
    group = new THREE.Group();
  for (const geo of geos) {
    const m = new THREE.Mesh(geo, mat);
    m.renderOrder = 8; // after the land and the boats that cover it
    group.add(m);
  }
  return { group, uniforms };
}

/* ---------- drawing: mirror, scene, glow and light shafts, then the finished pixels ---------- */
const RAYS = LITE ? 12 : 22,
  AO = LITE ? 4 : 8;
export function makeView(canvas) {
  let gl;
  try {
    gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = THREE.PCFShadowMap;
  gl.setPixelRatio(1);
  gl.info.autoReset = false;
  const half = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const rt = new THREE.WebGLRenderTarget(4, 4, { ...half, depthTexture: new THREE.DepthTexture(4, 4) }),
    rr = new THREE.WebGLRenderTarget(4, 4, half),
    g1 = new THREE.WebGLRenderTarget(4, 4, { ...half, depthBuffer: false }),
    g2 = new THREE.WebGLRenderTarget(4, 4, { ...half, depthBuffer: false });
  const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 260);
  camera.layers.enable(1);
  const virt = new THREE.PerspectiveCamera();
  const T = (v) => ({ value: v });
  const vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const qc = new THREE.Camera();
  const pass = (uniforms, fragmentShader) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: vs, fragmentShader }),
    );
    m.frustumCulled = false;
    const s = new THREE.Scene();
    s.add(m);
    return {
      u: uniforms,
      run(to) {
        gl.setRenderTarget(to);
        gl.render(s, qc);
      },
    };
  };
  const pick = pass(
    { t: T(rt.texture), d: T(rt.depthTexture), sun: T(new THREE.Vector3()), tint: T(new THREE.Color()) },
    `varying vec2 u;uniform sampler2D t,d;uniform vec3 sun,tint;
    void main(){vec3 c=texture2D(t,u).rgb;float l=max(c.r,max(c.g,c.b));vec3 o=c*smoothstep(.95,1.9,l)*.55;vec2 st=(sun.xy-u)/${RAYS}.;vec2 p=u;float a=0.,w=1.;for(int i=0;i<${RAYS};i++){p+=st;vec2 q=clamp(p,0.,1.);a+=step(.99999,texture2D(d,q).x)*w*smoothstep(.62,.0,length((q-sun.xy)*vec2(1.6,1.)));w*=.95;}
    o+=tint*a/${RAYS}.*sun.z;gl_FragColor=vec4(o,1.);}`,
  );
  const blur = pass(
    { t: T(null), s: T(new THREE.Vector2()) },
    'varying vec2 u;uniform sampler2D t;uniform vec2 s;void main(){vec3 c=texture2D(t,u).rgb*.2;for(int i=1;i<6;i++){float w=.2*exp(-float(i*i)/9.);c+=(texture2D(t,u+s*float(i)).rgb+texture2D(t,u-s*float(i)).rgb)*w;}gl_FragColor=vec4(c/1.12,1.);}',
  );
  const fin = pass(
    { t: T(rt.texture), d: T(rt.depthTexture), g: T(g1.texture), px: T(new THREE.Vector2()), warm: T(new THREE.Color()) },
    `varying vec2 u;uniform sampler2D t,d,g;uniform vec2 px;uniform vec3 warm;float Z(vec2 p){float z=texture2D(d,p).x;return 130./(260.-z*259.5);}
    void main(){vec3 c=texture2D(t,u).rgb;float z=Z(u);ivec2 q=ivec2(gl_FragCoord.xy)&3;int k=q.x+q.y*4;float b[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);float by=(b[k]+.5)/16.;
      float e=max(max(Z(u+vec2(px.x,0.)),Z(u-vec2(px.x,0.))),max(Z(u+vec2(0.,px.y)),Z(u-vec2(0.,px.y))))-z;c*=1.-.34*step(.5+z*.06,e)*smoothstep(48.,12.,z);
      if(z<90.){float oc=0.;float ra=min(26.,150./z);for(int i=0;i<${AO};i++){float an=(float(i)+by)*${(6.283 / AO).toFixed(3)};vec2 o=vec2(cos(an),sin(an))*(.35+.65*fract(float(i)*.618+by))*ra*px;float dz=z-Z(u+o);oc+=smoothstep(.06,.35,dz)*smoothstep(2.6,.7,dz);}c*=1.-${(0.6 / AO).toFixed(3)}*oc*smoothstep(90.,40.,z);}
      c+=texture2D(g,u).rgb;c*=.98;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=mix(12.92*c,1.055*pow(max(c,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,c));
      float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.14);c+=warm*(1.-l)*.05;vec2 v=u-.5;c*=1.-dot(v,v)*.34;c=floor(c*30.+by)/30.;gl_FragColor=vec4(c,1.);}`,
  );
  let w = 4,
    h = 4,
    cw = 4,
    ch = 4,
    level = 0,
    tick = 0,
    seen = null;
  const pace = makePace(),
    kept = new Set();
  const sp = new THREE.Vector3(),
    bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  const apply = () => {
    const p = (LITE ? 1.35 : cw < 600 ? 1.2 : Math.max(1.35, ch / 520)) * [1, 1.3, 1.6, 2][level];
    w = Math.ceil(cw / p);
    h = Math.ceil(ch / p);
    gl.setSize(w, h, false);
    rt.setSize(w, h);
    rr.setSize((w / (LITE ? 2.6 : 2)) | 0, (h / (LITE ? 2.6 : 2)) | 0);
    g1.setSize(w >> 2, h >> 2);
    g2.setSize(w >> 2, h >> 2);
    fin.u.px.value.set(1 / w, 1 / h);
    camera.aspect = cw / ch;
    camera.fov = cw < ch ? 62 : 48;
  };
  return {
    camera,
    gl,
    get level() {
      return level;
    },
    get px() {
      return [w, h];
    },
    size(a, b) {
      cw = a;
      ch = b;
      apply();
    },
    /** Steps the detail down on devices that cannot keep up. */
    watch(ms) {
      const to = pace.feed(ms);
      if (to === level) return;
      level = to;
      quality.plants = [1, 0.6, 0.35, 0.15][level];
      apply();
    },
    /** True when a material holds a drawing program no other kept material has. It is then not thrown away with its stretch, so the next stop does not have to build the program again. */
    keep(m) {
      const fresh = [...(gl.properties.get(m).programs?.keys() ?? [])].filter((k) => !kept.has(k));
      fresh.forEach((k) => kept.add(k));
      return fresh.length > 0;
    },
    /** lift and slide: how far up and to the left the picture moves to make room for a card, as shares of the screen. */
    draw(R, lift, aim, slide = 0) {
      gl.info.reset();
      if (lift > 0.002 || slide > 0.002) camera.setViewOffset(w, h, Math.round(w * slide), Math.round(h * lift), w, h);
      else camera.clearViewOffset();
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      gl.shadowMap.autoUpdate = false;
      const fresh = R !== seen;
      seen = R;
      tick++;
      if (fresh || tick % (LITE || level > 1 ? 4 : 2) === 0) gl.shadowMap.needsUpdate = true;
      const mirror = level < 3 && (fresh || !LITE || tick % 2 === 1);
      const U = R.water;
      U.has.value = level < 3 ? 1 : 0;
      if (mirror) {
        virt.position.set(camera.position.x, -camera.position.y, camera.position.z);
        virt.up.set(0, -1, 0);
        virt.lookAt(aim.x, -aim.y, aim.z);
        virt.updateMatrixWorld();
        virt.projectionMatrix.copy(camera.projectionMatrix);
        virt.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
        U.tm.value.copy(bias).multiply(virt.projectionMatrix).multiply(virt.matrixWorldInverse);
        U.mirror.value = rr.texture;
        R.waterMesh.visible = false;
        gl.setRenderTarget(rr);
        gl.render(R.scene, virt);
        R.waterMesh.visible = true;
      }
      gl.setRenderTarget(rt);
      gl.render(R.scene, camera);
      sp.copy(R.sunD).multiplyScalar(150).add(camera.position).project(camera);
      const ahead = R.sunD.clone().applyMatrix4(new THREE.Matrix4().extractRotation(camera.matrixWorldInverse)).z < -0.05;
      const off = Math.max(Math.abs(sp.x), Math.abs(sp.y));
      pick.u.sun.value.set(sp.x / 2 + 0.5, sp.y / 2 + 0.5, ahead ? R.shafts * Math.max(0, Math.min(1, 1.9 - off)) : 0);
      pick.u.tint.value.set(R.sun3[2]);
      fin.u.warm.value.set(R.lift);
      pick.run(g1);
      blur.u.t.value = g1.texture;
      blur.u.s.value.set(1.2 / (w >> 2), 0);
      blur.run(g2);
      blur.u.t.value = g2.texture;
      blur.u.s.value.set(0, 1.2 / (h >> 2));
      blur.run(g1);
      fin.run(null);
    },
  };
}
