import { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotateX(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x, y: v.y * c - v.z * s, z: v.y * s + v.z * c };
}

function rotateY(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
}

function rotateZ(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c, z: v.z };
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

interface BlackGlassSculptureProps {
  triggerRef: React.RefObject<HTMLElement | null>;
}

export function BlackGlassSculpture({ triggerRef }: BlackGlassSculptureProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Architectural faceted obsidian-glass monolith (elongated beveled octahedron)
    const vertices: Vec3[] = [
      { x: 0, y: -1.65, z: 0 }, // 0 top apex
      { x: 0.95, y: -0.45, z: 0.55 }, // 1 upper ring
      { x: -0.55, y: -0.45, z: 0.95 }, // 2
      { x: -0.95, y: -0.45, z: -0.55 }, // 3
      { x: 0.55, y: -0.45, z: -0.95 }, // 4
      { x: 0.95, y: 0.45, z: 0.55 }, // 5 lower ring
      { x: -0.55, y: 0.45, z: 0.95 }, // 6
      { x: -0.95, y: 0.45, z: -0.55 }, // 7
      { x: 0.55, y: 0.45, z: -0.95 }, // 8
      { x: 0, y: 1.65, z: 0 }, // 9 bottom apex
    ];

    const faces: number[][] = [
      // Top pyramid
      [0, 1, 2],
      [0, 2, 3],
      [0, 3, 4],
      [0, 4, 1],
      // Middle beveled band (triangulated for crisp reflections)
      [1, 5, 6],
      [1, 6, 2],
      [2, 6, 7],
      [2, 7, 3],
      [3, 7, 8],
      [3, 8, 4],
      [4, 8, 5],
      [4, 5, 1],
      // Bottom pyramid
      [9, 6, 5],
      [9, 7, 6],
      [9, 8, 7],
      [9, 5, 8],
    ];

    // Inner core octahedron
    const coreVerts: Vec3[] = [
      { x: 0, y: -0.68, z: 0 },
      { x: 0.48, y: 0, z: 0 },
      { x: 0, y: 0, z: 0.48 },
      { x: -0.48, y: 0, z: 0 },
      { x: 0, y: 0, z: -0.48 },
      { x: 0, y: 0.68, z: 0 },
    ];
    const coreEdges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    const state = {
      scrollProgress: 0,
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
      time: 0,
    };

    let width = 0;
    let height = 0;
    let dpr = 1;

    let isMounted = true;
    const resize = (redraw = false) => {
      if (!isMounted) return;
      const rect = canvas.getBoundingClientRect();
      const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (redraw && width > 0 && height > 0) {
        renderFrame(0.016);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      state.targetMouseX = nx * 0.28;
      state.targetMouseY = ny * 0.22;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const updateScroll = () => {
      if (prefersReducedMotion || !triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const heightVal = Math.max(1, rect.height);
      state.scrollProgress = Math.min(1, Math.max(0, -rect.top / heightVal));
    };

    if (!prefersReducedMotion) {
      updateScroll();
      window.addEventListener('scroll', updateScroll, { passive: true });
    }

    const lightDir1 = normalize({ x: 0.65, y: -0.55, z: 0.75 });
    const lightDir2 = normalize({ x: -0.8, y: 0.4, z: 0.3 });

    const renderFrame = (dt: number) => {
      ctx.clearRect(0, 0, width, height);

      const smooth = 1 - Math.exp(-3.6 * dt);
      state.mouseX += (state.targetMouseX - state.mouseX) * smooth;
      state.mouseY += (state.targetMouseY - state.mouseY) * smooth;

      const cx = width * 0.5;
      const cy = height * 0.5 - state.scrollProgress * 36;
      const baseScale = Math.min(width, height) * (0.26 + state.scrollProgress * 0.035);
      const fov = 4.6;

      const rotY =
        0.55 +
        (prefersReducedMotion ? 0 : state.time * 0.24) +
        state.scrollProgress * 1.45 +
        state.mouseX;
      const rotX =
        0.24 +
        (prefersReducedMotion ? 0 : Math.sin(state.time * 0.4) * 0.07) +
        state.scrollProgress * 0.4 +
        state.mouseY;
      const rotZ = -0.18 + state.scrollProgress * 0.25;

      // Subtle warm gold ambient halo behind object
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy,
        baseScale * 0.1,
        cx,
        cy,
        baseScale * 2.15
      );
      haloGrad.addColorStop(0, 'rgba(199, 169, 107, 0.14)');
      haloGrad.addColorStop(0.45, 'rgba(199, 169, 107, 0.04)');
      haloGrad.addColorStop(1, 'rgba(16, 17, 20, 0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw fine metallic-gold orbital ring (back half & front half via ellipse)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35 + state.scrollProgress * 0.3 + state.mouseX * 0.2);
      ctx.beginPath();
      ctx.ellipse(0, 0, baseScale * 1.55, baseScale * 0.44, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(199, 169, 107, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Secondary precision hairline ring
      ctx.rotate(0.68);
      ctx.beginPath();
      ctx.ellipse(0, 0, baseScale * 1.72, baseScale * 0.34, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(230, 213, 167, 0.12)';
      ctx.lineWidth = 0.75;
      ctx.stroke();
      ctx.restore();

      const project = (v: Vec3) => {
        let p = rotateX(v, rotX);
        p = rotateY(p, rotY);
        p = rotateZ(p, rotZ);
        const factor = fov / (fov + p.z);
        return {
          x: cx + p.x * baseScale * factor,
          y: cy + p.y * baseScale * factor,
          z: p.z,
          world: p,
        };
      };

      const projected = vertices.map(project);

      // Depth-sort faces
      const sortedFaces = faces
        .map((indices) => {
          const pts = indices.map((i) => projected[i]);
          const avgZ = pts.reduce((sum, p) => sum + p.z, 0) / pts.length;
          const e1 = {
            x: pts[1].world.x - pts[0].world.x,
            y: pts[1].world.y - pts[0].world.y,
            z: pts[1].world.z - pts[0].world.z,
          };
          const e2 = {
            x: pts[2].world.x - pts[0].world.x,
            y: pts[2].world.y - pts[0].world.y,
            z: pts[2].world.z - pts[0].world.z,
          };
          const normal = normalize(cross(e1, e2));
          return { pts, avgZ, normal };
        })
        .sort((a, b) => b.avgZ - a.avgZ);

      // Draw back-to-front black-glass facets
      for (const face of sortedFaces) {
        const { pts, normal } = face;
        // Backface culling check (camera looks toward -z or +z; here +z is away)
        if (normal.z > 0.15) continue;

        const spec1 = Math.max(0, dot(normal, lightDir1));
        const spec2 = Math.max(0, dot(normal, lightDir2));
        const sheen = Math.pow(spec1, 3) * 0.65 + spec2 * 0.25;

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        ctx.lineTo(pts[1].x, pts[1].y);
        ctx.lineTo(pts[2].x, pts[2].y);
        ctx.closePath();

        const grad = ctx.createLinearGradient(
          pts[0].x,
          pts[0].y,
          pts[2].x,
          pts[2].y
        );
        const rBase = Math.round(18 + sheen * 28);
        const gBase = Math.round(19 + sheen * 24);
        const bBase = Math.round(23 + sheen * 22);
        grad.addColorStop(0, `rgba(${rBase + 8}, ${gBase + 7}, ${bBase + 6}, 0.92)`);
        grad.addColorStop(1, `rgba(${rBase - 4}, ${gBase - 4}, ${bBase - 3}, 0.86)`);

        ctx.fillStyle = grad;
        ctx.fill();

        // Fine metallic-gold bevel edge
        const edgeAlpha = 0.22 + spec1 * 0.55;
        ctx.strokeStyle = `rgba(199, 169, 107, ${edgeAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw inner suspended gold wireframe core
      const projectedCore = coreVerts.map((v) => {
        const rotated = rotateY(v, prefersReducedMotion ? 0.3 : -state.time * 0.35);
        return project(rotated);
      });

      ctx.beginPath();
      for (const [a, b] of coreEdges) {
        ctx.moveTo(projectedCore[a].x, projectedCore[a].y);
        ctx.lineTo(projectedCore[b].x, projectedCore[b].y);
      }
      ctx.strokeStyle = 'rgba(230, 213, 167, 0.34)';
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Specular vertex nodes on outer prism
      for (const p of projected) {
        if (p.z < 0.2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(230, 213, 167, 0.68)';
          ctx.fill();
        }
      }
    };

    let rafId = 0;
    let inViewport = true;
    let tabVisible = !document.hidden;
    let lastTime = performance.now();
    let lastRenderTime = lastTime;

    const shouldAnimate = () => !prefersReducedMotion && inViewport && tabVisible;

    const tick = (now: number) => {
      rafId = 0;
      const isPhone = window.innerWidth < 768;
      const minFrameMs = isPhone ? 1000 / 30 : 0;

      if (minFrameMs > 0 && now - lastRenderTime < minFrameMs) {
        if (shouldAnimate()) {
          rafId = requestAnimationFrame(tick);
        }
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      lastRenderTime = now;

      state.time += dt * 0.72;
      renderFrame(dt);

      if (shouldAnimate()) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const syncAnimationState = () => {
      if (shouldAnimate()) {
        if (!rafId) {
          lastTime = performance.now();
          lastRenderTime = lastTime;
          rafId = requestAnimationFrame(tick);
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize(false);
    const resizeObserver = new ResizeObserver(() => {
      resize(true);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
        syncAnimationState();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
      syncAnimationState();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Draw initial frame immediately; defer continuous rAF loop until idle to protect TBT
    renderFrame(0.016);
    let idleHandle: number | null = null;
    const startLoop = () => {
      idleHandle = null;
      if (isMounted && shouldAnimate() && !rafId) {
        lastTime = performance.now();
        lastRenderTime = lastTime;
        rafId = requestAnimationFrame(tick);
      }
    };

    if (shouldAnimate()) {
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(startLoop, { timeout: 250 });
      } else {
        idleHandle = globalThis.setTimeout(startLoop, 120);
      }
    }

    return () => {
      isMounted = false;
      if (idleHandle !== null) {
        if (typeof window.cancelIdleCallback === 'function') {
          window.cancelIdleCallback(idleHandle);
        } else {
          globalThis.clearTimeout(idleHandle);
        }
      }
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [triggerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block pointer-events-none"
    />
  );
}
