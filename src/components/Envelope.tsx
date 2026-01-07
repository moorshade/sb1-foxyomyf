import { useState, useEffect } from 'react';

interface EnvelopeProps {
  onOpen: () => void;
  isOpened: boolean;
}

export default function Envelope({ onOpen, isOpened }: EnvelopeProps) {
  const [hasLanded, setHasLanded] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasLanded(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    if (!isClicked && hasLanded) {
      setIsClicked(true);
      setTimeout(() => onOpen(), 600);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`fixed transition-all duration-[3000ms] ease-out cursor-pointer
        ${hasLanded ? 'top-32' : '-top-40'} left-1/2 -translate-x-1/2 z-20
        ${isClicked ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}
        ${hasLanded && !isClicked ? 'hover:scale-105 hover:-translate-y-2' : ''}`}
      style={{
        filter: 'drop-shadow(0 10px 25px rgba(0, 0, 0, 0.15))',
        transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      <svg
        width="120"
        height="90"
        viewBox="0 0 120 90"
        className="animate-float"
        style={{
          animation: hasLanded ? 'float 4s ease-in-out infinite' : 'none',
        }}
      >
        <defs>
          <linearGradient id="envelopeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e8dcc8" />
            <stop offset="100%" stopColor="#d4c4a8" />
          </linearGradient>
        </defs>
        <rect
          x="10"
          y="25"
          width="100"
          height="60"
          fill="url(#envelopeGradient)"
          stroke="#b8a388"
          strokeWidth="1.5"
          rx="2"
        />
        <path
          d="M 10 25 L 60 60 L 110 25"
          fill="#cdbea0"
          stroke="#b8a388"
          strokeWidth="1.5"
          strokeLinejoin="miter"
        />
        <path
          d="M 10 25 L 60 60 L 110 25 L 110 85 L 10 85 Z"
          fill="none"
          stroke="#b8a388"
          strokeWidth="1.5"
        />
        <line x1="10" y1="85" x2="60" y2="60" stroke="#b8a388" strokeWidth="1.5" />
        <line x1="110" y1="85" x2="60" y2="60" stroke="#b8a388" strokeWidth="1.5" />
        <circle cx="60" cy="45" r="8" fill="#c9a87c" opacity="0.5" />
      </svg>
    </div>
  );
}
