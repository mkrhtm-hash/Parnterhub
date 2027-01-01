import { useEffect, useRef } from 'react';

const NAVY = '11, 31, 75';
const LINK = 120; // px: dots closer than this are joined by a line
const REACH = 170; // px: how far the pointer pulls dots and draws lines to them
const ANCHOR = 230; // px: how far a service label reaches into the network

/**
 * The hero background: slowly drifting navy dots joined by thin lines. Dots near the pointer lean towards it and
 * light up, and each service label (anchorsRef: centres in px, with `hot` for the one nearest the pointer) is wired
 * into the dots around it, so the services read as points on one network.
 * Pauses when scrolled out of view, and draws one still frame for visitors who ask for less motion.
 */
export default function ServiceNetwork({ pointerRef, anchorsRef, reduced = false, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dots = [];
    let frame = 0;
    let visible = true;

    const seed = () => {
      const count = Math.round(Math.min(95, Math.max(28, (width * height) / 13000)));
      dots = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.12 + Math.random() * 0.22;
        return { x: Math.random() * width, y: Math.random() * height, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: 1.1 + Math.random() * 1.3 };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduced) draw();
    };

    const line = (ax, ay, bx, by, alpha, widthPx = 1) => {
      ctx.strokeStyle = `rgba(${NAVY}, ${alpha})`;
      ctx.lineWidth = widthPx;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const p = pointerRef.current;
      const anchors = anchorsRef.current || [];

      if (p.active) {
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 260);
        glow.addColorStop(0, `rgba(${NAVY}, 0.09)`);
        glow.addColorStop(1, `rgba(${NAVY}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Where each dot is drawn this frame: pulled a little towards the pointer when it is close.
      const pts = dots.map((d) => {
        if (!p.active) return { x: d.x, y: d.y, near: 0, r: d.r };
        const dx = p.x - d.x;
        const dy = p.y - d.y;
        const dist = Math.hypot(dx, dy);
        const near = dist < REACH ? 1 - dist / REACH : 0;
        return { x: d.x + dx * near * 0.22, y: d.y + dy * near * 0.22, near, r: d.r };
      });

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK) line(a.x, a.y, b.x, b.y, (1 - dist / LINK) * (0.16 + Math.max(a.near, b.near) * 0.3));
        }
      }

      for (const anchor of anchors) {
        for (const d of pts) {
          const dist = Math.hypot(anchor.x - d.x, anchor.y - d.y);
          if (dist < ANCHOR) line(anchor.x, anchor.y, d.x, d.y, (1 - dist / ANCHOR) * (anchor.hot ? 0.55 : 0.2), anchor.hot ? 1.2 : 1);
        }
      }

      if (p.active) {
        for (const d of pts) if (d.near > 0) line(p.x, p.y, d.x, d.y, d.near * 0.35);
      }

      for (const d of pts) {
        ctx.fillStyle = `rgba(${NAVY}, ${0.35 + d.near * 0.5})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + d.near * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const tick = () => {
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -20) d.x = width + 20;
        else if (d.x > width + 20) d.x = -20;
        if (d.y < -20) d.y = height + 20;
        else if (d.y > height + 20) d.y = -20;
      }
      draw();
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reduced) frame = requestAnimationFrame(tick);
    });
    seen.observe(canvas);
    if (!reduced) frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      seen.disconnect();
    };
  }, [pointerRef, anchorsRef, reduced]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
