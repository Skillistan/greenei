"use client";

import {
  ThermometerSun,
  BookOpen,
  Users,
  Sprout,
  TreePine,
  FlaskConical,
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";

const programs = [
  {
    title: "Climate Action",
    tag: "Mitigation & Resilience",
    description:
      "Community-led emissions awareness, clean energy adoption, and resilience planning for a changing climate.",
    icon: ThermometerSun,
    tone: "primary" as const,
  },
  {
    title: "Environmental Education",
    tag: "Knowledge",
    description:
      "School programs, field workshops, and open resources that turn environmental awareness into everyday habits.",
    icon: BookOpen,
    tone: "accent" as const,
  },
  {
    title: "Community Engagement",
    tag: "Collective Action",
    description:
      "Cleanups, green drives, and neighborhood initiatives that bring people together around shared spaces.",
    icon: Users,
    tone: "teal" as const,
  },
  {
    title: "Youth Empowerment",
    tag: "Next Generation",
    description:
      "Fellowships, mentorship, and leadership pathways that put young changemakers at the front of the movement.",
    icon: Sprout,
    tone: "accent" as const,
  },
  {
    title: "Conservation",
    tag: "Ecosystems",
    description:
      "Reforestation, mangrove restoration, and habitat protection that keep biodiversity thriving.",
    icon: TreePine,
    tone: "primary" as const,
  },
  {
    title: "Research & Capacity Building",
    tag: "Evidence",
    description:
      "Data, field research, and training that strengthen institutions and guide sustainable development.",
    icon: FlaskConical,
    tone: "teal" as const,
  },
];

const toneStyles = {
  primary: {
    iconWrap: "bg-primary text-primary-foreground",
    pattern: "text-primary",
    tag: "text-primary",
  },
  accent: {
    iconWrap: "bg-accent text-accent-foreground",
    pattern: "text-accent",
    tag: "text-accent",
  },
  teal: {
    iconWrap: "bg-teal text-teal-foreground",
    pattern: "text-teal",
    tag: "text-teal",
  },
};

export function FeaturedProductsSection() {
  return (
    <section id="programs" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 text-center md:px-12 md:py-28 lg:px-20 lg:py-32 lg:pb-20">
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
          Seven Pillars.
          <br />
          One Sustainable Tomorrow.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground">
          Our Programs
        </p>
      </div>

      {/* Programs Grid - pattern tiles echoing the fingerprint mark */}
      <div className="grid grid-cols-1 gap-4 px-6 pb-20 md:grid-cols-2 lg:grid-cols-3 md:px-12 lg:px-20">
        {programs.map((program) => {
          const tone = toneStyles[program.tone];
          const Icon = program.icon;
          return (
            <TiltCard key={program.title}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-[0_12px_40px_-12px_rgba(20,83,45,0.25)]">
                {/* Fingerprint-inspired ring pattern */}
                <div
                  aria-hidden="true"
                  className={`pattern-rings pointer-events-none absolute inset-0 opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.14] ${tone.pattern}`}
                />

                <div className="relative">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${tone.iconWrap}`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <p
                    className={`mt-8 text-xs uppercase tracking-widest ${tone.tag}`}
                  >
                    {program.tag}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">
                    {program.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {program.description}
                  </p>
                </div>
              </div>
            </TiltCard>
          );
        })}
      </div>

      {/* Seventh pillar - full-width band */}
      <div className="px-6 pb-28 md:px-12 lg:px-20">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-10 md:p-14">
          <div
            aria-hidden="true"
            className="pattern-veins pointer-events-none absolute inset-0 text-primary-foreground opacity-10"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary-foreground/70">
                The seventh pillar
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-primary-foreground md:text-3xl">
                Sustainable Development
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/80">
                Everything we do comes together here: practical, lasting
                solutions that let communities grow without costing the planet.
              </p>
            </div>
            <a
              href="#get-involved"
              className="shrink-0 rounded-full bg-background px-6 py-3 text-sm font-medium text-primary transition-opacity hover:opacity-85"
            >
              Join the mission
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
