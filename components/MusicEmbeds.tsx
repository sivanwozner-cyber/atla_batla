// PRD §4.3 — EPs ב-Bandcamp (Random Records). התוכן נטען מה-store (נערך ב-/admin/music).
// שמות הטראקים נשמרים בדיוק כפי שהם, כולל שגיאות כתיב מכוונות — אסור "לתקן".
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { FaBandcamp } from "react-icons/fa6";
import type { SiteContent } from "@/lib/content";

// טראק בודד מזוהה לפי /track/ בקישור, ואז albumId הוא ה-track ID של Bandcamp.
// נגזר מה-href ולא משדה חדש, כי שמירה ב-/admin/music מפילה שדות לא מוכרים.
const isSingle = (href: string) => href.includes("/track/");

export function MusicEmbeds({ music }: { music: SiteContent["music"] }) {
  // EPs למעלה, סינגלים מתחת; בתוך כל קבוצה נשמר הסדר מהתוכן
  const albums = music.eps.filter((ep) => !isSingle(ep.href));
  const singles = music.eps.filter((ep) => isSingle(ep.href));
  // מספר אי-זוגי של EPs: האחרון נפרש על כמה שורות, והסינגלים ממלאים את הטור לידו
  const spanIndex = albums.length % 2 === 1 ? albums.length - 1 : -1;

  return (
    <section id="music" className="scroll-mt-14 px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="wordmark text-4xl sm:text-5xl">Music</h2>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[...albums, ...singles].map((ep, i) => (
            <Reveal key={ep.id} delay={i * 0.08} className={cn(
                "@container",
                i === spanIndex && "sm:row-span-2 lg:row-span-3"
              )}
            >
              <div className="flex flex-col rounded-2xl border border-white/10 bg-card p-4">
                <iframe
                  title={`${ep.title} — Atla Batla on Bandcamp`}
                  className={cn(
                    "w-full rounded-xl border-0",
                    !isSingle(ep.href) && "aspect-square"
                  )}
                  style={isSingle(ep.href) ? { height: 120 } : undefined}
                  src={`https://bandcamp.com/EmbeddedPlayer/${isSingle(ep.href) ? "track" : "album"}=${ep.albumId}/size=large/bgcol=181a1f/linkcol=e0a343/${isSingle(ep.href) ? "tracklist=false/" : ""}artwork=small/transparent=true/`}
                  seamless
                  loading="lazy"
                />
                {/* הנגן של Bandcamp מסתיר את העטיפה כשהוא צר מ-400px (כרטיס של 434px).
                    מתחת לסף השורה עולה מעל הנגן ומציגה את העטיפה בעצמה. */}
                <div className="order-first mb-4 flex items-center gap-4 @min-[434px]:order-none @min-[434px]:mt-4 @min-[434px]:mb-0">
                  {ep.cover && (
                    <Image
                      src={ep.cover}
                      alt={`${ep.title} cover`}
                      width={112}
                      height={112}
                      unoptimized
                      className="size-28 shrink-0 rounded-xl @min-[434px]:hidden"
                    />
                  )}
                  <div className="flex min-w-0 flex-1 flex-col items-start gap-2 @min-[434px]:flex-row @min-[434px]:items-center @min-[434px]:justify-between">
                    <h3 className="font-display text-xl">{ep.title}</h3>
                    <a
                      href={ep.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-cyan transition-colors hover:text-gold"
                    >
                      <FaBandcamp /> Bandcamp
                    </a>
                  </div>
                </div>
                {ep.tracks.length > 0 && (
                <ol className="mt-3 space-y-1 text-sm text-cream/60">
                  {ep.tracks.map((track, t) => (
                    <li key={track} className="flex gap-2">
                      <span className="text-cream/30 tabular-nums">
                        {String(t + 1).padStart(2, "0")}
                      </span>
                      {track}
                    </li>
                  ))}
                </ol>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
