import { useEffect, useRef } from "react";
import { useSettings } from "@/context/SettingsContext";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  pulseOffset: number;
  type: "neuron" | "particle";
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const { settings } = useSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let nodes: Node[] = [];
    let time = 0;

    const densityMap = { low: 0.4, medium: 0.7, high: 1 };
    const factor = densityMap[settings.particleDensity] ?? 0.7;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const init = () => {
      nodes = [];
      const count = Math.floor((canvas.width * canvas.height) / 18000 * factor);
      const neurons = Math.max(4, Math.floor(count * 0.25));
      for (let i = 0; i < Math.min(count, 80); i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: i < neurons ? 3.5 + Math.random() * 2.5 : 1.5 + Math.random() * 1.5,
          pulseOffset: Math.random() * Math.PI * 2,
          type: i < neurons ? "neuron" : "particle",
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.008;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Move nodes
      for (const n of nodes) {
        // Mouse repulsion
        const dx = n.x - mx;
        const dy = n.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          n.vx += (dx / dist) * force * 0.4;
          n.vy += (dy / dist) * force * 0.4;
        }

        // Damping
        n.vx *= 0.97;
        n.vy *= 0.97;
        n.x += n.vx;
        n.y += n.vy;

        // Wrap
        if (n.x < -10) n.x = canvas.width + 10;
        if (n.x > canvas.width + 10) n.x = -10;
        if (n.y < -10) n.y = canvas.height + 10;
        if (n.y > canvas.height + 10) n.y = -10;
      }

      // Draw connections
      const maxDist = 160;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.18;
            const pulse = Math.sin(time + a.pulseOffset) * 0.5 + 0.5;
            const isNeuronLink = a.type === "neuron" || b.type === "neuron";
            const lineAlpha = isNeuronLink ? alpha * (0.8 + pulse * 0.5) : alpha * 0.5;

            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `rgba(59, 130, 246, ${lineAlpha})`);
            grad.addColorStop(1, `rgba(139, 92, 246, ${lineAlpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = isNeuronLink ? 0.8 : 0.4;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const pulse = Math.sin(time * 1.5 + n.pulseOffset) * 0.5 + 0.5;
        if (n.type === "neuron") {
          // Outer glow
          const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
          glow.addColorStop(0, `rgba(59, 130, 246, ${0.06 + pulse * 0.06})`);
          glow.addColorStop(1, "transparent");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
          ctx.fill();

          // Core
          const core = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
          core.addColorStop(0, `rgba(147, 197, 253, ${0.7 + pulse * 0.3})`);
          core.addColorStop(0.5, `rgba(59, 130, 246, ${0.6 + pulse * 0.2})`);
          core.addColorStop(1, `rgba(139, 92, 246, 0.2)`);
          ctx.fillStyle = core;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * (1 + pulse * 0.15), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(148, 163, 184, ${0.15 + pulse * 0.1})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("touchmove", onTouch);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [settings.particleDensity]);

  if (!settings.showParticles) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
