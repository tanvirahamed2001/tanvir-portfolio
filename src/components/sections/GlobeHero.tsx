import { useEffect, useRef, useState, type RefObject } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import { siteContent } from '../../data/content';
import { StarButton } from '../ui/StarButton';

interface GlobeHeroProps {
  onFpsUpdate: (fps: number) => void;
  cursorParallaxRef?: RefObject<{ x: number; y: number }>;
  onPan?: (dir: 'left' | 'center' | 'right') => void;
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_rot;
  uniform float u_mode;
  uniform vec2 u_parallax;
  uniform float u_zoom;
  uniform vec2 u_orbit;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0.0,0.0,0.0)), hash(i + vec3(1.0,0.0,0.0)), f.x),
          mix(hash(i + vec3(0.0,1.0,0.0)), hash(i + vec3(1.0,1.0,0.0)), f.x), f.y),
      mix(mix(hash(i + vec3(0.0,0.0,1.0)), hash(i + vec3(1.0,0.0,1.0)), f.x),
          mix(hash(i + vec3(0.0,1.0,1.0)), hash(i + vec3(1.0,1.0,1.0)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec3(11.3, 7.1, 4.7);
      a *= 0.5;
    }
    return v;
  }

  mat3 rotY(float a) {
    float c = cos(a); float s = sin(a);
    return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
  }

  mat3 rotX(float a) {
    float c = cos(a); float s = sin(a);
    return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

    // Orbital camera rotating around the globe with scroll & horizontal pan + subtle cursor parallax
    mat3 camOrbit = rotY(u_orbit.x) * rotX(u_orbit.y);
    vec3 ro = camOrbit * vec3(u_parallax.x * 0.22, -u_parallax.y * 0.22, u_zoom);
    vec3 rd = camOrbit * normalize(vec3(uv - u_parallax * 0.045, -1.42));

    // 3D spherical skybox starfield
    vec3 bgCol = vec3(0.015, 0.024, 0.039);
    float skyLon = atan(rd.z, rd.x);
    float skyLat = asin(clamp(rd.y, -1.0, 1.0));
    vec2 skyGrid = vec2(skyLon * 46.0, skyLat * 46.0);
    vec2 skyCell = floor(skyGrid);
    vec2 skyF = fract(skyGrid) - 0.5;
    float starSeed = hash(vec3(skyCell, 1.0));
    if (starSeed > 0.88) {
      vec2 starOffset = (vec2(hash(vec3(skyCell, 2.0)), hash(vec3(skyCell, 3.0))) - 0.5) * 0.62;
      float starDot = smoothstep(0.11, 0.0, length(skyF - starOffset));
      bgCol += vec3(0.38, 0.62, 0.95) * starDot * (0.45 + 0.55 * (starSeed - 0.88) * 8.3);
    }

    // Ray-sphere intersection (R = 1.0)
    float b = dot(ro, rd);
    float c = dot(ro, ro) - 1.0;
    float h = b * b - c;

    // Atmospheric outer glow
    float closest = length(ro + rd * (-dot(ro, rd)));
    float outerHalo = exp(-max(closest - 1.0, 0.0) * 6.5) * 0.45;
    vec3 haloCol = u_mode > 1.5 ? vec3(1.0, 0.35, 0.15) : vec3(0.15, 0.65, 1.0);
    vec3 col = bgCol + haloCol * outerHalo;

    float sphereT = 100.0;

    if (h >= 0.0) {
      sphereT = -b - sqrt(h);
      vec3 pos = ro + sphereT * rd;
      vec3 norm = normalize(pos);

      vec3 p = rotY(u_rot.y) * rotX(u_rot.x) * norm;

      float lat = asin(clamp(p.y, -1.0, 1.0));
      float lon = atan(p.z, p.x);

      // Procedural continents
      float continent = fbm(p * 2.35);
      float land = smoothstep(0.49, 0.52, continent);
      float coast = smoothstep(0.035, 0.0, abs(continent - 0.505));

      // Graticule lat/lon grid
      float latGrid = smoothstep(0.03, 0.0, abs(fract(lat * 6.0 / 3.14159265) - 0.5));
      float lonFreq = 12.0;
      float lonWidth = 0.035 / max(cos(lat), 0.2);
      float lonGrid = smoothstep(lonWidth, 0.0, abs(fract(lon * lonFreq / 6.2831853) - 0.5));
      float grid = max(latGrid, lonGrid);

      // Day/Night Terminator & Fresnel rim
      vec3 sunDir = normalize(vec3(0.85, 0.35, 0.45));
      float diff = dot(norm, sunDir);
      float terminator = smoothstep(-0.18, 0.25, diff);
      float fresnel = pow(1.0 - max(dot(norm, -rd), 0.0), 3.0);

      // Pulsing telemetry nodes on land
      float nodeNoise = hash(floor(p * 18.0));
      float pulse = 0.5 + 0.5 * sin(u_time * 3.0 + nodeNoise * 40.0);
      float nodes = step(0.955, nodeNoise) * land * pulse;

      if (u_mode < 0.5) {
        // Mode 0: Telemetry Data Globe
        vec3 ocean = vec3(0.02, 0.05, 0.10);
        vec3 landCol = vec3(0.06, 0.14, 0.24);
        vec3 surface = mix(ocean, landCol, land);
        surface *= (0.34 + 0.66 * terminator);
        surface += vec3(0.10, 0.55, 0.85) * coast * 0.55;
        surface += vec3(0.08, 0.35, 0.55) * grid * 0.22;
        surface += vec3(0.22, 0.85, 1.0) * nodes * 1.1;
        surface += vec3(0.22, 0.74, 0.98) * fresnel * 0.85;
        col = surface;
      } else if (u_mode < 1.5) {
        // Mode 1: Pure Wireframe + Coastlines
        vec3 wireCol = vec3(0.02, 0.03, 0.06);
        wireCol += vec3(0.22, 0.74, 0.98) * grid * 0.55;
        wireCol += vec3(0.20, 0.90, 0.65) * coast * 0.95;
        wireCol += vec3(0.22, 0.74, 0.98) * fresnel * 0.65;
        col = wireCol;
      } else {
        // Mode 2: Thermal / Infrared Clouds
        float clouds = fbm(p * 4.2 + vec3(u_time * 0.04, 0.0, -u_time * 0.03));
        vec3 cold = vec3(0.05, 0.08, 0.22);
        vec3 warm = vec3(0.95, 0.35, 0.12);
        vec3 hot = vec3(1.0, 0.85, 0.35);
        vec3 therm = mix(cold, warm, smoothstep(0.35, 0.65, continent));
        therm = mix(therm, hot, smoothstep(0.55, 0.8, clouds));
        therm += vec3(1.0, 0.45, 0.2) * fresnel * 0.75;
        col = therm * (0.4 + 0.6 * terminator);
      }
    }

    // Tilted Orbital Satellite Ring with Depth Occlusion
    vec3 nRing = normalize(vec3(0.22, 0.88, 0.42));
    float denom = dot(rd, nRing);
    if (abs(denom) > 0.001) {
      float tRing = -dot(ro, nRing) / denom;
      if (tRing > 0.0 && (h < 0.0 || tRing < sphereT)) {
        vec3 pRing = ro + tRing * rd;
        float rRing = length(pRing);
        float ringLine = smoothstep(0.012, 0.0, abs(rRing - 1.32));

        vec3 uAxis = normalize(cross(nRing, vec3(0.0, 0.0, 1.0)));
        vec3 vAxis = cross(nRing, uAxis);
        vec3 satPos = 1.32 * (cos(u_time * 0.75) * uAxis + sin(u_time * 0.75) * vAxis);
        float satGlow = smoothstep(0.06, 0.0, length(pRing - satPos));

        vec3 ringCol = u_mode > 1.5 ? vec3(1.0, 0.6, 0.3) : vec3(0.22, 0.82, 1.0);
        col += ringCol * ringLine * 0.38;
        col += vec3(1.0) * satGlow * 1.3;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

const SHADER_MODES = [
  { mode: 0, label: 'TELEMETRY' },
  { mode: 1, label: 'WIREFRAME' },
  { mode: 2, label: 'THERMAL' },
] as const;

export function GlobeHero({ onFpsUpdate, cursorParallaxRef, onPan }: GlobeHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(0);
  const parallaxRef = useRef(cursorParallaxRef);
  parallaxRef.current = cursorParallaxRef;
  const shouldReduceMotion = useReducedMotion();

  const [shaderMode, setShaderMode] = useState(0);
  const [coords, setCoords] = useState({ lat: '51.04', lon: '-114.07' });
  const [webglFailed, setWebglFailed] = useState(false);

  const { hero } = siteContent;

  function selectMode(mode: number) {
    setShaderMode(mode);
    modeRef.current = mode;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    function getBaseZoom() {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      if (aspect < 0.68) return 4.45;
      if (aspect < 1.05) return 3.85;
      return 3.45;
    }

    let rotX = 0.62;
    let rotY = -1.98;
    let targetRotX = 0.62;
    let targetRotY = -1.98;
    let curOrbitAz = 0;
    let curOrbitEl = 0;
    let targetOrbitAz = 0;
    let targetOrbitEl = 0;
    let curZoom = getBaseZoom();
    let targetZoom = curZoom;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    let frames = 0;
    let lastFpsTime = performance.now();
    let lastHudUpdate = 0;
    let prevRenderNow = performance.now();

    function compile(type: number, src: string): WebGLShader | null {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();

    if (!vs || !fs || !program) {
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRot = gl.getUniformLocation(program, 'u_rot');
    const uMode = gl.getUniformLocation(program, 'u_mode');
    const uParallax = gl.getUniformLocation(program, 'u_parallax');
    const uZoom = gl.getUniformLocation(program, 'u_zoom');
    const uOrbit = gl.getUniformLocation(program, 'u_orbit');

    function onScroll() {
      if (shouldReduceMotion) {
        targetOrbitAz = 0;
        targetOrbitEl = 0;
        return;
      }
      const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progY = Math.min(1, Math.max(0, window.scrollY / maxY));
      const maxX = document.documentElement.scrollWidth - window.innerWidth;
      const panNorm = maxX > 4 ? (window.scrollX / maxX - 0.5) * 2 : 0;
      targetOrbitAz = progY * Math.PI * 2.0 + panNorm * 1.35;
      targetOrbitEl = Math.sin(progY * Math.PI * 2.0) * 0.36;
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const bodyObserver = new ResizeObserver(() => onScroll());
    bodyObserver.observe(document.body);

    function resize() {
      if (!canvas || !gl) return;
      const maxDpr = window.innerWidth < 1024 ? 1.0 : 1.25;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      targetZoom = getBaseZoom();
      onScroll();
    }

    resize();
    window.addEventListener('resize', resize);

    function onPointerDown(e: PointerEvent) {
      if (!canvas || e.pointerType !== 'mouse') return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent) {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      targetRotY += dx * 0.006;
      targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX + dy * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    }

    function onPointerUp() {
      isDragging = false;
    }

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    function drawSingleFrame(now: number) {
      if (!gl || !canvas) return;
      const px = parallaxRef.current?.current?.x ?? 0;
      const py = parallaxRef.current?.current?.y ?? 0;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, now * 0.001);
      gl.uniform2f(uRot, rotX, rotY);
      gl.uniform1f(uMode, modeRef.current);
      gl.uniform2f(uParallax, px, py);
      gl.uniform1f(uZoom, curZoom);
      gl.uniform2f(uOrbit, curOrbitAz, curOrbitEl);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    drawSingleFrame(performance.now());

    function render(now: number) {
      const dt = Math.min(3, Math.max(0.25, (now - prevRenderNow) / 16.6667));
      prevRenderNow = now;

      if (!document.hidden) {
        if (!isDragging && !shouldReduceMotion) {
          targetRotY += 0.0018 * dt;
        }
        const rotLerp = 1 - Math.pow(1 - 0.06, dt);
        const orbitLerp = 1 - Math.pow(1 - 0.055, dt);
        const zoomLerp = 1 - Math.pow(1 - 0.08, dt);

        rotX += (targetRotX - rotX) * rotLerp;
        rotY += (targetRotY - rotY) * rotLerp;
        curOrbitAz += (targetOrbitAz - curOrbitAz) * orbitLerp;
        curOrbitEl += (targetOrbitEl - curOrbitEl) * orbitLerp;
        curZoom += (targetZoom - curZoom) * zoomLerp;

        drawSingleFrame(now);

        if (now - lastHudUpdate >= 100) {
          const latDeg = ((rotX - curOrbitEl) * 57.2958).toFixed(2);
          const lonDeg = (((((rotY + curOrbitAz) * 57.2958) % 360) + 540) % 360 - 180).toFixed(2);
          setCoords({ lat: latDeg, lon: lonDeg });
          lastHudUpdate = now;
        }

        frames++;
        if (now - lastFpsTime >= 1000) {
          onFpsUpdate(frames);
          frames = 0;
          lastFpsTime = now;
        }
      }

      rafId = window.requestAnimationFrame(render);
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      bodyObserver.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [onFpsUpdate, shouldReduceMotion]);

  return (
    <section
      id="top"
      className="pointer-events-none relative flex min-h-dvh-safe flex-col justify-between border-b border-white/[0.08] pb-7 pt-20 sm:pb-9 sm:pt-24"
    >
      {webglFailed ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 h-dvh-safe w-screen"
          style={{
            background:
              'radial-gradient(circle at 72% 48%, rgba(56, 189, 248, 0.16), rgba(129, 140, 248, 0.08) 38%, #04060a 72%)',
          }}
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D WebGL Globe"
          style={{ touchAction: 'pan-x pan-y' }}
          className="pointer-events-auto fixed inset-0 z-0 h-dvh-safe w-screen"
        />
      )}

      {/* Subtle fixed radial scrim so content stays readable over the live globe */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_50%_50%,rgba(4,6,10,0.38)_0%,rgba(4,6,10,0.62)_100%)]"
        aria-hidden="true"
      />

      <div aria-hidden="true" className="h-4" />

      <div className="pointer-events-none relative z-10 mx-auto my-auto w-[92vw] max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="hero-content mx-auto flex max-w-3xl flex-col items-center text-center">
          <h1 className="reveal-item delay-1 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
            {hero.name}
          </h1>

          <p className="reveal-item delay-2 mt-3 font-mono text-sm font-medium uppercase tracking-[0.18em] text-accent sm:text-base">
            {hero.title}
          </p>

          <div className="reveal-item delay-3 mt-5 space-y-1.5">
            <p className="text-base font-medium text-ink/90 sm:text-lg">
              {hero.degree}
            </p>
            <p className="font-mono text-xs text-ink-secondary sm:text-sm">
              {hero.location}
            </p>
          </div>

          <div className="reveal-item delay-4 pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3">
            <StarButton href={hero.primaryCta.href}>{hero.primaryCta.label}</StarButton>

            <a
              href={hero.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[rgba(12,16,24,0.85)] text-ink transition hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={hero.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[rgba(12,16,24,0.85)] text-ink transition hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive 3D Globe HUD anchored inside the Hero footer so it never covers lower cards/footer */}
      <div className="globe-hud pointer-events-none relative z-10 mx-auto mt-10 flex w-[92vw] max-w-[1380px] flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
        <div className="hidden rounded-md border border-white/[0.08] bg-[#04060a]/85 px-2.5 py-1 font-mono text-[10px] text-ink-secondary sm:block sm:text-[11px]">
          ORBIT: <span className="tabular-nums text-accent">{coords.lat}&deg;, {coords.lon}&deg;</span>
        </div>

        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {onPan && (
            <div
              role="group"
              aria-label="Lateral Orbit Pan"
              className="pointer-events-auto flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#04060a]/90 p-1"
            >
              <button
                type="button"
                onClick={() => onPan('left')}
                aria-label="Pan left orbit wing"
                title="Pan left orbit"
                className="rounded-[5px] px-2 py-1 font-mono text-[11px] text-ink-secondary transition hover:bg-white/[0.06] hover:text-accent"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={() => onPan('center')}
                aria-label="Center page view"
                title="Center view"
                className="rounded-[5px] px-2 py-1 font-mono text-[11px] text-ink-secondary transition hover:bg-white/[0.06] hover:text-accent"
              >
                &#9678;
              </button>
              <button
                type="button"
                onClick={() => onPan('right')}
                aria-label="Pan right orbit wing"
                title="Pan right orbit"
                className="rounded-[5px] px-2 py-1 font-mono text-[11px] text-ink-secondary transition hover:bg-white/[0.06] hover:text-accent"
              >
                &rarr;
              </button>
            </div>
          )}

          <div
            role="group"
            aria-label="Shader Render Mode"
            className="pointer-events-auto flex gap-1 rounded-lg border border-white/[0.08] bg-[#04060a]/90 p-1 sm:gap-1.5"
          >
            {SHADER_MODES.map((item) => {
              const active = shaderMode === item.mode;
              return (
                <button
                  key={item.mode}
                  type="button"
                  onClick={() => selectMode(item.mode)}
                  aria-pressed={active}
                  className={`rounded-[5px] px-2 py-1 font-mono text-[10px] transition sm:px-2.5 sm:py-1.5 sm:text-[11px] ${
                    active
                      ? 'bg-accent/[0.16] text-accent'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
