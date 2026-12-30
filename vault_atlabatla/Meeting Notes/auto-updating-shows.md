# Auto-Updating Shows

## Overview
עדכון אוטומטי של מקטע Upcoming Shows מיומן Google ציבורי (פיד iCal, משתנה סביבה `SHOWS_ICS_URL`), בלי דיפלוי. `lib/shows-feed.ts` קורא את היומן, ממזג עם ההופעות הידניות מ-`data/site-content.json`, והעמוד מתרענן כל שעה (`revalidate = 3600`). סטטוס: טיוטה ב-`app/draft/music-and-shows/`, טרם קודם. באתר החי העמוד סטטי לגמרי, ולכן הופעות שעברו נשארות מוצגות עד הדיפלוי הבא.

## Open Questions
- המשתמשת צריכה ליצור יומן ולהגדיר `SHOWS_ICS_URL` ב-Vercel. בלי זה הופעות שעברו ייעלמו לבד, אבל חדשות לא יתווספו.
- שמירה ב-`/admin` כותבת לקובץ מקומי (`saveContent` ב-`lib/content.ts`), ומערכת הקבצים ב-Vercel היא לקריאה בלבד. לפי הקוד השמירה באתר החי צפויה להיכשל; לא נבדק בפועל.
- אירוע חוזר (RRULE) מוצג רק במועד הראשון.

## Session Log

### 2026-12-30 — פיד יומן בטיוטה [wip]
- **What was done:** אומת שהאתר החי מציג את Back2Mad (12.9.2026) כ-"Next up" גם ב-30.12. נבנה `shows-feed.ts` (מסומן `@promote-to: lib/shows-feed.ts`) ועמוד טיוטה עם אירועי דוגמה. נבדק ב-build ו-`next start` בעותק נפרד: שינוי ביומן הופיע בלי דיפלוי, הופעה שעברה נעלמה, וכשהיומן החזיר 500 נשאר העמוד התקין האחרון.
- **Decisions:** יומן ולא scraping של רשתות: הלהקה לא מפרסמת לוח הופעות מסודר, ו-scraping שביר. בתקלה בזמן רענון זורקים שגיאה כדי ש-Next ישמור את העמוד האחרון; ב-build חוזרים להופעות הידניות.
- **Notes / Caveats:** בקידום צריך להוסיף ידנית ל-`app/page.tsx`: `export const revalidate = 3600` ו-`shows={await getShows(content.shows)}`.
- **Related:** [[music-eps-content-update]], [[draft-sandbox-environment]], [[vercel-deploy-health]]
