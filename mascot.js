/* The Crazy Curry mascot comes alive: one picture, bent by the graphics card (WebGL2).
   Waves and hops on hover, tap, or when its section's button is hovered. Breathes when on screen.
   No WebGL, opened as a plain file, or "reduce motion" on: the normal picture stays (CSS gives it a small wiggle). */
(() => {
  const N = 1254, PAD = 150, CELLS = 56;                       // picture size, room around it for the wave, mesh size
  const VS = `#version 300 es
  in vec2 p0; uniform float armL, armR, hand, comb, head, lean, hop, sq, hem; out vec2 uv;
  float up(float a, float b, float x) { return smoothstep(a, b, x); }
  vec2 turn(vec2 p, vec2 o, float a) { float c = cos(a), s = sin(a); p -= o; return o + vec2(c*p.x - s*p.y, s*p.x + c*p.y); }
  void main() {
    vec2 p = p0; uv = p0 / ${N}.; float x = p0.x, y = p0.y, low = 1. - up(700., 775., y), seam = up(490., 560., y);
    float wl = (1. - up(290., 400., x)) * low * max(seam, 1. - up(255., 310., x));
    float wr = up(852., 962., x) * low * max(seam, up(942., 997., x));
    p = turn(p, vec2(640., 175.), comb * (1. - up(40., 175., y)) * up(400., 450., x) * (1. - up(840., 890., x)));
    p = turn(p, vec2(627., 660.), head * (1. - up(470., 680., y)) * up(290., 372., x) * (1. - up(880., 962., x)));
    p = turn(p, vec2(225., 600.), -hand * .4 * (1. - up(150., 245., x)) * wl);
    p = turn(p, vec2(1027., 600.), hand * up(1007., 1102., x) * wr);
    p = turn(p, vec2(385., 640.), armL * wl); p = turn(p, vec2(867., 640.), -armR * wr);
    p.x += hem * up(780., 1070., y) * (1. - up(1096., 1120., y));
    float k = clamp((1238. - p.y) / 1200., 0., 1.);
    p.x = 627. + (p.x - 627.) * (1. - sq * .7) + lean * k * k;
    p.y = 1238. + (p.y - 1238.) * (1. + sq) - hop;
    gl_Position = vec4((p + ${PAD}.) / ${N + 2 * PAD}. * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
  }`;
  const FS = `#version 300 es
  precision highp float; in vec2 uv; uniform sampler2D t; uniform float shine; out vec4 o;
  void main() {
    o = texture(t, uv); vec2 q = uv * ${N}.;
    float lens = max(1. - smoothstep(70., 75., distance(q, vec2(525., 379.))), 1. - smoothstep(70., 75., distance(q, vec2(734., 379.))));
    float d = q.x + q.y * .5 - shine, band = smoothstep(-34., -22., d) * (1. - smoothstep(22., 34., d)) + .7 * smoothstep(46., 52., d) * (1. - smoothstep(60., 66., d));
    o.rgb += lens * band * .55 * o.a;
  }`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  function start(box) {
    const img = box.querySelector('img'), cv = document.createElement('canvas');
    const gl = cv.getContext('webgl2', { premultipliedAlpha: true, antialias: true });
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch { return; }   // opened as a plain file
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE);
    const v = [], ix = [], step = N / CELLS;
    for (let j = 0; j <= CELLS; j++) for (let i = 0; i <= CELLS; i++) v.push(i * step, j * step);
    for (let j = 0; j < CELLS; j++) for (let i = 0; i < CELLS; i++) { const a = j * (CELLS + 1) + i, b = a + CELLS + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p0'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // Every moving part is a spring: [stiffness, damping]
    const S = { armL: [90, 9], armR: [110, 10], hand: [160, 12], comb: [120, 6], head: [70, 10], lean: [60, 9], hop: [260, 15], sq: [240, 11], hem: [70, 6] };
    const at = {}, sp = {}, u = {};
    for (const k in S) { at[k] = sp[k] = 0; u[k] = gl.getUniformLocation(pr, k); }
    u.shine = gl.getUniformLocation(pr, 'shine');
    let over = false, until = 0, began = -9, mx = 0, seen = false, raf = 0, last = 0;

    const go = secs => { const t = performance.now() / 1000; if (t > until && !over || t - began > 1.2) { began = t; sp.sq -= 1.7; } until = Math.max(until, t + secs); };
    function frame(ms) {
      raf = seen ? requestAnimationFrame(frame) : 0;
      const t = ms / 1000; let dt = Math.min(.05, t - last || .016); last = t;
      const on = over || t < until, e = t - began, jump = on && e > .14 && e < .4 ? 1 : 0, breathe = Math.sin(t * 2.1);
      const to = {
        armR: on ? .4 + .1 * Math.sin(t * 10) : .03 * breathe, hand: on ? .36 * Math.sin(t * 10 - .9) : 0,
        armL: on ? .16 + .07 * Math.sin(t * 5) : .03 * breathe, head: (on ? .035 * Math.sin(t * 5) : 0) + mx * .05,
        lean: (on ? -16 + 9 * Math.sin(t * 5) : 5 * Math.sin(t * 1.05)) + mx * 22, hop: jump * 95, sq: on ? .008 * Math.sin(t * 10) : .007 * breathe,
      };
      to.comb = -sp.lean * .0014 - sp.hop * .00022; to.hem = -sp.lean * .1;
      for (let n = 0; n < 2; n++) for (const k in S) { const h = dt / 2; sp[k] += ((to[k] - at[k]) * S[k][0] - sp[k] * S[k][1]) * h; at[k] += sp[k] * h; }
      if (at.hop < 0) { at.hop = 0; if (sp.hop < -150) sp.sq += sp.hop * .0018; sp.hop = 0; }
      const w = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (w && cv.width !== w) cv.width = cv.height = w;
      gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      for (const k in S) gl.uniform1f(u[k], at[k]);
      gl.uniform1f(u.shine, on ? 520 + Math.min(e, 1.4) * 520 : -999);
      gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0);
      box.classList.add('live');
    }

    cv.setAttribute('aria-hidden', 'true'); box.append(cv);
    cv.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); seen = false; box.classList.remove('live'); cv.remove(); });
    box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { go(1.2); over = true; } });
    box.addEventListener('pointerleave', () => { over = false; mx = 0; });
    box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const r = box.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; } });
    box.addEventListener('click', () => { began = -9; go(2.4); });
    box.closest('section')?.querySelectorAll('.btn').forEach(b => { b.addEventListener('pointerenter', () => go(1.8)); b.addEventListener('focus', () => go(1.8)); });
    let hello = false;
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting; if (seen && !raf) { last = 0; raf = requestAnimationFrame(frame); }
      if (e.intersectionRatio > .6 && !hello) { hello = true; go(2.2); }                    // one hello when it first comes into view
    }, { threshold: [0, .61] }).observe(box);
    box.mascot = { at, go };
  }

  document.querySelectorAll('[data-mascot]').forEach(async box => {
    if (calm.matches) return;
    const img = box.querySelector('img'); img.loading = 'eager';
    if (!(img.complete && img.naturalWidth)) await new Promise(ok => img.addEventListener('load', ok, { once: true }));   // slow connection: wait for the picture
    start(box);
  });
})();
