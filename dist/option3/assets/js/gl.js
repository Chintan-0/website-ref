/* MERITVERSE LIVE: a raw WebGL fragment-shader world. No libraries.
   Four procedural worlds (tech grid, business skyline, farmland hills, living cells) that blend with scroll,
   bend around the cursor and ripple on click. window.MeritGL = { setWorld, click, ok } */
(function () {
  'use strict';
  const canvas = document.getElementById('gl');
  const api = { ok: false, world: 0, target: 0, setWorld(v) { this.target = v; }, click() {} };
  window.MeritGL = api;
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) { document.documentElement.classList.add('nogl'); return; }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = innerWidth < 800;

  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uWorld; uniform vec2 uMouse; uniform vec3 uClick;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+7.1;a*=.5;}return v;}

/* WORLD 0: technology. neon perspective grid, sun, data rain */
vec3 tech(vec2 uv,float t){
  vec3 col=mix(vec3(.015,.02,.09),vec3(.12,.08,.38),smoothstep(-.1,.9,uv.y));
  float hz=-.02;
  vec2 sc=uv-vec2(0.,.16);
  float sun=smoothstep(.34,.33,length(sc));
  float bands=step(.5,fract((uv.y-hz)*22.-t*.4))*smoothstep(.12,-.2,uv.y-hz-.1);
  vec3 sunc=mix(vec3(1.,.35,.6),vec3(.45,.35,1.),smoothstep(-.1,.45,sc.y+.1));
  col+=sunc*sun*(1.-bands*.9)*.9;
  col+=vec3(.3,.3,1.)*exp(-length(sc)*3.2)*.45;
  if(uv.y<hz){
    float d=hz-uv.y;
    vec2 g=vec2(uv.x/d*.55, .32/d+t*.9);
    float gx=abs(fract(g.x)-.5), gy=abs(fract(g.y)-.5);
    float line=max(smoothstep(.46,.5,gx),smoothstep(.46,.5,gy));
    float fade=clamp(d*4.,0.,1.);
    col=mix(col*.5,vec3(.02,.03,.12),.5);
    col+=vec3(.2,.45,1.)*line*fade*1.5+vec3(.5,.3,1.)*line*fade*.4*sin(t+g.y);
  }
  // data rain
  for(int i=0;i<3;i++){
    float k=float(i)+1.;
    vec2 q=vec2(uv.x*(9.+k*6.),uv.y*1.2+t*(.25+k*.12));
    float id=floor(q.x), f=fract(q.y*(1.+hash(vec2(id,k))*2.));
    float s=smoothstep(.0,.04,.5-abs(fract(q.x)-.5))*pow(1.-f,6.)*step(.7,hash(vec2(id,k+3.)));
    col+=vec3(.3,.55,1.)*s*(.5/k)*step(hz,uv.y);
  }
  return col;
}

/* WORLD 1: professional. layered skyline at dusk, lit windows */
vec3 pro(vec2 uv,float t){
  vec3 col=mix(vec3(.55,.18,.12),vec3(.07,.04,.16),smoothstep(-.3,.95,uv.y));
  col+=vec3(1.,.55,.25)*exp(-length(uv-vec2(.25,-.02))*3.)*.7;
  float sun=smoothstep(.26,.25,length(uv-vec2(.25,.0)));
  col=mix(col,vec3(1.,.78,.45),sun*.9);
  for(int l=0;l<4;l++){
    float fl=float(l);
    float sc=3.+fl*2.6;
    float x=uv.x*sc+t*.05*(fl+1.)+fl*7.;
    float id=floor(x);
    float h=.05+hash(vec2(id,fl))*(.34+fl*.03)-fl*.07-.28+.28;
    float top=-.45+fl*.1+h*(1.+.4*hash(vec2(id+3.,fl)));
    float bw=smoothstep(.03,.0,abs(fract(x)-.5)-.44);
    float inside=step(uv.y,top)*bw;
    vec3 bc=mix(vec3(.2,.07,.12),vec3(.05,.03,.1),fl/3.);
    // windows
    vec2 w=vec2(fract(x)*6.,uv.y*(40.-fl*5.));
    float lit=step(.62,hash(floor(w)+id*3.+floor(t*.3+fl)))*step(.2,fract(w.x))*step(.2,fract(w.y))*step(fract(w.x),.8)*step(fract(w.y),.8);
    bc+=vec3(1.,.7,.35)*lit*.9*(1.-fl*.2);
    col=mix(col,bc,inside);
  }
  return col;
}

/* WORLD 2: agriculture. glowing contour hills, crop rows, fireflies */
vec3 agri(vec2 uv,float t){
  vec3 col=mix(vec3(.02,.12,.12),vec3(.01,.05,.09),smoothstep(-.2,.9,uv.y));
  col+=vec3(.2,.9,.55)*exp(-length(uv-vec2(-.3,.25))*2.4)*.35;
  for(int l=0;l<5;l++){
    float fl=float(l);
    float y=-.38+fl*.13+.09*sin(uv.x*(1.2+fl*.5)+fl*2.+t*.12)+.05*fbm(vec2(uv.x*(1.5+fl),fl*4.+t*.04));
    float m=smoothstep(.004,-.004,uv.y-y);
    vec3 hc=mix(vec3(.04,.38,.24),vec3(.01,.1,.12),fl/4.);
    float rows=0.;
    if(l==0){float d=max(y-uv.y,.02);rows=smoothstep(.42,.5,abs(fract((uv.x*.9)/(d*1.6+.25)*1.4)-.5))*.55;hc+=vec3(.2,.85,.45)*rows*.5;}
    float rim=smoothstep(.02,0.,abs(uv.y-y))*.8;
    col=mix(col,hc,m);
    col+=vec3(.3,1.,.6)*rim*(.6-fl*.09);
  }
  // fireflies
  for(int i=0;i<2;i++){
    vec2 q=uv*(7.+float(i)*5.);
    vec2 id=floor(q);vec2 f=fract(q)-.5;
    vec2 o=vec2(hash(id),hash(id+9.))-.5;
    o+=.25*vec2(sin(t*(.6+hash(id))),cos(t*(.5+hash(id+3.))));
    float d=length(f-o*.7);
    col+=vec3(.7,1.,.5)*smoothstep(.06,0.,d)*step(.78,hash(id+float(i)))*(.6+.4*sin(t*2.+hash(id)*6.));
  }
  return col;
}

/* WORLD 3: biomedical. drifting cells (metaballs) over a caustic plasma */
vec3 bio(vec2 uv,float t){
  float pl=fbm(uv*2.2+vec2(t*.05,-t*.04));
  vec3 col=mix(vec3(.0,.07,.12),vec3(.02,.2,.25),pl);
  col+=vec3(.1,.7,.7)*pow(fbm(uv*5.+t*.1),3.)*.5;
  float f=0.;
  for(int i=0;i<9;i++){
    float k=float(i);
    vec2 c=vec2(sin(t*.18+k*2.1)*.9+sin(t*.07+k)*.25,cos(t*.15+k*1.7)*.5+cos(t*.1+k*3.)*.2);
    float r=.07+.05*hash(vec2(k,1.));
    f+=r*r/(dot(uv-c,uv-c)+.0006);
  }
  float body=smoothstep(.9,1.05,f);
  float mem=smoothstep(.75,1.,f)-smoothstep(1.,1.5,f);
  col=mix(col,vec3(.08,.45,.5)*(.7+.5*fbm(uv*9.+t*.2)),body*.75);
  col+=vec3(.35,1.,.95)*mem*.9;
  col+=vec3(.6,.4,1.)*smoothstep(1.9,2.6,f)*.5;
  return col;
}

void main(){
  vec2 frag=gl_FragCoord.xy;
  vec2 uv=(frag-.5*uRes)/uRes.y;
  float t=uTime;
  // cursor lens + click shockwave
  vec2 m=(uMouse*uRes-.5*uRes)/uRes.y;
  vec2 dm=uv-m; float dl=length(dm);
  uv+=normalize(dm+1e-5)*.035*sin(dl*26.-t*3.)*exp(-dl*4.5);
  vec2 dc=uv-(uClick.xy*uRes-.5*uRes)/uRes.y; float cl=length(dc); float ct=uClick.z;
  float ring=exp(-pow((cl-ct*.9)*14.,2.))*exp(-ct*2.2);
  uv+=normalize(dc+1e-5)*ring*.06;
  vec3 col=vec3(0.);
  float w0=clamp(1.-abs(uWorld-0.),0.,1.),w1=clamp(1.-abs(uWorld-1.),0.,1.),w2=clamp(1.-abs(uWorld-2.),0.,1.),w3=clamp(1.-abs(uWorld-3.),0.,1.);
  if(w0>.003)col+=tech(uv,t)*w0;
  if(w1>.003)col+=pro(uv,t)*w1;
  if(w2>.003)col+=agri(uv,t)*w2;
  if(w3>.003)col+=bio(uv,t)*w3;
  col+=ring*.35+exp(-dl*6.)*.06;
  // film: vignette, scanlines, grain
  vec2 q=frag/uRes;
  col*=.6+.4*pow(16.*q.x*q.y*(1.-q.x)*(1.-q.y),.25);
  col*=.96+.04*sin(frag.y*1.5);
  col+=(hash(frag+t)-.5)*.035;
  gl_FragColor=vec4(col,1.);
}`;

  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; }
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) { document.documentElement.classList.add('nogl'); return; }
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { document.documentElement.classList.add('nogl'); return; }
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uRes', 'uTime', 'uWorld', 'uMouse', 'uClick'].forEach((n) => (U[n] = gl.getUniformLocation(pr, n)));

  let scale = small ? 0.42 : 0.6, W = 1, H = 1;
  function size() { W = Math.max(2, Math.round(innerWidth * scale)); H = Math.max(2, Math.round(innerHeight * scale)); canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); }
  size(); addEventListener('resize', size);

  const st = { mx: 0.7, my: 0.5, tx: 0.7, ty: 0.5, cx: 0.5, cy: 0.5, ct: 9, t0: performance.now() };
  addEventListener('pointermove', (e) => { st.tx = e.clientX / innerWidth; st.ty = 1 - e.clientY / innerHeight; }, { passive: true });
  api.click = (x, y) => { st.cx = x / innerWidth; st.cy = 1 - y / innerHeight; st.ct = 0; };
  addEventListener('pointerdown', (e) => api.click(e.clientX, e.clientY), { passive: true });

  // adaptive resolution: drop the scale if frames run slow
  let last = performance.now(), slow = 0, vis = true;
  document.addEventListener('visibilitychange', () => { vis = !document.hidden; if (vis) { last = performance.now(); requestAnimationFrame(frame); } });
  function frame(now) {
    if (!vis) return;
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (dt > 0.034) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 40 && scale > 0.3) { scale *= 0.8; slow = 0; size(); }
    st.mx += (st.tx - st.mx) * 0.08; st.my += (st.ty - st.my) * 0.08; st.ct += dt;
    api.world += (api.target - api.world) * Math.min(1, dt * 4);
    gl.uniform2f(U.uRes, W, H); gl.uniform1f(U.uTime, reduce ? 3 : (now - st.t0) / 1000);
    gl.uniform1f(U.uWorld, api.world); gl.uniform2f(U.uMouse, st.mx, st.my); gl.uniform3f(U.uClick, st.cx, st.cy, st.ct);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduce) requestAnimationFrame(frame);
  }
  api.ok = true; document.documentElement.classList.add('gl-ok');
  requestAnimationFrame(frame);
  if (reduce) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
})();
