"use client";

import { useEffect, useRef } from "react";

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId: number;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", resize);
    resize();

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseSize: number;
      baseOpacity: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.baseSize = Math.random() * 5 + 3; // Size between 3 and 8
        this.size = this.baseSize;
        this.baseOpacity = Math.random() * 0.4 + 0.3; // Opacity between 0.3 and 0.7
        this.opacity = this.baseOpacity;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw(r: number, g: number, b: number) {
        // Draw square instead of circle
        ctx!.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`; // Accent color (green)
        ctx!.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
      }
    }

    const particles: Particle[] = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 15), 80);

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let mouseX = -1000;
    let mouseY = -1000;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", () => {
      mouseX = -1000;
      mouseY = -1000;
    });

    const maxDist = 180; // Distance for mouse interaction

    class MouseParticle {
      centerX: number;
      centerY: number;
      angle: number;
      radius: number;
      speed: number;
      life: number;
      maxLife: number;
      size: number;

      constructor(x: number, y: number) {
        this.centerX = x;
        this.centerY = y;
        this.angle = Math.random() * Math.PI * 2;
        this.radius = Math.random() * 30 + 15; // Orbit radius
        this.speed = (Math.random() - 0.5) * 0.2; // Rotation speed
        this.maxLife = Math.random() * 40 + 30; // Lifespan in frames
        this.life = this.maxLife;
        this.size = Math.random() * 4 + 2;
      }

      update(targetX: number, targetY: number) {
        // Smoothly follow mouse center
        this.centerX += (targetX - this.centerX) * 0.15;
        this.centerY += (targetY - this.centerY) * 0.15;
        this.angle += this.speed;
        this.life--;
      }

      draw(r: number, g: number, b: number) {
        const opacity = (this.life / this.maxLife) * 0.8;
        const x = this.centerX + Math.cos(this.angle) * this.radius;
        const y = this.centerY + Math.sin(this.angle) * this.radius;
        
        ctx!.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
        ctx!.fillRect(x - this.size / 2, y - this.size / 2, this.size, this.size);
      }
    }

    const mouseParticles: MouseParticle[] = [];
    let lastMouseX = -1000;
    let lastMouseY = -1000;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Determine colors based on theme
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const r = isDark ? 34 : 22;
      const g = isDark ? 197 : 100;
      const b = isDark ? 94 : 30;

      // Spawn mouse particles if mouse is moving
      if (mouseX !== -1000 && mouseY !== -1000) {
        const distMoved = Math.abs(mouseX - lastMouseX) + Math.abs(mouseY - lastMouseY);
        if (distMoved > 2) {
          // Spawn multiple particles based on speed
          const spawnCount = Math.min(Math.floor(distMoved / 10) + 1, 3);
          for (let i = 0; i < spawnCount; i++) {
            mouseParticles.push(new MouseParticle(mouseX, mouseY));
          }
        }
      }
      lastMouseX = mouseX;
      lastMouseY = mouseY;

      // Update and draw mouse particles
      for (let i = mouseParticles.length - 1; i >= 0; i--) {
        const mp = mouseParticles[i];
        mp.update(mouseX, mouseY);
        if (mp.life <= 0) {
          mouseParticles.splice(i, 1);
        } else {
          mp.draw(r, g, b);
        }
      }

      particles.forEach(p => {
        p.update();

        // Mouse interaction (bubble effect)
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const intensity = 1 - dist / maxDist;
          p.size = p.baseSize + intensity * 8; // Grow up to +8px larger
          p.opacity = p.baseOpacity + intensity * 0.7; // Become much more visible
        } else {
          p.size = p.baseSize;
          p.opacity = p.baseOpacity;
        }

        p.draw(r, g, b);
      });

      // Draw lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            let lineOpacity = (1 - dist / 120) * 0.4; // Base line opacity increased
            
            // Lines also light up near the mouse
            const mdx = mouseX - (p1.x + p2.x) / 2;
            const mdy = mouseY - (p1.y + p2.y) / 2;
            const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mdist < maxDist) {
              lineOpacity += (1 - mdist / maxDist) * 0.5;
            }

            ctx.beginPath();
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineOpacity})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Also draw lines from mouse particles to nearby standard particles
      for (let i = 0; i < mouseParticles.length; i++) {
        const mp = mouseParticles[i];
        const mpx = mp.centerX + Math.cos(mp.angle) * mp.radius;
        const mpy = mp.centerY + Math.sin(mp.angle) * mp.radius;
        
        for (let j = 0; j < particles.length; j++) {
          const p = particles[j];
          const dx = mpx - p.x;
          const dy = mpy - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 80) {
            const lineOpacity = (1 - dist / 80) * 0.15 * (mp.life / mp.maxLife);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineOpacity})`;
            ctx.lineWidth = 1;
            ctx.moveTo(mpx, mpy);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: -1, // Behind everything
      }}
    />
  );
}
