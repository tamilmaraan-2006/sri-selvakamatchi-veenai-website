import React, { useEffect, useRef, useState } from 'react';
import './SaraswathiBackground.css';

const saraswathiImages = [
  '/images/saraswathi-bg-1.jpg',
  '/images/saraswathi-bg-3.jpg',
];

interface SaraswathiBackgroundProps {
  mode?: 'global' | 'hero';
}

const SaraswathiBackground: React.FC<SaraswathiBackgroundProps> = ({ mode = 'hero' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Smooth crossfade cycle creating a gentle video-like motion
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % saraswathiImages.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = mode === 'global' ? 35 : 55;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.5 + 1,
      speed: Math.random() * 0.35 + 0.1,
      opacity: Math.random() * 0.45 + 0.1,
      angle: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.45,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.008;

      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += Math.sin(t + p.angle) * p.drift;
        p.angle += 0.01;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        const opacity = p.opacity * (0.6 + 0.4 * Math.sin(t * 2 + p.angle));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,175,55,${opacity})`;
        ctx.fill();

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        glow.addColorStop(0, `rgba(242,213,126,${opacity * 0.5})`);
        glow.addColorStop(1, 'rgba(212,175,55,0)');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  return (
    <div className={`saraswathi-bg saraswathi-bg--${mode}`} aria-hidden="true">
      {/* Animated Saraswathi artwork layers (Ken Burns + crossfade like a background video) */}
      <div className="saraswathi-slides">
        {saraswathiImages.map((src, idx) => (
          <div
            key={src}
            className={`saraswathi-slide${idx === activeSlide ? ' active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>

      {/* Subtle golden temple glow & particle canvas */}
      <canvas ref={canvasRef} className="saraswathi-canvas" />
      <div className="bg-top-ornament" />
      <div className="bg-bottom-ornament" />
    </div>
  );
};

export default SaraswathiBackground;
