"use client";

import {
  HandHeart,
  HeartHandshake,
  Megaphone,
  GraduationCap,
  Handshake,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";

const ways = [
  {
    id: 1,
    name: "Volunteer",
    description: "Join tree drives, cleanups, and field programs near you.",
    action: "Sign up",
    icon: HandHeart,
    tone: "primary" as const,
  },
  {
    id: 2,
    name: "Donate",
    description: "Fund saplings, workshops, and community resilience projects.",
    action: "Give today",
    icon: HeartHandshake,
    tone: "accent" as const,
  },
  {
    id: 3,
    name: "Youth Fellowship",
    description: "A leadership pathway for young environmental changemakers.",
    action: "Apply",
    icon: GraduationCap,
    tone: "teal" as const,
  },
  {
    id: 4,
    name: "Partner With Us",
    description: "Institutions and companies co-creating lasting impact.",
    action: "Collaborate",
    icon: Handshake,
    tone: "teal" as const,
  },
  {
    id: 5,
    name: "Advocate",
    description: "Amplify campaigns and bring the message to your community.",
    action: "Spread the word",
    icon: Megaphone,
    tone: "primary" as const,
  },
  {
    id: 6,
    name: "Attend an Event",
    description: "Workshops, seminars, and green days open to everyone.",
    action: "See calendar",
    icon: CalendarDays,
    tone: "accent" as const,
  },
];

const toneStyles = {
  primary: {
    iconWrap: "bg-primary text-primary-foreground",
    pattern: "text-primary",
    action: "text-primary",
    edge: "bg-primary",
  },
  accent: {
    iconWrap: "bg-accent text-accent-foreground",
    pattern: "text-accent",
    action: "text-accent",
    edge: "bg-accent",
  },
  teal: {
    iconWrap: "bg-teal text-teal-foreground",
    pattern: "text-teal",
    action: "text-teal",
    edge: "bg-teal",
  },
};

export function CollectionSection() {
  return (
    <section id="get-involved" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-16 md:px-12 lg:px-20 md:py-10">
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          Ways to Get Involved
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Your footprint can grow something. Pick a path and start today.
        </p>
      </div>

      {/* Mobile: compact vertical stack, no sideways scrolling */}
      <div className="flex flex-col gap-3 px-6 pb-20 md:hidden">
        {ways.map((way) => {
          const tone = toneStyles[way.tone];
          const Icon = way.icon;
          return (
            <a
              key={way.id}
              href="#"
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-card p-5 active:scale-[0.99]"
            >
              {/* Colored edge */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 h-full w-1 ${tone.edge}`}
              />
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tone.iconWrap}`}
              >
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold text-foreground">
                  {way.name}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {way.description}
                </span>
              </span>
              <ArrowRight
                size={18}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${tone.action}`}
              />
            </a>
          );
        })}
      </div>

      {/* Desktop: 3D tilt grid */}
      <div className="hidden gap-6 pb-24 md:grid md:grid-cols-3 md:px-12 lg:px-20">
        {ways.map((way) => {
          const tone = toneStyles[way.tone];
          const Icon = way.icon;
          return (
            <TiltCard key={way.id}>
              <div className="group relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgba(20,83,45,0.25)]">
                <div
                  aria-hidden="true"
                  className={`pattern-rings pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.14] ${tone.pattern}`}
                />
                <div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full ${tone.iconWrap}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div className="relative pt-10">
                  <h3 className="text-xl font-semibold text-foreground">
                    {way.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {way.description}
                  </p>
                  <p
                    className={`mt-4 flex items-center gap-1.5 text-sm font-medium transition-transform duration-300 group-hover:translate-x-1 ${tone.action}`}
                  >
                    {way.action}
                    <ArrowRight size={15} aria-hidden="true" />
                  </p>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
