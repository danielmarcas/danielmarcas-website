import Image from "next/image";

export default function Home() {
  return (
    <div className="dot-grid min-h-screen px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        {/* Name */}
        <h1 className="animate-fade-up delay-1 text-center text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
          <span>Daniel</span>{" "}
          <span className="text-accent">Marcas</span>
        </h1>

        {/* Tagline */}
        <p
          className="animate-fade-up delay-2 mt-4 max-w-sm text-center text-xl leading-snug sm:mt-6 sm:max-w-lg sm:text-3xl md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Helping companies implement AI &amp; automations to accelerate revenue
          growth and maximise profits
        </p>

        {/* Social pills */}
        <div className="animate-fade-up delay-3 mt-8 flex flex-wrap justify-center gap-3">
          <SocialPill
            href="https://linkedin.com"
            label="LinkedIn"
            icon={<LinkedInIcon />}
          />
          <SocialPill
            href="https://youtube.com"
            label="YouTube"
            icon={<YouTubeIcon />}
          />
          <SocialPill
            href="https://instagram.com"
            label="Instagram"
            icon={<InstagramIcon />}
          />
          <SocialPill
            href="https://x.com"
            label="X"
            icon={<XIcon />}
          />
        </div>

        {/* CTA Cards */}
        <div className="mt-10 flex w-full flex-col gap-4">
          {/* GrowthArk */}
          <a
            href="#"
            className="animate-fade-up delay-4 group flex w-full items-center justify-between rounded-2xl border border-card-border bg-card px-5 py-4 transition-all duration-200 hover:shadow-lg hover:border-accent/30 sm:px-6 sm:py-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground overflow-hidden">
                <Image
                  src="/growthark-icon.svg"
                  alt="GrowthArk"
                  width={36}
                  height={36}
                />
              </div>
              <div>
                <span className="block text-lg font-semibold">GrowthArk</span>
                <span className="block text-sm text-muted">
                  AI consultancy &amp; implementation
                </span>
              </div>
            </div>
            <span className="rounded-full border border-card-border bg-background px-4 py-2 text-sm font-medium transition-colors group-hover:bg-accent group-hover:text-white group-hover:border-accent sm:px-5">
              Learn More
            </span>
          </a>

          {/* Join the Team */}
          <a
            href="#"
            className="animate-fade-up delay-4 group flex w-full items-center justify-between rounded-2xl border border-card-border bg-card px-5 py-4 transition-all duration-200 hover:shadow-lg hover:border-accent/30 sm:px-6 sm:py-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-white">
                <TeamIcon />
              </div>
              <div>
                <span className="block text-lg font-semibold">
                  Join the Team
                </span>
                <span className="block text-sm text-muted">
                  We&apos;re hiring talented people
                </span>
              </div>
            </div>
            <span className="rounded-full border border-card-border bg-background px-4 py-2 text-sm font-medium transition-colors group-hover:bg-foreground group-hover:text-white group-hover:border-foreground sm:px-5">
              Apply Now
            </span>
          </a>

          {/* Book a Call */}
          <a
            href="#"
            className="animate-fade-up delay-5 group flex w-full items-center justify-between rounded-2xl border border-card-border bg-card px-5 py-4 transition-all duration-200 hover:shadow-lg hover:border-accent/30 sm:px-6 sm:py-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent">
                <CalendarIcon />
              </div>
              <div>
                <span className="block text-lg font-semibold">Book a Call</span>
                <span className="block text-sm text-muted">
                  Let&apos;s discuss your AI transition
                </span>
              </div>
            </div>
            <span className="rounded-full border border-card-border bg-background px-4 py-2 text-sm font-medium transition-colors group-hover:bg-accent group-hover:text-white group-hover:border-accent sm:px-5">
              Schedule
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

function SocialPill({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
    >
      {icon}
      {label}
    </a>
  );
}

function TeamIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-6 8c0-2.67 5.33-4 6-4s6 1.33 6 4v1H6v-1zm12.5-8.5c1.38 0 2.5-1.12 2.5-2.5s-1.12-2.5-2.5-2.5-2.5 1.12-2.5 2.5 1.12 2.5 2.5 2.5zm-1 2.08c.55-.07 1.13-.08 1.7-.08.96 0 3.3.34 3.8 2v1.4h-3.5c0-1.2-.52-2.29-1.38-3.08l-.62-.24zM5.5 11.5C6.88 11.5 8 10.38 8 9S6.88 6.5 5.5 6.5 3 7.62 3 9s1.12 2.5 2.5 2.5zm1 2.08C5.95 13.51 5.37 13.5 4.8 13.5c-.96 0-3.3.34-3.8 2v1.4h3.5c0-1.2.52-2.29 1.38-3.08l.62-.24z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}
