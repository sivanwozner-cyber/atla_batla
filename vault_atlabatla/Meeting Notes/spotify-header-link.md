# Spotify Header Link

## Overview
כפתור Spotify ירוק בהדר (`components/SiteHeader.tsx`), בנוסף לאייקון בפוטר. במובייל מוצג אייקון בלבד, ובתפריט ה-Sheet יש גם שורה מלאה. הכתובת מגיעה מ-`content.socials` (נערכת ב-`/admin/site`) דרך ה-prop `spotifyHref`; בלי קישור הכפתור לא מוצג.

## Open Questions
- חשבון Bright Data לא פעיל; צריך לבדוק חיוב ב-brightdata.com/cp/billing.

## Session Log

### 2026-12-30 — כפתור Spotify בהדר + סריקת חידושים [shipped]
- **What was done:** הכפתור נבנה בטיוטה `app/draft/spotify-header/`, קודם ונבדק ברוחב 320, 640 ו-1280. בסריקת הערוצים נמצאו שני פריטים שלא תועדו קודם: "Scrumbled Brains", טראק 6 באוסף Layla של Zera Records, 22.11.2026 (track ID `1888496598`, `zerarecords.bandcamp.com/track/scrumbled-brains`); ורמיקס של Atla Batla ל-"Sababa, funan, boom to the face" של Jungle Bamba, 20.11.2026 (Apple Music). שם האלבום הקרוב לפי TikTok של הלהקה: "The New Wave of Old School Sound", ב-Random Records, בלי תאריך.
- **Decisions:** ירוק המותג של Spotify ולא זהב, כדי להבדיל מ-Booking.
- **Notes / Caveats:** Tailwind מדלג על קבצים ב-`.gitignore`, ולכן מחלקות חדשות (כמו `bg-[#1ed760]`) לא נוצרות בעמודי `app/draft/` ונראות שם שבורות עד הקידום. הסריקה נעשתה בגישה ישירה לעמודים הציבוריים ולא ב-Bright Data. באוסף Suomisaundi Saved My Life Vol. 1 אין טראק של הלהקה.
- **Related:** [[music-eps-content-update]], [[draft-sandbox-environment]], [[social-media-contact-links]]

### 2026-12-30 — קרדיט בפוטר: Sisu underground [shipped]
- **What was done:** בשורה התחתונה של `components/SiteFooter.tsx`, "Negev underground" הוחלף ב-"Sisu underground" לבקשת המשתמשת.
- **Decisions:** רק הפוטר השתנה; "Negev" בשורה שמעל הלוגו ב-Hero נשאר.
- **Notes / Caveats:** השנה בפוטר נקבעת בזמן build, ולכן מתחלפת רק בדיפלוי הבא.
- **Related:** [[music-eps-content-update]], [[draft-sandbox-environment]]
