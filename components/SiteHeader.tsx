"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import { FaSpotify } from "react-icons/fa6";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#shows", label: "Shows" },
  { href: "#music", label: "Music" },
  { href: "#about", label: "About" },
];

// הדר sticky (PRD §4) — wordmark משמאל, ניווט עוגנים מימין, כפתור Booking בולט,
// ובמובייל תפריט Sheet (shadcn/Base UI).
// spotifyHref מגיע מ-content.socials (נערך ב-/admin/site); בלי קישור הכפתור לא מוצג.
export function SiteHeader({ spotifyHref }: { spotifyHref?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-white/10 bg-night/70 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <a
          href="#top"
          aria-label="Atla Batla — back to top"
          className="flex items-center"
        >
          <Image
            src="/generated/wordmark.png"
            alt="Atla Batla"
            width={2340}
            height={1755}
            sizes="48px"
            className="h-10 w-auto"
          />
        </a>

        <div className="flex items-center gap-2.5 sm:gap-4">
          <nav className="hidden items-center gap-6 sm:mr-2 sm:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-bold uppercase tracking-wide text-cream/80 transition-colors hover:text-gold"
              >
                {n.label}
              </a>
            ))}
          </nav>

          {/* Spotify — ירוק מותג; במובייל אייקון בלבד, מ-sm גם טקסט */}
          {spotifyHref && (
            <a
              href={spotifyHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Listen on Spotify"
              className="flex h-9 min-w-9 items-center justify-center gap-2 rounded-lg bg-[#1ed760] text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-[#3be477] sm:px-4"
            >
              <FaSpotify className="size-5" aria-hidden />
              <span className="hidden sm:inline">Spotify</span>
            </a>
          )}

          {/* כפתור Booking בולט — גלוי גם במובייל, לצד תפריט ה-Sheet */}
          <a
            href="#booking"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-9 px-4 text-sm font-bold uppercase tracking-wide"
            )}
          >
            Booking
          </a>

          <div className="sm:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "text-cream"
                )}
              >
                <Menu />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="border-white/10 bg-night text-cream"
              >
                <SheetTitle className="px-4 pt-5">
                  <Image
                    src="/generated/wordmark.png"
                    alt="Atla Batla"
                    width={2340}
                    height={1755}
                    sizes="40px"
                    className="h-8 w-auto"
                  />
                </SheetTitle>
                <nav className="mt-4 flex flex-col gap-1 px-2">
                  {[...NAV, { href: "#booking", label: "Booking" }].map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-4 py-3 text-lg font-bold uppercase tracking-wide text-cream/90 transition-colors hover:bg-white/5 hover:text-gold"
                    >
                      {n.label}
                    </a>
                  ))}
                  {spotifyHref && (
                    <a
                      href={spotifyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-lg font-bold uppercase tracking-wide text-[#1ed760] transition-colors hover:bg-white/5"
                    >
                      <FaSpotify className="size-6" aria-hidden />
                      Spotify
                    </a>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
