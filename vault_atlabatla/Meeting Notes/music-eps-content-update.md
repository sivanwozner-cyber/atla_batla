# Music EPs Content Update

## Overview
תהליך לעדכון מקטע ה-Music (`data/site-content.json` → `music.eps`, נערך גם דרך `/admin/music`) כשיוצא שחרור חדש. איתור השחרור נעשה בפועל דרך scraping (Bright Data connector: `scrape_as_markdown`/`scrape_as_html`/`search_engine`) על Bandcamp/Facebook/Instagram — לא הייתה לינק ישיר מהמשתמשת. תוצאת ה-scrape מוזרקת לטיוטה (`app/draft/`) לפי מדיניות draft-first; קידום בפועל ל-`data/site-content.json` (ומשם לורסל) קורה רק בהוראה מפורשת.

## Open Questions
- הרמיקס ל-Jungle Bamba (20.11.2026) נמצא רק ב-Apple Music, ולכן לא מוצג באתר.
- האלבום The New Wave of Old School Sound (Random Records) בדרך, בלי תאריך.
- מיקום מדויק להופעת פורים 2027 לא ידוע; באתר כתוב Israel.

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

### 2026-12-30 — שישה טראקים חדשים + הופעת פורים [shipped]
- **What was done:** נוספו ל-music.eps שישה טראקים (Drugi Boogie, Scrumbled Brains, Datura Smashed Face, Yömäülëdët, Exile, Oriental Warp), אחרי אימות ה-ID מול Bandcamp. ההופעה Back2Mad מ-12.9.2026 הוחלפה ב-Back2Mad Purim Festival, 26-27.3.2027, לפי פלייר ב-next shows/.
- **Decisions:** טראק בודד מזוהה ב-MusicEmbeds לפי /track/ ב-href, ואז albumId הוא track ID; בלי שדה חדש, כי שמירה באדמין מפילה שדות לא מוכרים. נגן נמוך (120px) לטראק בודד. הסדר מהחדש לישן, כולל היפוך סדר ה-EPs. המספר הוסר מ-music.intro כדי שלא יתיישן.
- **Notes / Caveats:** האתר מציג תאריך אחד להופעה, ולכן מופיע 26.3 בלבד. עדכון ההופעות האוטומטי מיומן Google מתועד רק ב-branch claude/focused-ptolemy-40t51d.
- **Related:** [[spotify-header-link]], [[draft-sandbox-environment]]

### 2026-12-30 — פלייר, כרטיס קופץ ועטיפות בנייד [shipped]
- **What was done:** (1) שדה `flyer` להופעה (תמונה ב-`public/flyers/`), מוצג ברוחב מלא בכרטיס ב-Upcoming Shows. (2) מקטע ההופעות עבר מתחת ל-Music, ומעל Music נוסף `NextShowTeaser`: כרטיס קומפקטי של ההופעה הקרובה שקופץ ל-#shows. (3) שדה `cover` לכל EP/טראק: הנגן של Bandcamp מסתיר עטיפה מתחת ל-400px, ולכן בכרטיס צר מ-434px (container query) האתר מציג אותה בעצמו.
- **Decisions:** `flyer` ו-`cover` נשמרים ב-`saveShowsAction`/`saveMusicAction` אבל אין להם שדה בטופס האדמין; עריכה ישירות ב-`data/site-content.json`. שחרור חדש בלי `cover` יוצג בנייד בלי עטיפה.
- **Notes / Caveats:** כתובת העטיפה: ה-og:image בעמוד ה-Bandcamp, עם סיומת `_2.jpg` (350px).
- **Related:** [[spotify-header-link]], [[draft-sandbox-environment]]

### 2026-12-30 — EPs למעלה, סינגלים מתחת [shipped]
- **What was done:** `MusicEmbeds` ממיין בעצמו: קודם EPs, אחריהם סינגלים (`/track/` ב-href). בתוך כל קבוצה נשמר הסדר מ-`music.eps`.
- **Decisions:** המיון בקומפוננטה ולא בתוכן, כך ששחרור חדש נכנס לקבוצה הנכונה לבד. כשמספר ה-EPs אי-זוגי, האחרון נפרש על 2 שורות (טאבלט) או 3 (מחשב), והסינגלים ממלאים את הטור לידו.
- **Notes / Caveats:** Drugi Boogie ו-Scrumbled Brains יצאו באוספי לייבלים, אבל מוטמעים כטראק בודד ולכן נחשבים סינגלים.
- **Related:** [[spotify-header-link]], [[draft-sandbox-environment]]
