'use client';

import { artist, navItems } from '@/lib/content';

export default function Footer() {
  const goTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-6 py-14 md:px-12">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <p className="font-display text-3xl uppercase tracking-[0.15em] text-foreground">
            {artist.firstName} {artist.lastName}
          </p>

          <nav className="flex flex-wrap gap-6" aria-label="Footer">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => goTo(item.href)}
                className="link-editorial text-[12px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex gap-6 text-[12px] uppercase tracking-[0.2em] text-muted-foreground">
            <a
              href={artist.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial hover:text-foreground"
            >
              Instagram
            </a>
            <a
              href={artist.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial hover:text-foreground"
            >
              YouTube
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border pt-8 text-[11px] uppercase tracking-[0.25em] text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} {artist.name}</span>
          <span>{artist.location}</span>
        </div>
      </div>
    </footer>
  );
}
