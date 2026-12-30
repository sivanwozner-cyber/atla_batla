# Spotify Header Link

## Overview
כפתור Spotify ירוק בהדר (`components/SiteHeader.tsx`), בנוסף לאייקון בפוטר. במובייל מוצג אייקון בלבד, ובתפריט ה-Sheet יש גם שורה מלאה. הכתובת מגיעה מ-`content.socials` (נערכת ב-`/admin/site`) דרך ה-prop `spotifyHref`; בלי קישור הכפתור לא מוצג.

## Open Questions
- הופעה חדשה ממתינה להחלטה: Back2Mad Purim Festival, 26-27.3.2027 (לפי הפלייר ב-`next shows/`, Atla Batla בליינאפ). לא נמצא לה אימות ברשת.
- שחרורים שעדיין לא באתר: חמישה שמתועדים ב-branch `claude/focused-ptolemy-40t51d`, ועוד שניים שנמצאו בסשן הזה (ראו למטה). קבצי הטיוטה שלהם מהענן לא קיימים מקומית.
- חשבון Bright Data לא פעיל; צריך לבדוק חיוב ב-brightdata.com/cp/billing.

## Session Log

### 2026-12-30 — כפתור Spotify בהדר + סריקת חידושים [shipped]
- **What was done:** הכפתור נבנה בטיוטה `app/draft/spotify-header/`, קודם ונבדק ברוחב 320, 640 ו-1280. בסריקת הערוצים נמצאו שני פריטים שלא תועדו קודם: "Scrumbled Brains", טראק 6 באוסף Layla של Zera Records, 22.11.2026 (track ID `1888496598`, `zerarecords.bandcamp.com/track/scrumbled-brains`); ורמיקס של Atla Batla ל-"Sababa, funan, boom to the face" של Jungle Bamba, 20.11.2026 (Apple Music). שם האלבום הקרוב לפי TikTok של הלהקה: "The New Wave of Old School Sound", ב-Random Records, בלי תאריך.
- **Decisions:** ירוק המותג של Spotify ולא זהב, כדי להבדיל מ-Booking.
- **Notes / Caveats:** Tailwind מדלג על קבצים ב-`.gitignore`, ולכן מחלקות חדשות (כמו `bg-[#1ed760]`) לא נוצרות בעמודי `app/draft/` ונראות שם שבורות עד הקידום. הסריקה נעשתה בגישה ישירה לעמודים הציבוריים ולא ב-Bright Data. באוסף Suomisaundi Saved My Life Vol. 1 אין טראק של הלהקה.
- **Related:** [[music-eps-content-update]], [[draft-sandbox-environment]], [[social-media-contact-links]]
