"use client";

import React, { useRef, useState } from "react";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}

export default function TiltCard3D({
  children,
  className = "",
  intensity = 9,
  glare = true,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: "rotateX(0deg) rotateY(0deg) translate3d(0,0,0)",
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * intensity * 2;
    const rotateX = (0.5 - py) * intensity * 1.6;
    setStyle({
      transform: `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0,-3px,0)`,
      transition: "transform 120ms cubic-bezier(0.2, 0.8, 0.2, 1)",
    });
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.28 });
    }
  };

  const handleLeave = () => {
    setStyle({
      transform: "rotateX(0deg) rotateY(0deg) translate3d(0,0,0)",
      transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
    });
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="perspective-stage">
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={style}
        className={`relative preserve-3d will-change-transform ${className}`}
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(216, 174, 88, 0.35), transparent 58%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
