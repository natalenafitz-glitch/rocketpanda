import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      opacity: number;
    }> = [];

    // Rocket system
    const rockets: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      rotation: number;
      trail: Array<{ x: number; y: number; opacity: number }>;
    }> = [];
    const colors = ['#00f5ff', '#8b5cf6', '#ec4899', '#f59e0b'];

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.2
      });
    }

    // Create rockets
    const createRocket = () => {
      const side = Math.random() < 0.5 ? 'left' : 'right';
      const rocket = {
        x: side === 'left' ? -50 : canvas.width + 50,
        y: Math.random() * canvas.height,
        vx: side === 'left' ? Math.random() * 3 + 2 : -(Math.random() * 3 + 2),
        vy: (Math.random() - 0.5) * 1,
        size: Math.random() * 15 + 10,
        rotation: side === 'left' ? 0 : Math.PI,
        trail: []
      };
      rockets.push(rocket);
    };

    // Create initial rockets
    for (let i = 0; i < 3; i++) {
      setTimeout(() => createRocket(), i * 3000);
    }

    // Draw rocket function
    const drawRocket = (rocket: any) => {
      ctx.save();
      ctx.translate(rocket.x, rocket.y);
      ctx.rotate(rocket.rotation + Math.atan2(rocket.vy, rocket.vx));
      
      // Rocket body
      ctx.fillStyle = '#ff6b6b';
      ctx.fillRect(-rocket.size/2, -rocket.size/4, rocket.size, rocket.size/2);
      
      // Rocket nose
      ctx.fillStyle = '#ffd93d';
      ctx.beginPath();
      ctx.moveTo(rocket.size/2, 0);
      ctx.lineTo(rocket.size/2 + rocket.size/3, -rocket.size/6);
      ctx.lineTo(rocket.size/2 + rocket.size/3, rocket.size/6);
      ctx.closePath();
      ctx.fill();
      
      // Rocket fins
      ctx.fillStyle = '#4ecdc4';
      ctx.fillRect(-rocket.size/2 - rocket.size/4, -rocket.size/3, rocket.size/4, rocket.size/6);
      ctx.fillRect(-rocket.size/2 - rocket.size/4, rocket.size/6, rocket.size/4, rocket.size/6);
      
      ctx.restore();
      
      // Draw trail
      rocket.trail.forEach((point: any, index: number) => {
        ctx.save();
        ctx.globalAlpha = point.opacity;
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(point.x, point.y, (rocket.size/4) * (point.opacity), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    };
    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw rockets
      rockets.forEach((rocket, rocketIndex) => {
        // Update position
        rocket.x += rocket.vx;
        rocket.y += rocket.vy;
        
        // Add trail point
        rocket.trail.push({
          x: rocket.x - rocket.vx * 2,
          y: rocket.y - rocket.vy * 2,
          opacity: 1
        });
        
        // Update trail
        rocket.trail.forEach(point => {
          point.opacity -= 0.02;
        });
        rocket.trail = rocket.trail.filter(point => point.opacity > 0);
        
        // Draw rocket
        drawRocket(rocket);
        
        // Remove rocket if off screen
        if (rocket.x < -100 || rocket.x > canvas.width + 100 || 
            rocket.y < -100 || rocket.y > canvas.height + 100) {
          rockets.splice(rocketIndex, 1);
        }
      });
      
      // Randomly create new rockets
      if (Math.random() < 0.002 && rockets.length < 5) {
        createRocket();
      }
      particles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw connections
        particles.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
              ctx.save();
              ctx.globalAlpha = (1 - distance / 100) * 0.1;
              ctx.strokeStyle = particle.color;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.stroke();
              ctx.restore();
            }
          }
        });
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default ParticleBackground;