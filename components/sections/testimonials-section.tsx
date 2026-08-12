"use client";

import Image from "next/image";

export function TestimonialsSection() {
  return (
    <section id="about" className="bg-background">
      {/* Large Text Statement */}
      <div className="px-6 py-24 md:px-12 md:py-32 lg:px-20 lg:py-40">
        <p className="mx-auto max-w-5xl text-2xl leading-relaxed text-foreground md:text-3xl lg:text-[2.5rem] lg:leading-snug text-pretty">
          GreenEI Foundation is a purpose-driven organization committed to
          building a greener, healthier, and more sustainable future for
          people, and for the planet we all share.
        </p>
      </div>

      {/* Mission Image */}
      <div className="relative aspect-[16/9] w-full">
        <Image
          src="/images/greenei-sunrise.png"
          alt="Sunrise over a misty green forest valley"
          fill
          className="object-cover"
        />
        {/* Fade gradient overlay - background at bottom fading to transparent at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>
    </section>
  );
}
