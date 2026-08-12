"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const sideImages = [
  {
    src: "/images/greenei-forest.png",
    alt: "Sunbeams through a dense rainforest canopy",
    position: "left",
    span: 1,
  },
  {
    src: "/images/greenei-youth.png",
    alt: "Young volunteers holding tree saplings",
    position: "left",
    span: 1,
  },
  {
    src: "/images/greenei-river.png",
    alt: "Clear turquoise river winding through mangroves",
    position: "right",
    span: 1,
  },
  {
    src: "/images/greenei-garden.png",
    alt: "Community garden with raised beds and solar panels",
    position: "right",
    span: 1,
  },
];

const headlineLines = ["Where green", "begins."];

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = window.innerHeight * 2;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Text fades out first (0 to 0.2)
  const textOpacity = Math.max(0, 1 - scrollProgress / 0.2);

  // Image transforms start after text fades (0.2 to 1)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));

  // Smooth interpolations
  const centerWidth = 100 - imageProgress * 58; // 100% to 42%
  const sideWidth = imageProgress * 22; // 0% to 22%
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + imageProgress * 100; // -100% to 0%
  const sideTranslateRight = 100 - imageProgress * 100; // 100% to 0%
  const borderRadius = imageProgress * 24; // 0px to 24px
  const gap = imageProgress * 16; // 0px to 16px

  // Bento shrinks below the fixed navbar so nothing collides with it
  const topClearance = imageProgress * 88; // 0px to 88px

  return (
    <section className="relative bg-background">
      {/* Sticky scroll stage - scoped so it releases before the tagline below */}
      <div ref={sectionRef} className="relative" style={{ height: "300vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="flex h-full w-full items-center justify-center">
            {/* Bento Grid Container */}
            <div
              className="relative flex h-full w-full items-stretch justify-center"
              style={{
                gap: `${gap}px`,
                paddingLeft: `${imageProgress * 16}px`,
                paddingRight: `${imageProgress * 16}px`,
                paddingTop: `${topClearance}px`,
                paddingBottom: `${imageProgress * 24}px`,
              }}
            >
              {/* Left Column */}
              <div
                className="flex flex-col will-change-transform"
                style={{
                  width: `${sideWidth}%`,
                  gap: `${gap}px`,
                  transform: `translateX(${sideTranslateLeft}%)`,
                  opacity: sideOpacity,
                }}
              >
                {sideImages
                  .filter((img) => img.position === "left")
                  .map((img, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden will-change-transform"
                      style={{
                        flex: img.span,
                        borderRadius: `${borderRadius}px`,
                      }}
                    >
                      <Image
                        src={img.src || "/placeholder.svg"}
                        alt={img.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
              </div>

              {/* Main Hero Image - Center */}
              <div
                className="relative overflow-hidden will-change-transform"
                style={{
                  width: `${centerWidth}%`,
                  height: "100%",
                  flex: "0 0 auto",
                  borderRadius: `${borderRadius}px`,
                }}
              >
                <Image
                  src="/images/greenei-hero.png"
                  alt="Community volunteers planting trees on a green hillside at golden hour"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Legibility gradients */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/25"
                  style={{ opacity: textOpacity }}
                />

                {/* Landing copy - bottom left, editorial */}
                <div
                  className="absolute inset-0 flex flex-col justify-end px-6 pb-16 md:px-12 md:pb-20 lg:px-16"
                  style={{ opacity: textOpacity }}
                >
                  <p
                    className="animate-[slideUp_0.8s_ease-out_forwards] text-xs uppercase tracking-[0.25em] text-white/80 opacity-0 md:text-sm"
                    style={{ animationDelay: "0.15s" }}
                  >
                    Green Environment Impact Foundation
                  </p>
                  <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl lg:text-8xl">
                    {headlineLines.map((line, lineIndex) => (
                      <span key={lineIndex} className="block overflow-hidden">
                        <span
                          className="inline-block animate-[slideUp_0.9s_cubic-bezier(0.22,1,0.36,1)_forwards] opacity-0"
                          style={{ animationDelay: `${0.3 + lineIndex * 0.12}s` }}
                        >
                          {line}
                        </span>
                      </span>
                    ))}
                  </h1>
                  <div
                    className="mt-8 flex flex-wrap items-center gap-4 animate-[slideUp_0.8s_ease-out_forwards] opacity-0"
                    style={{ animationDelay: "0.65s" }}
                  >
                    <Link
                      href="#get-involved"
                      className="rounded-full bg-white px-6 py-3 text-sm font-medium text-primary hover:bg-white/90 hover:shadow-lg"
                    >
                      Get involved
                    </Link>
                    <Link
                      href="#programs"
                      className="link-underline text-sm font-medium text-white/90 hover:text-white"
                    >
                      Explore our programs
                    </Link>
                  </div>
                </div>

                {/* Scroll hint */}
                <div
                  className="absolute bottom-6 right-6 hidden items-center gap-2 text-xs uppercase tracking-widest text-white/70 md:flex"
                  style={{ opacity: textOpacity }}
                >
                  <span>Scroll</span>
                  <span className="block h-8 w-px animate-pulse bg-white/60" />
                </div>
              </div>

              {/* Right Column */}
              <div
                className="flex flex-col will-change-transform"
                style={{
                  width: `${sideWidth}%`,
                  gap: `${gap}px`,
                  transform: `translateX(${sideTranslateRight}%)`,
                  opacity: sideOpacity,
                }}
              >
                {sideImages
                  .filter((img) => img.position === "right")
                  .map((img, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden will-change-transform"
                      style={{
                        flex: img.span,
                        borderRadius: `${borderRadius}px`,
                      }}
                    >
                      <Image
                        src={img.src || "/placeholder.svg"}
                        alt={img.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tagline Section - outside the sticky stage so nothing overlaps it */}
      <div className="relative z-10 bg-background px-6 py-28 md:px-12 md:py-36 lg:px-20 lg:py-44">
        <p className="mx-auto max-w-2xl text-center text-2xl leading-relaxed text-muted-foreground md:text-3xl lg:text-[2.5rem] lg:leading-snug text-balance">
          Inspiring action today
          <br />
          for a more sustainable tomorrow.
        </p>
      </div>
    </section>
  );
}
