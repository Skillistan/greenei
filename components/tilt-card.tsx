"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees */
  maxTilt?: number;
}

/**
 * Wraps content in a cursor-tracked 3D tilt with an eased spring feel
 * and a light sheen that follows the mouse.
 */
export function TiltCard({ children, className = "", maxTilt = 10 }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const animate = useCallback(() => {
    const current = currentRef.current;
    const target = targetRef.current;

    current.x += (target.x - current.x) * 0.12;
    current.y += (target.y - current.y) * 0.12;

    setTilt({ x: current.x, y: current.y });

    const isSettled =
      Math.abs(target.x - current.x) < 0.001 &&
      Math.abs(target.y - current.y) < 0.001;

    if (!isSettled) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      rafRef.current = null;
    }
  }, []);

  const kick = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(animate);
    }
  }, [animate]);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      targetRef.current = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      kick();
    },
    [kick]
  );

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
    kick();
  }, [kick]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const rotateY = tilt.x * maxTilt;
  const rotateX = -tilt.y * maxTilt;
  const isActive = Math.abs(tilt.x) > 0.01 || Math.abs(tilt.y) > 0.01;

  return (
    <div style={{ perspective: "900px" }} className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative h-full will-change-transform ${className}`}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isActive ? "scale(1.015)" : "scale(1)"}`,
          transformStyle: "preserve-3d",
          transition: "box-shadow 0.3s ease",
        }}
      >
        {children}
        {/* Sheen that follows the cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            opacity: isActive ? 1 : 0,
            transition: "opacity 0.3s ease",
            background: `radial-gradient(320px circle at ${(tilt.x + 0.5) * 100}% ${(tilt.y + 0.5) * 100}%, rgba(255,255,255,0.12), transparent 55%)`,
          }}
        />
      </div>
    </div>
  );
}
