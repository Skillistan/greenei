"use client";

import Link from "next/link";
import Image from "next/image";

const siteLinks = [
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Gallery", href: "#gallery" },
  { label: "Get Involved", href: "#get-involved" },
];

const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export function FooterSection() {
  return (
    <footer className="bg-background">
      <div className="border-t border-border px-6 py-14 md:px-12 lg:px-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/greenei-icon.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
              </span>
              <span className="flex flex-col">
                <span className="text-xl font-semibold leading-none tracking-tighter text-primary">
                  Green
                  <span className="font-light text-accent">EI</span>
                </span>
                <span className="mt-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                  Green Environment Impact Foundation
                </span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              A non-profit inspiring action today for a more sustainable
              tomorrow through climate action, education, conservation, and
              youth empowerment.
            </p>
          </div>

          {/* Site links */}
          <nav aria-label="Footer" className="flex flex-col gap-3">
            {siteLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="link-underline w-fit text-sm text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border px-6 py-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 GreenEI Foundation. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="link-underline text-xs text-muted-foreground hover:text-foreground"
              >
                {social.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
