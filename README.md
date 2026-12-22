# פילאטיס בתנועה

אתר התדמית של **פילאטיס בתנועה** (רתם), יחד עם אפליקציית בניית שיעורי הפילאטיס למדריכות.

| נתיב | מה יש שם | קוד |
|---|---|---|
| `/` | אתר תדמית: עמוד אחד עם הירו, על רתם, השיעורים, השיטה, מיקומים, שאלות נפוצות וצור קשר | `index.html`, `src/site/` |
| `/en/` | אתר התדמית באנגלית (Pilates in Motion), מכוון לשיתופי פעולה עם מותגי הלבשה | `en/index.html`, `src/site/content.en.ts` |
| `/app/` | האפליקציה: מאגר תרגילים, בניית שיעורים, מצב הדרכה חי וסנכרון לענן | `app/index.html`, `src/App.tsx`, `src/components/` |

**Stack:** React + TypeScript + Vite (multi-page) · Tailwind v4 · Supabase (Auth + DB) · GitHub Pages (auto-deploy via Actions)

## עדכון תוכן האתר

כל התוכן של אתר התדמית נמצא בקובץ אחד: **`src/site/content.ts`**.
- `CONTACT`: ווטסאפ, טלפון, אינסטגרם ופייסבוק. שדה ריק מוסתר מהאתר. הכפתור הראשי עובד לפי סדר העדיפויות ווטסאפ ← טלפון ← מייל.
- `PHOTOS`: נתיב לתמונה בתוך `public/`, למשל `'photos/retem-hero.jpg'`. כל עוד הערך הוא `null` מוצג הלוגו במקום התמונה.
- `TESTIMONIALS`: המלצות. כל עוד הרשימה ריקה, הסקשן לא מוצג.
- הטקסטים של כל הסקשנים.

## שפות

- **התוכן:** העברית ב-`src/site/content.ts`, האנגלית ב-`src/site/content.en.ts`, באותו מבנה. כששינוי נעשה באחד מהם, צריך לעדכן גם את השני.
- **זיהוי אוטומטי בכניסה הראשונה לכתובת הראשית** (סקריפט ב-`index.html`):
  - דפדפן בעברית → עברית.
  - אחרת, אזור זמן ישראלי → עברית.
  - אחרת → `/en/`.
- **בחירה ידנית:** הבחירה בכפתור הדגלים נשמרת ב-`localStorage` (`site-lang`) וגוברת תמיד על הזיהוי.
- **מנועי חיפוש:** סורקים לא מועברים לגרסה אחרת. תגיות hreflang מקשרות בין שתי הגרסאות.
- **האפליקציה (`/app/`):** בעברית בלבד.

## גלריה

- **איפה מוצגת:** בסקשן "גלריה" באתר, בשתי השפות. הסקשן מוסתר כל עוד אין בו פריטים.
- **מקורות התוכן:**
  1. קבצים שמגיעים עם האתר: `public/gallery/`, ברשימה שב-`src/site/gallery.ts`.
  2. קבצים שרתם מעלה בעצמה ב-`/app/?page=gallery`. הקישור "ניהול גלריה" מופיע בפוטר של האפליקציה רק למנהלות.
- **אחסון והרשאות:** ההעלאות נשמרות ב-Supabase: דלי `gallery` וטבלה `gallery_items`. ההגדרה ב-`supabase/migrations/20261020_gallery.sql`, וכתובות המייל של המנהלות מוגדרות שם, בפונקציה `is_gallery_admin`.
- **עיבוד קבצים:** תמונות מוקטנות ל-WebP בדפדפן לפני ההעלאה. סרטונים עד 50MB.

## מצבים מיוחדים (פציעות, הריון, אחרי לידה)

בכלי בניית השיעורים, כל תרגיל מקבל סימון לכל מצב: מתאים, בהתאמה או להימנע, עם הסיבה.
- `src/utils/conditions.ts`: רשימת המצבים וחוקי ה**טיוטה**. החוקים מזהים דפוסי תנועה לפי שם התרגיל, כמו היפוך, כפיפה תחת עומס או שכיבה על הבטן.
- `src/utils/conditionOverrides.ts`: ההחלטות שרתם אישרה. הן גוברות על הטיוטה ומוצגות באפליקציה כמאושרות.
- `docs/conditions-review.csv`: גיליון סקירה לכל התרגילים. לייצור מחדש: `npx tsx scripts/export-conditions-review.ts`.

הכלי הוא עזר למדריכות מוסמכות ואינו תחליף לייעוץ רפואי. ההסתייגות מוצגת בכל מקום שבו מופיעים הסימונים.

## SEO ועמודים סטטיים

`npm run build` מריץ אחרי בניית Vite את `scripts/prerender.mjs`, שמבצע את הפעולות הבאות:

- מרנדר מראש את דף הבית (עברית ואנגלית) ל-HTML. הדפדפן "מחייה" אותו (hydrate), כך שמנועי חיפוש ותצוגות מקדימות רואים תוכן אמיתי.
- מזריק נתונים מובנים (JSON-LD) מתוך `src/site/seo.ts`: העסק, רתם, התעודות והשאלות הנפוצות.
- מייצר עמודי נחיתה בעברית מתוך `src/site/static/landings.ts`: `/pilates-events/`, `/private-pilates/`, `/pilates-pregnancy/`, `/pilates-postnatal/`, `/pilates-pregnancy-postnatal/`, `/exercises/mat/`, `/exercises/chair/` ו-`/pilates-lesson-builder/`.
- `/pilates-pregnancy-postnatal/` נשאר חי לקישורים ישנים, מסומן `noindex, follow` ואינו ב-sitemap. מדריכי החיפוש הם `/pilates-pregnancy/` ו-`/pilates-postnatal/`.
- מייצר ספריית תרגילים ציבורית: `/exercises/`, ועמוד לכל תרגיל מתוך `src/data.ts`.
- `/app/` מסומן `noindex` ואינו ב-sitemap. העמוד הציבורי על הכלי הוא `/pilates-lesson-builder/`.
- `/privacy/` ו-`/terms/` הם עמודים סטטיים עם אותו נוסח משפטי כמו באפליקציה, והם כן ב-sitemap.
- מייצר את `sitemap.xml` ואת `404.html`.
- מייצר את `llms.txt` מתוך `src/site/llms.ts`: סיכום של האתר בשביל צ׳אטבוטים וחיפוש AI (מי רתם, אזורי שירות, שירותים, הכלי והשאלות הנפוצות בשתי השפות).
- מוסיף נתונים מובנים לכלי בניית השיעורים (`/app/`).

`public/robots.txt` מתיר במפורש לסורקים של שירותי AI (GPTBot, ClaudeBot, PerplexityBot, Google-Extended ועוד).

## קישורים ישנים

קישורי שיתוף שיעור (`?s=` / `?sharedLesson=`) והחזרות התחברות מ-Supabase שמגיעים לכתובת הראשית מועברים אוטומטית ל-`/app/`. ה-service worker הישן שישב בשורש האתר מבטל את עצמו, והאפליקציה רושמת worker חדש תחת `/app/`.

## הרצה מקומית

```bash
npm install
npm run dev   # האתר ב-http://localhost:3000/ והאפליקציה ב-http://localhost:3000/app/
```

לסנכרון ענן יוצרים קובץ `.env` עם:
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## פריסה

כל push ל-`main` בונה ופורס אוטומטית ל-GitHub Pages דרך `.github/workflows/deploy.yml`.

> ב-Supabase צריך להוסיף את `https://rkpilatestudio.com/app/` תחת **Authentication → URL Configuration → Redirect URLs**, כדי שההתחברות עם Google תחזור ישירות לאפליקציה.

## הגדרת Supabase

ראו `SUPABASE_SETUP.md`.

## זהות עיצובית

`src/brand.css` מגדיר את אותם צבעים ופונטים לאתר הראשי ולאפליקציה: שנהב, מרווה וזהב, Heebo לטקסט ו־Frank Ruhl Libre לכותרות. האפליקציה מוצגת במצב בהיר ללא תלות בהעדפות המערכת.

[רשימת התוכן לרתם](docs/retem-content-request.md).
