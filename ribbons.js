// The light curves and 3D mark are drawn from scratch. Night mode adapts
// the original portfolio's Ribbon Glow (https://www.originkit.dev/components/ribbon-glow).
(() => {
  "use strict";
  const desktop = document.querySelector(".desktop");
  const background = desktop.querySelector(".ribbons");
  const mark = desktop.querySelector(".monogram");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const themeSwitch = desktop.querySelector(".theme-switch");
  let dark = new URLSearchParams(location.search).get("theme") === "night";

  const vertex = `#version 300 es
    void main() {
      vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
      gl_Position = vec4(p, 0., 1.);
    }`;

  const shared = `#version 300 es
    precision highp float;
    uniform vec2 resolution, mouse, velocity;
    uniform float t, influence, hover;
    uniform bool night;
    out vec4 pixel;
    mat2 rot(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
    float grain(vec2 p) { return fract(52.982 * fract(dot(p,vec2(.06711,.005837)))); }
    float sq(float x) { return x*x; }
  `;

  const silk = shared + `
    // Ribbon Glow, adapted from the previous site's light.js. Accumulate the
    // blue and violet weights separately and shade at a smaller resolution.
    vec3 glow(vec2 pos,vec2 uv) {
      float phase = t*.44 + 12.;
      float breath = (-sin(t*.662) + sin(t*.44 + 1.))*.25 + .5;
      vec2 u = rot(.60) * ((-pos - vec2(-.62,.24)) * (1.05-breath*.085));
      mat2 fold = mat2(cos(2.13),sin(2.13),-.963,cos(2.13))*.953;
      vec2 beams = vec2(0.);
      for (float i=1.; i<=84.; i++) {
        u.x -= sin(u.y*.42 + phase + i*.007)*.13;
        u.y -= sin(u.x*2.4 - phase + i*.02)*.027;
        u = fold * u;
        vec2 q = (u-vec2(.36+breath*.1,0.))*vec2(2.1,.17);
        float r = length(u);
        float k = sin(i*.16 + phase*1.2 + r*2.)*.5 + .5;
        beams += vec2(1.-k,k)*(.62+.5*k)*exp2(-r*.37)/(dot(q,q)+.0019);
      }
      vec3 c = (vec3(.14,.79,1.)*beams.x + vec3(.43,.29,1.)*beams.y)*.00130*(.25+breath*.40);
      c = c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
      vec3 base = vec3(.034,.047,.096);
      float shade = smoothstep(.10,.43,length((uv-vec2(.5,.46))*vec2(.70,1.)));
      return base+(1.-base)*c*mix(.17,1.,shade);
    }

    // The soft folds and the bright edges travel at different speeds.
    vec3 fold(vec3 base, float d, float u, float phase, vec3 blue, vec3 violet) {
      float light = .5 + .5*sin(u * 7. + t*.78 + phase);
      float bend = .11 + .045*cos(phase+u*5.-t*.7);
      float pigment = smoothstep(-.02,.022,d);
      float inset = d - bend;
      vec3 ink = mix(blue, violet, light);
      vec3 edge = mix(vec3(.74,.88,1.),vec3(.99,.88,.97),light);
      vec3 c = mix(base,ink,.18*exp(-abs(d)*14.));
      vec3 face = mix(edge,ink,.92*smoothstep(-.02,bend,d));
      face = mix(face,vec3(.74,.84,1.),.86*smoothstep(.02,.23,inset));
      face += vec3(.14,.08,.05)*exp(-sq((inset-.04)*19.))*light;
      c = mix(c,face,pigment);
      c += vec3(.10,.095,.07)*exp(-abs(d)*190.);
      c += vec3(.18,.15,.1)*exp(-abs(inset)*92.)*light;
      return c;
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / resolution;
      vec2 aspect = vec2(resolution.x/resolution.y,1.);
      vec2 delta = (uv - mouse) * aspect;
      float radius = clamp(aspect.x * .46,.23,.38);
      float w = influence * exp(-dot(delta,delta)/sq(radius));
      vec2 p = uv + (rot(w * .86) * delta - delta - .17 * w * velocity) / aspect;
      if (night) {
        pixel = vec4(glow((p-.5)*vec2(max(.92,aspect.x),1.),uv),1.);
        return;
      }
      float x = p.x;
      float y = p.y;
      float a = sin(t*.63);
      float b = cos(t*.48);
      float drift = sin(5.*x + t*.55);
      vec3 sky = mix(vec3(.84,.9,1.),vec3(.94,.965,1.),smoothstep(.1,.73,y));
      sky = mix(sky,vec3(.64,.79,1.),.85*smoothstep(.03,.94,x)*smoothstep(.51,1.1,y));
      sky = mix(sky,vec3(.87,.83,1.),.72 * exp(-9.*dot(p-vec2(.09,.48),p-vec2(.09,.48))));
      // A sweep enters at the upper left and curves out of frame.
      float upper = .66 + x*.44 + sq(x)*.68 + .053*a + .062*sin(6.7*x-t*.61);
      vec3 c = fold(sky,y-upper,x,1.,vec3(.30,.59,1.),vec3(.60,.54,1.));
      float ridge = upper + .122 + .065*sin(6.2*x + t*.50);
      c = fold(c,y-ridge,x,2.4,vec3(.55,.75,1.),vec3(.79,.80,1.));
      // Silhouettes form a valley under the name, even on a portrait screen.
      float lower = .238 + 1.06*sq(x-.42) + .065*drift + .046*b;
      lower += .108*smoothstep(.58,1.,x)*sin(3.2*x + t*.88);
      c = fold(c,lower-y,x,1.8,vec3(.23,.48,.99),vec3(.52,.46,.99));
      float near = .16 + .34*sq(x-.66) + .085*sin(5.5*x - .57*t+.6) + .04*a;
      c = fold(c,near-y,x,3.8,vec3(.24,.57,1.),vec3(.63,.60,1.));
      float front = .02 + .36*sq(x-.15)+.04*sin(x*9.+t*.84);
      c = fold(c,front-y,x,.5,vec3(.24,.47,.97),vec3(.47,.67,1.));
      float center = 1.-smoothstep(.10,.40,length((uv-vec2(.5,.47))*vec2(.77,1.)));
      c = mix(c,sky,center*.80);
      pixel = vec4(c + (grain(gl_FragCoord.xy)-.5)*.013,1.);
    }`;

  // A rounded eight-arm sculpture with a twist along each arm. Distance
  // sampling gives the surface normal in camera space at each pixel.
  const sculpture = shared + `
    const float stepAngle = .7853981634;
    mat3 pose;
    float spoke(vec3 p) {
      float r = clamp(p.x/.635,0.,1.);
      p.yz = rot((.82 + .16*sin(.7*t))*smoothstep(.48,1.,r))*p.yz;
      p.x -= clamp(p.x,0.,.635);
      return length(p * vec3(1.,.92,1.22)) - (.139 + .040*r);
    }
    float surface(vec3 p) {
      p = pose*p;
      float radius = length(p.xy);
      float angle = atan(p.y,p.x + .000001);
      p.xy = rot(-floor(angle/stepAngle)*stepAngle)*p.xy;
      float d = spoke(p), other = spoke(vec3(rot(-stepAngle)*p.xy,p.z));
      float blend = max(.13 - abs(d-other),0.);
      float arms = min(d,other) - blend*blend/.52;
      float hub = abs(p.z)*1.22-.21+radius*radius*.5;
      return .68 * mix(hub,arms,smoothstep(.10,.37,radius));
    }
    vec3 normal(vec3 p) {
      vec2 e = vec2(.003,0.);
      return normalize(vec3(
        surface(p+e.xyy)-surface(p-e.xyy),
        surface(p+e.yxy)-surface(p-e.yxy),
        surface(p+e.yyx)-surface(p-e.yyx)));
    }
    void main() {
      vec2 uv = (gl_FragCoord.xy*2.-resolution)/resolution.y;
      float turn = .19 + .092*t + .50*hover + .075*sin(.59*t);
      float pitch = .23*sin(.86*t+.74) + .55*(mouse.y-.5)*influence + .25*hover;
      float yaw = -.31*cos(.57*t) - .65*(mouse.x-.5)*influence;
      pose = mat3(1.);
      pose[0].xz = rot(yaw)*pose[0].xz;
      pose[2].xz = rot(yaw)*pose[2].xz;
      for(int i=0;i<3;i++) {
        pose[i].yz = rot(pitch)*pose[i].yz;
        pose[i].xy = rot(turn)*pose[i].xy;
      }
      // Measure how much of a pixel is covered at the silhouette. Continue
      // past the first grazing sample to avoid a flickering one-bit outline.
      vec3 ray = vec3(uv*.93,1.02);
      if (dot(ray.xy,ray.xy)>.84) {pixel = vec4(0.);return;}
      float edge = 1.6/resolution.y;
      float closest = 1.;
      float previous = 1.;
      float stepZ = 0.;
      float depth = ray.z;
      for (int i=0;i<48;i++) {
        float d = surface(ray);
        if (d<closest) {
          if (closest>=0.) {
            depth = ray.z;
            if (d<0.) depth += stepZ*(-d)/(previous-d);
          }
          closest = d;
        }
        if (closest < -edge || ray.z<-.94) break;
        previous = d;
        stepZ = max(.009,d);
        ray.z -= stepZ;
      }
      if (closest>=edge) {pixel=vec4(0.);return;}
      float coverage = 1.-smoothstep(-edge,edge,closest);
      vec3 p = vec3(ray.xy,depth);
      vec3 n = normal(p);
      vec3 reflection = reflect(vec3(0.,0.,-1.),n);
      float key = max(0.,dot(n,normalize(vec3(-.5,.85,.85))));
      float rim = pow(1.-clamp(n.z,0.,1.),2.);
      vec3 c = mix(vec3(.075,.094,.51),vec3(.17,.43,.98),key);
      c += vec3(.06,.095,.12)*smoothstep(-.23,.4,p.z);
      c += vec3(.17,.05,.07)*smoothstep(.0,.8,p.x-p.y);
      c += vec3(.4,.6,.87)*exp(-sq((reflection.y-.75+.33*reflection.x)*3.1))*.51;
      c += vec3(.33,.22,.52)*exp(-sq((reflection.x+.72)*6.))*smoothstep(-.6,.6,reflection.y);
      c += vec3(.37,.26,.3)*exp(-sq((reflection.y+.89)*5.));
      c = mix(c,vec3(.82,.94,1.),rim*.89);
      if (night) c = mix(c,vec3(.74,.87,1.),.14 + .3*rim);
      pixel = vec4(clamp(c,0.,1.)*coverage,coverage);
    }`;

  function createRenderer(canvas, source) {
    const gl = canvas.getContext("webgl2", {
      alpha: canvas !== background, antialias: false, depth: false, powerPreference: "low-power"
    });
    if (!gl) return null;
    const program = gl.createProgram();
    function attach(type, code) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, vertex);
    attach(gl.FRAGMENT_SHADER, source);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("WebGL", gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return null;
    }
    const uniform = key => gl.getUniformLocation(program, key);
    const sizes = uniform("resolution"), time = uniform("t"), pos = uniform("mouse");
    const drag = uniform("velocity"), weight = uniform("influence"), over = uniform("hover"), night = uniform("night");
    gl.useProgram(program);
    return () => {
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform2f(sizes,canvas.width,canvas.height);
      gl.uniform1f(time,clock);
      gl.uniform2f(pos,x,y);
      gl.uniform2f(drag,vx,vy);
      gl.uniform1f(weight,presence);
      gl.uniform1f(over,hover);
      gl.uniform1i(night,Number(dark));
      gl.drawArrays(gl.TRIANGLES,0,3);
    };
  }

  let paper, star, frame, last = 0, clock = 0;
  let x = .5, y = .5, mx = x, my = y, vx = 0, vy = 0;
  let inside = false, presence = 0, hover = 0;

  function resize() {
    const w = innerWidth, h = innerHeight;
    const density = Math.min(devicePixelRatio,1.5,Math.sqrt((dark ? 158000 : 1000000) / (w*h)));
    background.width = Math.round(w*density);
    background.height = Math.round(h*density);
    const size = Math.min(Math.ceil(mark.clientWidth*Math.max(2,devicePixelRatio)),600);
    mark.lastElementChild.width = mark.lastElementChild.height = size;
    render();
  }

  function render(timestamp) {
    const now = timestamp ?? performance.now();
    cancelAnimationFrame(frame);
    if (document.hidden) return;
    const windowOpen = desktop.classList.contains("has-window");
    if (!motion.matches && (paper || star)) frame = requestAnimationFrame(render);
    const dt = last ? Math.min((now-last)/1000,.08) : 0;
    last = now;
    if (!motion.matches) {
      clock += dt;
      const smooth = 1 - Math.exp(-dt*9);
      const dx = (mx-x)*smooth, dy = (my-y)*smooth;
      vx += (Math.max(-1,Math.min(1,dx*innerWidth/innerHeight/(dt||1))) - vx)*smooth;
      vy += (Math.max(-1,Math.min(1,dy/(dt||1))) - vy)*smooth;
      x += dx;
      y += dy;
      presence += (Number(inside && !windowOpen)-presence)*smooth;
      hover += (Number(mark.matches(":hover, :focus-visible"))-hover)*smooth;
    }
    paper?.();
    if (!windowOpen || timestamp === undefined) star?.();
  }

  function initialize() {
    paper = createRenderer(background, silk);
    star = createRenderer(mark.querySelector("canvas"), sculpture);
    background.hidden = !paper;
    desktop.classList.toggle("no-gl", !paper);
    mark.classList.toggle("is-ready",!!star);
    resize();
  }
  desktop.addEventListener("pointermove", e => {
    mx = e.clientX / innerWidth;
    my = 1-e.clientY / innerHeight;
    if (presence < .02) { x = mx; y = my; }
    inside = true;
  });
  desktop.addEventListener("pointerleave", () => inside = false);
  window.addEventListener("resize", resize);
  motion.addEventListener("change", () => render());
  document.addEventListener("visibilitychange", () => render());
  for (const canvas of [background, mark.querySelector("canvas")]) {
    canvas.addEventListener("webglcontextlost", e => {
      e.preventDefault();
      if (canvas === background) {
        paper = null;
        canvas.hidden = true;
        desktop.classList.add("no-gl");
      }
      else { star = null; mark.classList.remove("is-ready"); }
    });
    canvas.addEventListener("webglcontextrestored", initialize);
  }
  function applyTheme() {
    desktop.classList.toggle("night",dark);
    themeSwitch.setAttribute("aria-pressed",String(dark));
    themeSwitch.title = dark ? "Включить светлую тему" : "Включить тёмную тему";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0a1021" : "#d7e6fb";
  }
  themeSwitch.addEventListener("click", () => {
    dark = !dark;
    applyTheme();
    resize();
  });
  applyTheme();
  initialize();
})();
