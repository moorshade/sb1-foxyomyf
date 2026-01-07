import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  delay: number;
  duration: number;
  color: string;
}

interface ConfettiProps {
  isActive: boolean;
  intensity?: 'subtle' | 'gentle';
}

export default function Confetti({ isActive, intensity = 'subtle' }: ConfettiProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!isActive) return;

    const colors = ['#c9b5a0', '#d4c4a8', '#b8a388', '#e8dcc8', '#a89684', '#cdbea0'];
    const particleCount = intensity === 'gentle' ? 40 : 25;

    const newParticles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10 - Math.random() * 20,
      rotation: Math.random() * 360,
      delay: Math.random() * 0.5,
      duration: 4 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
    }, 7000);

    return () => clearTimeout(timer);
  }, [isActive, intensity]);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 rounded-sm opacity-60"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            animation: `drift ${particle.duration}s ease-in forwards`,
            animationDelay: `${particle.delay}s`,
            transform: `rotate(${particle.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}
