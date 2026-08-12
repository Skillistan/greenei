"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Trees planted", value: 120000, display: "120K+", suffix: "K+", divisor: 1000 },
  { label: "Youth empowered", value: 8500, display: "8,500", suffix: "", divisor: 1 },
  { label: "Communities reached", value: 240, display: "240", suffix: "", divisor: 1 },
  { label: "Coastline restored", value: 36, display: "36 km", suffix: " km", divisor: 1 },
];

const marqueeItems = [
  "Climate Action",
  "Environmental Education",
  "Community Engagement",
  "Youth Empowerment",
  "Conservation",
  "Research & Capacity Building",
  "Sustainable Development",
];

function CountUpStat({ stat }: { stat: (typeof stats)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState("0");
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const duration = 1600;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round((stat.value / stat.divisor) * eased);

          if (progress >= 1) {
            setDisplayValue(stat.display);
          } else {
            setDisplayValue(`${current.toLocaleString()}${stat.suffix}`);
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [stat]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center p-6 text-center md:p-8"
    >
      <p className="mb-2 text-[11px] uppercase tracking-widest text-muted-foreground md:text-xs">
        {stat.label}
      </p>
      <p className="text-3xl font-medium text-primary tabular-nums md:text-4xl">
        {displayValue}
      </p>
    </div>
  );
}

/** Concentric fingerprint arcs drawn as broken SVG rings */
function FingerprintArcs({ tick }: { tick: number }) {
  const rings = [
    { r: 60, dash: "70 40", speed: 0.12 },
    { r: 92, dash: "120 55", speed: -0.09 },
    { r: 124, dash: "90 70", speed: 0.07 },
    { r: 156, dash: "160 80", speed: -0.05 },
    { r: 188, dash: "110 95", speed: 0.04 },
    { r: 220, dash: "200 100", speed: -0.03 },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 480"
      className="h-[68vmin] w-[68vmin] max-h-[560px] max-w-[560px]"
    >
      {rings.map((ring, index) => (
        <circle
          key={index}
          cx="240"
          cy="240"
          r={ring.r}
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={ring.dash}
          style={{
            transformOrigin: "240px 240px",
            transform: `rotate(${tick * ring.speed}deg)`,
          }}
        />
      ))}
    </svg>
  );
}

export function EditorialSection() {
  const videoBlockRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [tick, setTick] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const node = videoBlockRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Slow continuous rotation for the fingerprint arcs while in view
  useEffect(() => {
    if (!isInView) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const loop = () => {
      setTick((t) => t + 1);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView]);

  const headlineWords = ["Every", "fingerprint", "leaves", "a", "mark."];

  return (
    <section id="impact" className="bg-background">
      {/* Marquee band - the seven pillars in motion */}
      <div className="overflow-hidden border-t border-b border-border bg-secondary py-5" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={index} className="flex items-center gap-8">
              <span className="text-sm font-medium uppercase tracking-widest text-primary">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>

      {/* Impact Stats - clean dividers on every breakpoint */}
      <div className="grid grid-cols-2 divide-x divide-y divide-border border-b border-border md:grid-cols-4 md:divide-y-0">
        {stats.map((stat) => (
          <CountUpStat key={stat.label} stat={stat} />
        ))}
      </div>

      {/* Full-bleed fingerprint moment */}
      <div
        ref={videoBlockRef}
        className="relative min-h-[560px] w-full overflow-hidden md:aspect-[21/9] md:min-h-0"
      >
        <Image
          src="/images/greenei-forest.png"
          alt="Dense green forest canopy"
          fill
          className="object-cover"
        />
        {/* Layered brand washes for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/40 to-teal/50 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />
        {/* Center glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 50% 50%, rgba(76,159,56,0.28), transparent 70%)",
          }}
        />
        {/* Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)",
          }}
        />

        {/* Rotating fingerprint arcs behind the copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{
            opacity: isInView ? 1 : 0,
            transition: "opacity 1.2s ease 300ms",
          }}
        >
          <FingerprintArcs tick={tick} />
        </div>

        {/* Pulsing rings radiating outward */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {[0, 1, 2].map((ring) => (
            <span
              key={ring}
              className="animate-ring-pulse absolute rounded-full border border-white/25"
              style={{
                width: "44vmin",
                height: "44vmin",
                animationDelay: `${ring * 1.15}s`,
              }}
            />
          ))}
        </div>

        {/* Copy + CTA */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-7 px-6 text-center md:gap-9">
          <p
            className="text-[11px] uppercase tracking-[0.3em] text-white/70"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? "translateY(0)" : "translateY(12px)",
              transition:
                "opacity 0.7s ease 100ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) 100ms",
            }}
          >
            Our promise
          </p>

          <p className="max-w-3xl text-3xl font-medium leading-snug text-white md:text-5xl lg:text-6xl text-balance">
            {headlineWords.map((word, index) => (
              <span key={index} className="inline-block overflow-hidden pb-1">
                <span
                  className={`inline-block ${word === "fingerprint" ? "text-[#A8E063]" : ""}`}
                  style={{
                    transform: isInView ? "translateY(0)" : "translateY(110%)",
                    opacity: isInView ? 1 : 0,
                    transition: `transform 0.7s cubic-bezier(0.22,1,0.36,1) ${index * 90}ms, opacity 0.7s ease ${index * 90}ms`,
                  }}
                >
                  {word}
                </span>
                {index < headlineWords.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
            <br />
            <span className="inline-block overflow-hidden pb-1">
              <span
                className="inline-block text-white"
                style={{
                  transform: isInView ? "translateY(0)" : "translateY(110%)",
                  opacity: isInView ? 1 : 0,
                  transition:
                    "transform 0.7s cubic-bezier(0.22,1,0.36,1) 500ms, opacity 0.7s ease 500ms",
                }}
              >
                Make yours{" "}
                <span className="relative inline-block">
                  green.
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#A8E063]"
                    style={{
                      transform: isInView ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left",
                      transition:
                        "transform 0.8s cubic-bezier(0.22,1,0.36,1) 1100ms",
                    }}
                  />
                </span>
              </span>
            </span>
          </p>

          <div
            className="flex flex-col items-center gap-3 sm:flex-row"
            style={{
              transform: isInView
                ? "translateY(0) scale(1)"
                : "translateY(20px) scale(0.95)",
              opacity: isInView ? 1 : 0,
              transition:
                "transform 0.7s cubic-bezier(0.22,1,0.36,1) 700ms, opacity 0.7s ease 700ms",
            }}
          >
            <Link
              href="#get-involved"
              className="rounded-full bg-white px-7 py-3 text-sm font-medium text-primary hover:bg-white/90 hover:shadow-xl"
            >
              Make your mark
            </Link>
            <Link
              href="#programs"
              className="rounded-full border border-white/40 px-7 py-3 text-sm font-medium text-white hover:bg-white/10"
            >
              See our programs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
