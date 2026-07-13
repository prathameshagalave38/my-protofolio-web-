import { useEffect, useRef, useState } from 'react';

/**
 * Premium, high-performance HTML5 Canvas-based Particle Constellation Background.
 * 100% self-contained, React 19 native, and completely free of third-party hook issues.
 * Features auto-resize, boundary bouncing, mouse constellation tracking, and smooth alpha fades.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null });
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setIsSupported(false);
      return;
    }

    let animationFrameId;
    let particles = [];
    const maxParticles = 40;
    const connectionDistance = 120;
    const mouseConnectionDistance = 150;

    // Class representing a single Particle
    class Particle {
      constructor(width, height) {
        this.width = width;
        this.height = height;
        this.reset();
      }

      reset() {
        this.x = Math.random() * this.width;
        this.y = Math.random() * this.height;
        this.vx = (Math.random() - 0.5) * 0.4; // Very gentle speed
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 1; // 1px to 2.5px
        this.alpha = Math.random() * 0.3 + 0.15; // Soft opacity
      }

      update(width, height) {
        this.width = width;
        this.height = height;
        
        this.x += this.vx;
        this.y += this.vy;

        // Bounce boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Keep inside bounds
        if (this.x < 0) this.x = 0;
        if (this.x > width) this.x = width;
        if (this.y < 0) this.y = 0;
        if (this.y > height) this.y = height;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${this.alpha})`; // Sky-400
        ctx.fill();
      }
    }

    // Initialize particles based on size
    const initParticles = (width, height) => {
      particles = [];
      const count = Math.min(maxParticles, Math.floor((width * height) / 25000));
      for (let i = 0; i < Math.max(15, count); i++) {
        particles.push(new Particle(width, height));
      }
    };

    // Resize handler using ResizeObserver for precise stage sizing
    let width = canvas.width;
    let height = canvas.height;

    const handleResize = (entries) => {
      for (let entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        width = newWidth;
        height = newHeight;
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        // Re-initialize particles to span the new dimensions nicely
        if (particles.length === 0) {
          initParticles(newWidth, newHeight);
        } else {
          // Adjust existing particle constraints
          particles.forEach(p => {
            p.width = newWidth;
            p.height = newHeight;
          });
        }
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw connections (links) first
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update(width, height);
        p1.draw();

        // Check distance with other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            // Stronger opacity when closer
            const opacity = (1 - dist / connectionDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(2, 132, 199, ${opacity})`; // Sky-600
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect with mouse
        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          const mdx = p1.x - mouseRef.current.x;
          const mdy = p1.y - mouseRef.current.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mdist < mouseConnectionDistance) {
            const mopacity = (1 - mdist / mouseConnectionDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${mopacity})`; // Sky-400
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Track mouse movement
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    const onMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    // Attach local mouse listeners on the canvas container
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', onMouseMove);
      container.addEventListener('mouseleave', onMouseLeave);
    }

    // Start rendering loop
    render();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container) {
        container.removeEventListener('mousemove', onMouseMove);
        container.removeEventListener('mouseleave', onMouseLeave);
      }
    };
  }, []);

  if (!isSupported) {
    // Elegant fallback SVG grid or radial glow pattern in case canvas context fails
    return (
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
    );
  }

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 -z-10 w-full h-full pointer-events-none overflow-hidden"
    >
      <canvas 
        ref={canvasRef} 
        className="block w-full h-full opacity-60 pointer-events-none"
      />
    </div>
  );
}
