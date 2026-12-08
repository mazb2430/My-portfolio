// @ts-nocheck -- ported as-is from the original Bolt site's canvas animation
// Futuristic animated background: network nodes + retail barcode data streams
export function startBackground(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  type Node = { x: number; y: number; vx: number; vy: number };
  type Barcode = { x: number; y: number; speed: number; bars: number[]; opacity: number };
  type Pulse = { node: Node; t: number; speed: number };

  let nodes: Node[] = [];
  let barcodes: Barcode[] = [];
  let pulses: Pulse[] = [];
  let width = 0;
  let height = 0;
  let rafId = 0;

  const rand = (min: number, max: number) => min + Math.random() * (max - min);

  const makeBarcode = (): Barcode => ({
    x: rand(0, width),
    y: height + rand(0, 200),
    speed: rand(0.2, 0.7),
    bars: Array.from({ length: Math.floor(rand(5, 12)) }, () => rand(1, 4.5)),
    opacity: rand(0.04, 0.14),
  });

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx?.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

    const count = Math.min(70, Math.floor((width * height) / 22000));
    nodes = Array.from({ length: count }, () => ({
      x: rand(0, width),
      y: rand(0, height),
      vx: rand(-0.25, 0.25),
      vy: rand(-0.25, 0.25),
    }));
    barcodes = Array.from({ length: Math.min(10, Math.floor(width / 180)) }, makeBarcode);
    pulses = [];
  };

  const drawBarcode = (b: Barcode) => {
    if (!ctx) return;
    ctx.save();
    ctx.translate(b.x, b.y);
    const hues = ['34,211,238', '16,185,129', '59,130,246'];
    ctx.fillStyle = `rgba(${hues[Math.floor(b.x) % hues.length]},${b.opacity})`;
    let bx = 0;
    for (const bar of b.bars) {
      ctx.fillRect(bx, 0, bar, bar * 3 + 6);
      bx += bar + 3;
    }
    ctx.restore();
  };

  const LINK_DIST = 150;

  const frame = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Links
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.15;
          ctx.strokeStyle = `rgba(56,189,248,${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Nodes
    for (const n of nodes) {
      if (!prefersReducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      ctx.fillStyle = 'rgba(103,232,249,0.35)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Occasional pulse traveling between nodes
    if (!prefersReducedMotion) {
      if (pulses.length < 5 && nodes.length > 1 && Math.random() < 0.03) {
        const a = nodes[Math.floor(Math.random() * nodes.length)];
        let best: Node | null = null;
        let bestDist = Infinity;
        for (const n of nodes) {
          if (n === a) continue;
          const d = Math.hypot(a.x - n.x, a.y - n.y);
          if (d < LINK_DIST && d < bestDist) {
            best = n;
            bestDist = d;
          }
        }
        if (best) pulses.push({ node: best, t: 0, speed: rand(0.008, 0.02), ...{} });
        // store start implicitly from a's position via closure capture
        pulses[pulses.length - 1] = { ...pulses[pulses.length - 1] } as Pulse;
        (pulses[pulses.length - 1] as Pulse & { from?: Node }).from = a;
      }
    }

    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i] as Pulse & { from?: Node };
      p.t += p.speed;
      if (p.t >= 1 || !p.from) {
        pulses.splice(i, 1);
        continue;
      }
      const x = p.from.x + (p.node.x - p.from.x) * p.t;
      const y = p.from.y + (p.node.y - p.from.y) * p.t;
      ctx.fillStyle = 'rgba(34,211,238,0.8)';
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating barcode streams rising like data
    if (!prefersReducedMotion) {
      for (const b of barcodes) {
        b.y -= b.speed;
        if (b.y < -60) Object.assign(b, makeBarcode(), { y: height + 40 });
      }
    }
    for (const b of barcodes) drawBarcode(b);

    rafId = requestAnimationFrame(frame);
  };

  resize();
  window.addEventListener('resize', resize);
  frame();
  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
  };
}
