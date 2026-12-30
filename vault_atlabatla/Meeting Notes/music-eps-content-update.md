# Music EPs Content Update

## Overview
תהליך לעדכון מקטע ה-Music (`data/site-content.json` → `music.eps`, נערך גם דרך `/admin/music`) כשיוצא שחרור חדש. איתור השחרור נעשה בפועל דרך scraping (Bright Data connector: `scrape_as_markdown`/`scrape_as_html`/`search_engine`) על Bandcamp/Facebook/Instagram — לא הייתה לינק ישיר מהמשתמשת. תוצאת ה-scrape מוזרקת לטיוטה (`app/draft/`) לפי מדיניות draft-first; קידום בפועל ל-`data/site-content.json` (ומשם לורסל) קורה רק בהוראה מפורשת.

## Open Questions
- 5 שחרורים (אוג'-דצמ' 2026) מוכנים בטיוטה `app/draft/music-and-shows/` וממתינים ל"לדחוף לורסל". הטיוטה gitignored ונמצאת רק בקונטיינר של הסשן; אם נעלמה, הפרטים לשחזור ברשומה מ-2026-12-30.
- `music.intro` לא מוצג באתר (רק באדמין), והנוסח "שלושה שחרורים" יתיישן אחרי הקידום.
- אלבום מלא ראשון בדרך ב-Random Records, לפי האינסטגרם של הלהקה (19-24.12.2026), בלי תאריך. לבדוק ולהוסיף כשיוצא.
- לא נבדק אם Atla Batla באוספים של Zera Records (Layla, Suomisaundi Saved My Life Vol. 1).

## Session Log

### 2026-07-05 — איתור ותצוגת-טיוטה של EP חדש: Starlight Distortion [wip]
- **What was done:** המשתמשת ביקשה לעדכן EP חדש שיצא, בלי לתת קישור, וביקשה שימוש בקונקטור Bright Data לאיתור. חיפוש ב-`atlabatla.bandcamp.com` ו-`randomrecords.bandcamp.com` (הלייבלים הקיימים באתר) לא העלה שחרור חדש מעבר למה שכבר קיים באתר (Smoke This EP, Funk Them All). חיפוש רחב יותר (`search_engine` + Facebook group "Suomisaundi «» Spugedelic trance") העלה שחרור מ-4.7.2026: **"Starlight Distortion"** — שיתוף פעולה בין Sattel Battle ל-Atla Batla, יצא תחת לייבל חדש **Zera Records** (`zerarecords.bandcamp.com`), לא Random Records. 4 טראקים: Temporary Enlightment (08:16), Acid Ducks (06:10), Starlight Distortion (06:44), Negev Chemicals (08:32). Album ID לאמבד (`442056697`) נשלף מ-`scrape_as_html` (meta `bc-page-properties`/JSON-LD). נבנתה טיוטה תחת `app/draft/music-starlight-distortion/page.tsx` — עותק מינימלי (SiteHeader+MusicEmbeds+SiteFooter) שמזריק את ה-EP החדש לרשימת ה-`eps` הקיימת מ-`getContent()` בלי לגעת ב-`data/site-content.json`. אומת ב-Preview: העמבד נטען (artwork+פלייר+רשימת טראקים תקינה), אין שגיאות קונסולה חדשות. המשתמשת ביקשה שסדר התצוגה יהיה שם-אלבום ואז אמנים — עודכן `ep.title` ל-`"Starlight Distortion — Sattel Battle Vs. Atla Batla"` (השם ב-Bandcamp עצמו הוא ההפך: artist-first).
- **Decisions:** (1) לא נגעתי ב-`data/site-content.json` בהתאם למדיניות draft-first ב-`CLAUDE.md` — למרות שקיים `/admin/music` כמנגנון legit לעדכון תוכן כזה, ההוראה לא כללה "לדחוף לורסל" במפורש. (2) בניתי עמוד טיוטה ממוקד (לא הרחבתי את ה-playground הקיים) כי זה שינוי-תוכן נקודתי, לא שינוי מבנה עמוד. (3) לא "תיקנתי" את שם הטראק "Temporary Enlightment" (איות לא-סטנדרטי) — תואם למדיניות הקיימת בקוד לשמור שמות טראקים כפי שהם. (4) סדר "אלבום ואז אמנים" יושם ב-`ep.title` (שדה תצוגה בלבד) — לא ב-`href`/`albumId`, ולא בטקסט שמוטמע בתוך פלייר ה-Bandcamp עצמו (מגיע מ-Bandcamp, לא בשליטתנו).
- **Notes / Caveats:** ה-EP השני על הבנדקמפ של הלהקה עצמה (`atlabatla.bandcamp.com`) — שני סינגלים בודדים מ-9/2025 ("Lyrical Flow", "Once Upone A Time In The Negev") — לא EP מאוגד ולא רלוונטי כאן.
- **Related:** [[draft-sandbox-environment]], [[project-skeleton-and-documentation]]

### 2026-07-05 — תיקון-טיוטה לשגיאת hydration ב-MusicEmbeds [wip]
- **What was done:** בזמן בניית הטיוטה למעלה נצפתה שגיאת hydration חוזרת (React) ב-`components/MusicEmbeds.tsx` בעמוד הבית האמיתי: `<a href={ep.href}>` בתוך `<iframe>` (fallback-children ישן) גורם ל-mismatch server/client, כי דפדפנים לא שומרים את ה-children של iframe באופן עקבי בזמן hydration. המשתמשת ביקשה לטפל. נוצר `app/draft/music-starlight-distortion/MusicEmbeds.draft.tsx` (מסומן `// @promote-to: components/MusicEmbeds.tsx`) — עותק זהה לקומפוננטה האמיתית, רק ש-`<iframe>` הפך ל-self-closing (הוסר ה-`<a>` הפנימי; הוא ממילא מיותר — יש קישור "Bandcamp" תקין מתחת לפלייר). עמוד הטיוטה עודכן לייבא מהעותק המקומי. אומת ב-Preview: אין שגיאות קונסולה אחרי reload, שלושת כותרות ה-EP עדיין נטענות נכון. `npm run promote:draft -- --dry-run music-starlight-distortion` מאשר שהקידום יעתיק בדיוק לקובץ הנכון (`components/MusicEmbeds.tsx`).
- **Decisions:** לא קודם לקובץ האמיתי — גם תיקון-קוד עובר draft-first לפי `CLAUDE.md`, וממתין ל"לדחוף לורסל" מפורש, למרות שזה תיקון-נכונות (לא שינוי עיצובי) בלי סיכון ויזואלי.
- **Notes / Caveats:** לא הצלחתי לשחזר את השגיאה שוב בבדיקה חוזרת בדף הבית (`/`) אחרי reload רגיל — יתכן שהיא תלוית first-paint אמיתי (SSR קר) ולא bhard-reload דרך client navigation. זה לא משנה את האבחנה: stack trace המקורי הצביע במפורש על `components/MusicEmbeds.tsx:27` (`<a href={ep.href}>` בתוך ה-iframe), וההסרה היא תיקון סטנדרטי-מוכר לדפוס הזה.
- **Related:** [[music-eps-content-update]], [[draft-sandbox-environment]]

### 2026-07-05 — קידום לפרודקשן: EP + תיקון hydration [shipped]
- **What was done:** המשתמשת אישרה במפורש ("שמסיים תעלה לורסל"). קודם: (1) `npm run promote:draft -- music-starlight-distortion` העתיק את `MusicEmbeds.draft.tsx` המתוקן ל-`components/MusicEmbeds.tsx` — אבל דרס גם את הערת ה-PRD/מדיניות-שמות-טראקים המקורית בראש הקובץ בטעות; תוקן ידנית (שוחזרה ההערה המקורית, הוסרה הערת-הטיוטה). (2) הדלתא של ה-EP הוחלה ידנית ב-`data/site-content.json` (הוספת `starlight-distortion` ל-`music.eps`, ועדכון `music.intro` מ"שני EPs" ל"שלושה שחרורים" כדי לשקף את המספר החדש). אומת: `tsc --noEmit` נקי, ובעמוד הבית האמיתי (`/`) ב-Preview — 3 כרטיסי EP נטענים נכון, אין שגיאות קונסולה. נדחף ל-`main` (commit `d8adc6d`) → Vercel ידפלוי אוטומטית.
- **Decisions:** קומיט/פוש נעשו ידנית ע"י Claude (לא הסתמכתי על "auto-commit חיצוני" שלא אותר כרץ בפועל בסשן הזה) — כדי לממש בפועל את "לדחוף לורסל" שהמשתמשת ביקשה. הצטרפו לקומיט רק הקבצים הרלוונטיים למשימה (EP + hydration fix + עדכוני vault); שינויים לא-קשורים שכבר היו ב-working tree לפני הסשן (`examples/` שנמחק/נוסף, `vault_atlabatla/.obsidian/*`) הושארו בחוץ במכוון.
- **Notes / Caveats:** none.
- **Related:** [[music-eps-content-update]], [[draft-sandbox-environment]]

### 2026-12-30 — 4 סינגלים חדשים בטיוטה [wip]
- **What was done:** נמצאו ב-`atlabatla.bandcamp.com` ארבעה סינגלים שיצאו אחרי Starlight Distortion (track ID לאמבד בסוגריים): Datura Smashed Face, 27.9.2026 (`1019892986`, `/track/datura-smashed-face`); Yömäülëdët, 10.9.2026 (`2671881171`, `/track/atla-batla-y-m-l-d-t`); Exile (Slayer Tribute), 8.9.2026 (`3868310901`, `/track/exile-slayer-tribute`); Oriental Warp, 29.8.2026 (`3331405204`, `/track/oriental-warp`). הטיוטה כוללת `new-releases.json` ו-`MusicEmbeds.tsx` (מסומן `@promote-to`).
- **Decisions:** (1) הנגן מזהה סינגל לפי `/track/` ב-`href` ואז `albumId` משמש כ-track ID, בלי שדה חדש במודל, כי `saveMusicAction` בונה מחדש כל EP ומפיל שדות לא מוכרים. (2) סדר התצוגה בטיוטה: החדש ראשון. (3) `tracks: []` לסינגלים, והרשימה מוסתרת כשהיא ריקה.
- **Notes / Caveats:** Lyrical Flow ו-Once Upone A Time In The Negev (ספטמבר 2025) עדיין לא באתר, כהחלטה קודמת. Spotify, YouTube, SoundCloud ועמודי הלייבלים לא נבדקו (חסומים ברשת הסשן); iTunes מציג את Oriental Warp ו-Datura Smashed Face.
- **Related:** [[auto-updating-shows]], [[draft-sandbox-environment]]

### 2026-12-30 — חיפוש עם Bright Data: Drugi Boogie [wip]
- **What was done:** נמצא "Drugi Boogie" (track ID `2489422403`, `randomrecords.bandcamp.com/track/drugi-boogie`), טראק 20 באוסף Hallucinations Of The Buddy של Random Records, 23.12.2026. נוסף לראש `new-releases.json` בטיוטה. ב-SoundCloud אין שחרורים מעבר לארבעת הסינגלים שכבר בטיוטה.
- **Decisions:** מוטמע הטראק הבודד ולא האוסף כולו (33 טראקים של אמנים אחרים).
- **Notes / Caveats:** לא נמצאה הופעה עתידית עם תאריך. ההופעות האחרונות באינסטגרם כבר עברו (Schnitzel Groove, 26.12). פוסט מ-20.12 מזמין לאירוע מחתרת עם פרטים בפרטי בלבד, ולכן לא נוסף לאתר. חשבון Bright Data הפך ללא פעיל באמצע; Spotify, YouTube ו-TikTok לא נקראו.
- **Related:** [[auto-updating-shows]], [[draft-sandbox-environment]]
