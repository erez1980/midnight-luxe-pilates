// Everything Retem will want to change lives in this one file: contact
// details, photos, copy. Sections whose data is empty (no testimonials yet, no
// photo yet) fall back gracefully or don't render at all.

export const BRAND = {
  name: 'פילאטיס בתנועה',
  owner: 'רתם',
  // Full name for search engines (structured data, image alt) — not shown.
  fullName: 'רתם שפירא',
  photoAlt: 'רתם שפירא, מדריכת פילאטיס מזרן ומכשירים',
  certification: 'מוסמכת להדרכת פילאטיס מזרן ופילאטיס מכשירים, מרכז מרתה פילאטיס',
};

export const CONTACT = {
  // International format, digits only, e.g. '972501234567'. Empty = hidden.
  whatsapp: '972548024606',
  // Display format, e.g. '050-123-4567'. Empty = hidden.
  phone: '054-802-4606',
  email: 'rotem1980.shapira@gmail.com',
  instagram: 'https://www.instagram.com/rotem_shap/',
  // The site's own address, shown in the contact section and footer.
  // Update when the custom domain is connected.
  website: 'https://rkpilatestudio.com/',
  facebook: '',
  preferredChannelLabel: 'וואטסאפ',
  whatsappGreeting: 'היי רתם, הגעתי מהאתר ואשמח לשמוע על שיעורי הפילאטיס 🙂',
};

// Paths are relative to the site root (public/). null = elegant emblem
// placeholder instead of a photo. Portrait ~4:5 works best for both.
export const PHOTOS: { hero: string | null; about: string | null } = {
  hero: 'photos/rotem.webp',
  about: 'photos/rotem.webp',
};

export const NAV_LINKS = [
  { href: '#about', label: 'על רתם' },
  { href: '#classes', label: 'השיעורים' },
  { href: '#book', label: 'הזמנות ואירועים' },
  { href: '#tool', label: 'למדריכות' },
  { href: '#faq', label: 'שאלות נפוצות' },
  { href: '#contact', label: 'צרו קשר' },
];

// Pages the main bar cannot fit. Shown in the mobile header and the menu.
// Paths are relative to the site root, like FOOTER_PAGES.
export const GUIDE_NAV = [
  { href: 'pilates-pregnancy/', label: 'פילאטיס בהריון' },
  { href: 'pilates-postnatal/', label: 'פילאטיס אחרי לידה' },
];

export const HERO = {
  eyebrow: 'רתם · מדריכת פילאטיס עצמאית · עמק יזרעאל',
  officialName: 'RK Pilates Studio',
  // The last line of the H1: what and where, for local searches.
  local: 'פילאטיס מזרן ומכשירים בעמק יזרעאל ובצפון',
  title: ['תנועה', 'שמתחילה', 'מבפנים.'],
  subtitle:
    'שיעורי פילאטיס מזרן ומכשירים — בסטודיו, באירוע או אצלכם. ולמדריכות: כלי לבניית שיעורים, עם התאמה לפציעות ולמצבים מיוחדים.',
  purpose:
    'RK Pilates Studio (פילאטיס בתנועה) הוא האתר של רתם שפירא: שיעורי פילאטיס מזרן ומכשירים בעמק יזרעאל ובצפון, וכן כלי לבניית שיעורי פילאטיס למדריכות.',
  purposeGoogleEn:
    'Sign in with Google is used to create and access an instructor account on this site.',
  primaryCta: 'להזמנת שיעור',
  secondaryCta: 'לבניית שיעור',
  // 'app' = the lesson builder; otherwise an in-page anchor like '#classes'.
  secondaryHref: 'app',
  // Pill at the very top of the hero that sends instructors straight to the
  // lesson builder. null hides it.
  instructorPill: { label: 'למדריכות', text: 'התחילי לבנות שיעור עכשיו' } as { label: string; text: string } | null,
  highlights: ['הסמכה במזרן ובמכשירים', 'מגיעה אליכם — עמק יזרעאל והסביבה', 'שיעורים ליחידים, זוגות, אירועים וקבוצות'],
};

export const PRINCIPLES_TICKER = ['נשימה', 'מרכז', 'שליטה', 'דיוק', 'זרימה', 'ריכוז'];

export const ABOUT = {
  title: 'נעים להכיר, אני רתם',
  paragraphs: [
    'אני רתם, מדריכת פילאטיס מזרן ומכשירים.',
    'בשיעורים שלי הדגש הוא על נשימה, יציבה ותנועה מבוקרת, עם תשומת לב לרמה ולצרכים של כל מתאמנת ומתאמן.',
  ],
  signature: 'רתם',
};

// Rotem's diplomas (images in public/certificates/), shown in the About section.
export const CERTIFICATES = [
  {
    id: 'mat',
    title: 'קורס הדרכת פילאטיס מזרן',
    details: '209 שעות · פברואר 2026',
    image: 'certificates/mat-2026.webp',
    thumb: 'certificates/mat-2026-thumb.webp',
  },
  {
    id: 'apparatus',
    title: 'קורס הדרכת פילאטיס מכשירים',
    details: '304 שעות · יוני 2026',
    image: 'certificates/apparatus-2026.webp',
    thumb: 'certificates/apparatus-2026-thumb.webp',
  },
];

export const CLASSES = [
  {
    id: 'mat',
    title: 'פילאטיס מזרן',
    text: 'הבסיס של השיטה: עבודה עם משקל הגוף, נשימה ושליטה. מחזק את שרירי הליבה, משפר יציבה וגמישות — ומלמד את הגוף לנוע נכון גם מחוץ לשיעור.',
    points: ['חיזוק עמוק של שרירי הליבה', 'שיפור יציבה וגמישות', 'בקבוצה של עד 15 משתתפים'],
  },
  {
    id: 'apparatus',
    title: 'פילאטיס מכשירים',
    text: 'עבודה על רפורמר ומכשירי פילאטיס נוספים, עם קפיצים שמספקים התנגדות ותמיכה בדיוק במקום הנכון. אימון מגוון, מאתגר ועדין למפרקים.',
    points: ['התנגדות מותאמת לכל גוף', 'עבודה מדויקת ומבוקרת', 'קבוצות קטנות, לפי מספר המכשירים בסטודיו'],
  },
];

// Prices confirmed by Rotem. `cta` picks the button: 'book' opens WhatsApp
// with Rotem directly, 'schedule' asks her for studio locations and times.
// `prices` (optional) lists several price points inside one card.
type Plan = {
  id: string;
  featured: boolean;
  name: string;
  price: string;
  unit: string;
  prices?: { label: string; price: string }[];
  text: string;
  points: string[];
  cta: 'book' | 'schedule';
  ctaLabel: string;
};

// Hidden while Rotem works freelance (no studio of her own yet). The data is
// kept so the section can return by flipping this flag.
export const SHOW_PRICING = false;

export const PRICING: { title: string; intro: string; plans: Plan[] } = {
  title: 'איך מתחילים?',
  intro: 'אפשר להתחיל בשיעור ניסיון, לבחור בשיעור פרטי או זוגי, או להצטרף לשיעור קבוצתי בסטודיו.',
  plans: [
    {
      id: 'trial',
      featured: true,
      name: 'שיעור ניסיון',
      price: '',
      unit: '50 דקות',
      prices: [
        { label: 'בקבוצה', price: '50 ₪' },
        { label: 'פרטי', price: '100 ₪' },
      ],
      text: 'הדרך הכי טובה להכיר את השיטה, את הגוף שלך — ואותי.',
      points: ['שיעור מלא של 50 דקות', 'מתאים גם בלי שום ניסיון קודם'],
      cta: 'book',
      ctaLabel: 'לתיאום שיעור ניסיון',
    },
    {
      id: 'private',
      featured: false,
      name: 'שיעור פרטי',
      price: '180 ₪',
      unit: 'לשיעור',
      text: 'שיעור אחד על אחד, שבנוי סביב הגוף, הקצב והמטרות שלך.',
      points: ['50 דקות', 'מזרן או מכשירים', 'בתיאום מראש ישירות מול רתם'],
      cta: 'book',
      ctaLabel: 'לתיאום שיעור פרטי',
    },
    {
      id: 'pair',
      featured: false,
      name: 'שיעור זוגי',
      price: '70 ₪',
      unit: 'לאדם',
      text: 'מתאמנים בשניים — עם חברה, בן או בת זוג — ועדיין עם תשומת לב אישית.',
      points: ['50 דקות', 'שיעור לשני משתתפים', 'בתיאום מראש ישירות מול רתם'],
      cta: 'book',
      ctaLabel: 'לתיאום שיעור זוגי',
    },
    {
      id: 'group',
      featured: false,
      name: 'שיעור קבוצתי',
      price: 'לפי הסטודיו',
      unit: '',
      text: 'שיעורים קבוצתיים שאני מעבירה בסטודיו ״לעוף על הגוף״ בעין חרוד איחוד. המחיר וההרשמה לפי הסטודיו.',
      points: ['מזרן: עד 15 משתתפים', 'מכשירים: לפי מספר המכשירים בסטודיו', 'ההרשמה דרך מערכת השעות של הסטודיו'],
      cta: 'schedule',
      ctaLabel: 'לבירור שעות ומיקום',
    },
  ],
};

// "Book me" — Rotem is a freelancer who comes to wherever the class is.
// Each option becomes a card and a choice in the inquiry form; the form
// composes a WhatsApp message so the inquiry arrives already organized.
export type BookingField = { label: string; placeholder: string };

// One booking type: a card in the booking section and a choice in the form.
// `fields` lists the form fields this type asks for, with their own labels; a
// field left out is hidden. Without `fields` the form shows UI.form's defaults.
export type BookingOption = {
  id: string;
  title: string;
  text: string;
  points: string[];
  // Optional link to a dedicated page (relative to the site root).
  more?: string;
  // Card button that picks this type in the form.
  cta?: string;
  fields?: { date?: BookingField; place?: BookingField; participants?: BookingField; notes?: BookingField };
};

export const BOOKING: {
  title: string;
  intro: string;
  options: BookingOption[];
  form: { title: string; note: string; submit: string };
} = {
  title: 'מזמינים אותי. אני מגיעה.',
  intro:
    'אני מדריכה עצמאית ומגיעה לאן שצריך באזור עמק יזרעאל והסביבה — לאירוע, לסטודיו או אליכם. ספרו לי מה אתם מתכננים, ונבנה יחד את השיעור המתאים.',
  options: [
    {
      id: 'event',
      title: 'שיעור לאירוע',
      text: 'ערב נשים, יום גיבוש, יום הולדת או כל מפגש שרוצים להכניס אליו רגע של תנועה ונשימה.',
      points: ['שיעור פילאטיס מזרן כחלק מהאירוע', 'מותאם לקבוצה ולרמת המשתתפים'],
      more: 'pilates-events/',
      cta: 'לתיאום אירוע',
      fields: {
        date: { label: 'תאריך משוער', placeholder: 'למשל: חמישי, 20.11 בערב' },
        place: { label: 'מקום', placeholder: 'יישוב / אולם / בית פרטי' },
        participants: { label: 'מספר משתתפים', placeholder: 'למשל: 12' },
        notes: { label: 'עוד משהו שחשוב לדעת?', placeholder: 'אופי האירוע, רמת המשתתפים, פציעות, הריון…' },
      },
    },
    {
      id: 'studio',
      title: 'הדרכה בסטודיו',
      text: 'לסטודיואים שמחפשים מדריכה לשיעורים קבועים או להחלפות — מזרן ומכשירים.',
      points: ['שיעורים קבועים או החלפות', 'הסמכה במזרן ובמכשירים'],
      cta: 'לתיאום הדרכה',
      fields: {
        date: { label: 'מה צריך?', placeholder: 'שיעור קבוע / החלפה בתאריך מסוים' },
        place: { label: 'שם הסטודיו ויישוב', placeholder: 'שם הסטודיו, יישוב' },
        notes: { label: 'עוד פרטים', placeholder: 'מזרן או מכשירים, ימים ושעות…' },
      },
    },
    {
      id: 'private',
      title: 'שיעור פרטי או זוגי',
      text: 'שיעור אישי, לבד או בזוג, שבנוי סביב הגוף, הקצב והמטרות שלכם.',
      points: ['50 דקות', 'במקום שנוח לכם או במקום מוסכם'],
      more: 'private-pilates/',
      cta: 'לתיאום שיעור',
      fields: {
        participants: { label: 'לבד או בזוג?', placeholder: 'לבד / בזוג' },
        place: { label: 'יישוב', placeholder: 'למשל: עפולה' },
        date: { label: 'מתי נוח לכם?', placeholder: 'למשל: ימי שני בבוקר' },
        notes: { label: 'מטרות או מגבלות', placeholder: 'מה תרצו לחזק, פציעות, הריון…' },
      },
    },
  ],
  form: {
    title: 'ספרו לי על השיעור',
    note: 'הטופס פותח הודעת וואטסאפ מוכנה — אפשר לערוך אותה לפני השליחה.',
    submit: 'שליחה בוואטסאפ',
  },
};

// The lesson-builder tool — for Rotem and for other instructors.
export const TOOL = {
  title: 'בונים שיעור. בדיוק לגוף שמולך.',
  intro:
    'כלי עבודה למדריכות ומדריכי פילאטיס: מאגר תרגילים, בניית מערך שיעור והדרכה חיה — עם התאמה לפציעות ולמצבים מיוחדים כמו הריון ואחרי לידה.',
  features: [
    { id: 'library', title: 'מאגר תרגילים', text: 'מאות תרגילי מזרן ומכשירים, עם הנחיות, נשימה ודגשים.' },
    { id: 'conditions', title: 'התאמה למצבים מיוחדים', text: 'בוחרים מצב — גב תחתון, הריון, אחרי לידה ועוד — ורואים מה מתאים, מה דורש התאמה וממה להימנע.' },
    { id: 'builder', title: 'בניית מערך שיעור', text: 'מסדרים חימום, גוף השיעור ושחרור — ושומרים לשימוש חוזר.' },
    { id: 'coach', title: 'מצב הדרכה חי', text: 'מעבירים את השיעור מהטלפון, תרגיל אחרי תרגיל, עם טיימר.' },
  ],
  cta: 'כניסה לכלי',
};

export const AUDIENCE = [
  'מי שמתחילים עכשיו ורוצים להיכנס לתנועה בבטחה',
  'מתאמנים ותיקים שרוצים לדייק ולהעמיק',
  'מי שיושבים שעות מול מסך ומרגישים את זה בגב',
  'מי שמחפשים אימון עדין למפרקים ומחזק באמת',
  'ספורטאים שרוצים ליבה חזקה ותנועה יעילה',
  'כל מי שרוצה לצאת מאימון רגוע יותר משנכנס',
];

// The six classic Pilates principles.
export const PRINCIPLES = [
  { title: 'נשימה', text: 'הנשימה מובילה את התנועה ומחברת בין הגוף לראש.' },
  { title: 'מרכז', text: 'כל תנועה יוצאת מהליבה — "בית הכוח" של הגוף.' },
  { title: 'שליטה', text: 'אין תנועה מקרית. כל תרגיל נעשה בשליטה מלאה.' },
  { title: 'דיוק', text: 'מעט חזרות, עשויות נכון. איכות לפני כמות.' },
  { title: 'זרימה', text: 'תנועה רציפה ורכה, שעוברת מתרגיל לתרגיל.' },
  { title: 'ריכוז', text: 'נוכחות מלאה בשיעור — זמן אמיתי לעצמך.' },
];

// Hidden for the same reason as pricing — the booking section replaces it.
export const SHOW_LOCATIONS = false;

export const LOCATIONS = {
  title: 'איפה מתאמנים?',
  text: 'ההרשמה לשיעורים הקבוצתיים היא דרך מערכת השעות של הסטודיו. שיעורים פרטיים וזוגיים מתואמים ישירות איתי.',
  areas: ['עמק יזרעאל והסביבה'],
  studios: [{ name: 'לעוף על הגוף', address: 'עין חרוד איחוד' }] as { name: string; address?: string; url?: string }[],
  scheduleUrl: '',
  comingSoon: '',
};

// Real quotes only — the section is hidden while this list is empty.
export const TESTIMONIALS: { quote: string; name: string }[] = [];

// `contact: true` shows WhatsApp / email / Instagram links under the answer.
// `audience: 'pros'` files the question under studios and instructors.
export const FAQ: { q: string; a: string; contact?: boolean; audience?: 'pros' }[] = [
  {
    q: 'אין לי שום ניסיון בפילאטיס. זה מתאים לי?',
    a: 'בהחלט. כל שיעור מותאם לרמה של מי שנמצא בו, ואני מלווה צעד אחרי צעד — בלי לחץ ובלי השוואות.',
  },
  {
    q: 'מה ההבדל בין פילאטיס מזרן לפילאטיס מכשירים?',
    a: 'במזרן עובדים עם משקל הגוף ועם אביזרים קטנים. במכשירים, כמו הרפורמר, מערכת קפיצים מוסיפה התנגדות ותמיכה — מה שמאפשר גם לאתגר וגם להקל. שתי השיטות משלימות זו את זו.',
  },
  {
    q: 'יש לי כאבי גב / פציעה / אני בהריון. אפשר להתאמן?',
    a: 'במקרים רבים פילאטיס מתאים מאוד — אבל חשוב לעדכן אותי מראש ולקבל אישור מגורם רפואי כשצריך, כדי שנתאים את האימון בדיוק אלייך או אליך.',
  },
  {
    q: 'מה צריך להביא לשיעור?',
    a: 'בגדים נוחים שמאפשרים תנועה, גרביים (עדיף עם סוליה מונעת החלקה) ובקבוק מים. את כל השאר תמצאו בסטודיו.',
  },
  {
    q: 'כמה פעמים בשבוע כדאי להתאמן?',
    a: 'פעמיים בשבוע זה מקום מצוין להתחיל בו. כבר אחרי כמה שבועות מרגישים את ההבדל ביציבה, בגמישות ובתחושה הכללית.',
  },
  {
    q: 'אפשר להזמין אותך לאירוע?',
    a: 'בהחלט — ערב נשים, יום גיבוש, יום הולדת או כל מפגש אחר. את הפרטים — מקום, מספר משתתפים ומה צריך להכין — נתאם יחד מראש. אפשר לפנות אליי בכל אחד מהערוצים:',
    contact: true,
  },
  {
    q: 'מחפשים מדריכת פילאטיס בצפון. לאילו אזורים את מגיעה?',
    a: 'אני מדריכה עצמאית מעמק יזרעאל שבצפון הארץ, ומגיעה לעפולה, לגלבוע, לנצרת, לבית שאן וליישובים שבדרך לחיפה: מגדל העמק, רמת ישי, קריית טבעון ויקנעם — לשיעורים פרטיים וזוגיים, לאירועים ולסטודיואים. למקום אחר בצפון כתבו לי ונבדוק יחד.',
  },
  {
    q: 'לסטודיו שלנו דרושה מדריכת פילאטיס. את מחליפה או מלמדת שיעורים קבועים?',
    a: 'כן. אני מוסמכת גם למזרן וגם למכשירים, ומלמדת בסטודיואים בעמק יזרעאל והסביבה, בשיעורים קבועים או בהחלפות. ספרו לי מה אתם צריכים:',
    contact: true,
    audience: 'pros',
  },
  {
    q: 'איפה מתקיימים השיעורים?',
    a: 'אני מדריכה עצמאית ומגיעה לאן שצריך באזור עמק יזרעאל והסביבה — לסטודיו, למקום האירוע או אליכם. בנוסף אני מלמדת שיעורים קבוצתיים בסטודיו ״לעוף על הגוף״ בעין חרוד איחוד.',
  },
  {
    q: 'למי מיועד כלי בניית השיעורים?',
    audience: 'pros',
    a: 'למדריכות ומדריכי פילאטיס שרוצים לבנות שיעורים מסודרים, להתאים אותם למתאמנים עם פציעות או מצבים מיוחדים, ולהעביר אותם בקלות. הכלי הוא עזר מקצועי ואינו תחליף לייעוץ רפואי.',
  },
  {
    q: 'יש אתר לבניית שיעורי פילאטיס בעברית?',
    audience: 'pros',
    a: 'כן — כלי בניית השיעורים של פילאטיס בתנועה, בכתובת rkpilatestudio.com/app. יש בו מאגר של מאות תרגילי מזרן ומכשירים עם הנחיות ונשימה, בניית מערך שיעור מחימום ועד שחרור, מצב הדרכה חי מהטלפון, והתאמה לגב תחתון, להריון ולאחרי לידה.',
  },
];

// Extra pages (generated at build time by scripts/prerender.mjs), linked
// from the footer. Paths are relative to the site root.
export const FOOTER_PAGES: { href: string; label: string }[] = [
  { href: 'pilates-events/', label: 'פילאטיס לאירועים' },
  { href: 'private-pilates/', label: 'שיעור פרטי וזוגי' },
  { href: 'pilates-pregnancy/', label: 'פילאטיס בהריון' },
  { href: 'pilates-postnatal/', label: 'פילאטיס אחרי לידה' },
  { href: 'exercises/mat/', label: 'תרגילי מזרן' },
  { href: 'exercises/chair/', label: 'פילאטיס כיסא' },
  { href: 'exercises/stretching/', label: 'פילאטיס מתיחות' },
  { href: 'pilates-lesson-builder/', label: 'בניית שיעורי פילאטיס' },
  { href: 'exercises/', label: 'ספריית תרגילים' },
];

// Linked from the home page. The exercise catalogs describe how a movement
// is done; the pregnancy and postnatal pages are safety guides, not prescriptions.
export const GUIDES: {
  eyebrow: string;
  title: string;
  intro: string;
  items: { href: string; label: string; text: string }[];
  anchors: { href: string; label: string }[];
} = {
  eyebrow: 'ספרייה ומדריכים',
  title: 'תרגילים לפי נושא',
  intro: 'עמודים בעברית עם הסבר קצר וקישור לתרגילים. בהריון ואחרי לידה: עקרונות זהירות וטבלת התאמה לכל תרגיל, שרתם אישרה.',
  items: [
    { href: 'exercises/chair/', label: 'פילאטיס כיסא', text: 'תרגילי כיסא פילאטיס (Wunda Chair): דוושה, קפיצים, וכל תרגיל בעמוד משלו.' },
    { href: 'exercises/mat/', label: 'תרגילי פילאטיס מזרן', text: 'תרגילים פילאטיס מזרן: הרפרטואר על המזרן, כל תרגיל בעמוד עם שלבי ביצוע ונשימה.' },
    { href: 'pilates-pregnancy/', label: 'פילאטיס בהריון', text: 'פילאטיס מכשירים בהריון ופילאטיס לנשים בהריון: מה עדיף להימנע ממנו ומה דורש התאמה. רק באישור רופא/ה.' },
    { href: 'pilates-postnatal/', label: 'פילאטיס אחרי לידה', text: 'חזרה הדרגתית אחרי אישור רפואי, לא תוכנית שיקום.' },
  ],
  anchors: [
    { href: 'pilates-pregnancy/', label: 'פילאטיס בהריון' },
    { href: 'pilates-pregnancy/', label: 'פילאטיס מכשירים בהריון' },
    { href: 'pilates-pregnancy/', label: 'פילאטיס לנשים בהריון' },
    { href: 'pilates-postnatal/', label: 'פילאטיס אחרי לידה' },
  ],
};

export const APP_PROMO = {
  title: 'כלים לבניית מערכי שיעור',
  text: 'מאגר של מאות תרגילים, בניית מערכי שיעור ומצב הדרכה חי — כלי עבודה למדריכות ומדריכי פילאטיס.',
  cta: 'לכלי בניית השיעורים',
  // Confirmed: the tool is meant for other instructors too, not only Rotem.
  navigationLabel: 'כלי בניית שיעורים',
};

// Interface text that isn't "content" but still differs per language:
// section labels, form fields, accessibility labels, message templates.
export const UI = {
  skipToContent: 'דילוג לתוכן',
  toTop: 'לראש העמוד',
  mainNav: 'ניווט ראשי',
  guideNav: 'מדריכים',
  footerNav: 'ניווט תחתון',
  openMenu: 'פתיחת התפריט',
  closeMenu: 'סגירת התפריט',
  language: 'שפת האתר',
  heroBadgeTitle: 'מזרן · מכשירים',
  heroBadgeSub: 'הסמכה — מרכז מרתה פילאטיס',
  certificatesTitle: 'תעודות הסמכה',
  certificatesIssuer: 'מרכז מרתה פילאטיס',
  certificateView: 'צפייה בתעודה',
  certificateAlt: 'תעודת הסמכה',
  bookingMore: 'לפרטים נוספים',
  exerciseLibraryLink: 'לספריית התרגילים',
  aboutEyebrow: 'על רתם',
  classesEyebrow: 'השיעורים',
  classesTitle: 'שתי דרכים לנוע. מטרה אחת.',
  classesIntro: 'על המזרן או על המכשירים — כל שיעור בנוי סביב הגוף שלך, הרמה שלך והמטרות שלך.',
  audienceTitle: 'למי זה מתאים?',
  audienceSub: 'כמעט לכל אחת ואחד.',
  pricingEyebrow: 'שיעורים ומחירים',
  pricingFeatured: 'מומלץ להתחלה',
  bookingEyebrow: 'הזמנות ואירועים',
  form: {
    typeLegend: 'סוג השיעור',
    name: 'שם',
    date: 'תאריך משוער',
    datePlaceholder: 'למשל: חמישי, 20.11 בערב',
    place: 'מקום',
    placePlaceholder: 'יישוב / סטודיו / אולם',
    participants: 'מספר משתתפים',
    participantsPlaceholder: 'למשל: 12',
    notes: 'עוד משהו שחשוב לדעת?',
    notesPlaceholder: 'אופי האירוע, רמת המשתתפים, פציעות, הריון…',
    submitEmail: 'שליחה במייל',
  },
  // Lines of the WhatsApp / email message the booking form composes.
  message: {
    hello: 'היי רתם, הגעתי מהאתר 🙂',
    request: 'אשמח לתאם:',
    name: 'שם:',
    date: 'תאריך משוער:',
    place: 'מקום:',
    participants: 'מספר משתתפים:',
    notes: 'פרטים נוספים:',
    fallbackSubject: 'פנייה מהאתר',
  },
  contactLabels: { whatsapp: 'לשיחה בווטסאפ', phone: 'לשיחה ותיאום', email: 'לשליחת פנייה במייל' },
  bookSubject: 'תיאום שיעור פילאטיס',
  scheduleSubject: 'בקשת מערכת שעות ומיקום לשיעורי פילאטיס',
  scheduleGreeting: 'היי רתם, הגעתי מהאתר ואשמח לקבל את המיקומים והשעות של השיעורים הקבוצתיים 🙂',
  toolEyebrow: 'למדריכות ומדריכים',
  toolPreviewCaption: 'מצב: הריון',
  toolPreviewTag: 'דוגמה',
  toolPreviewStatus: { suitable: 'מתאים', modify: 'בהתאמה', avoid: 'להימנע' },
  toolDisclaimer: 'כלי עזר למדריכות מוסמכות. אינו תחליף לייעוץ רפואי.',
  toolLanguageNote: '',
  methodEyebrow: 'השיטה',
  methodTitle: ['שישה עקרונות.', 'גוף אחד.'],
  methodIntro: 'ג׳וזף פילאטיס בנה את השיטה על שישה עקרונות פשוטים. הם מלווים כל שיעור שלי — מהנשימה הראשונה ועד התרגיל האחרון.',
  locationsAreas: 'אזורי פעילות:',
  locationsTeachesAt: 'מלמדת בסטודיו',
  locationsStudioDetails: 'פרטי הסטודיו',
  locationsSchedule: 'למערכת השעות',
  locationsRequest: 'לבקשת מערכת שעות ומיקום',
  testimonialsEyebrow: 'מילים חמות',
  testimonialsTitle: 'מה אומרים בסטודיו',
  faqEyebrow: 'שאלות נפוצות',
  faqTitle: 'כל מה שרציתם לשאול',
  faqNotFound: 'לא מצאתם תשובה?',
  faqWriteMe: 'כתבו לי',
  faqHappyToHelp: '— אשמח לעזור.',
  faqGroups: { clients: 'למתאמנות ולמתאמנים', pros: 'לסטודיואים ולמדריכות' },
  instagram: 'אינסטגרם',
  facebook: 'פייסבוק',
  contactTitle: ['הצעד הראשון', 'הוא הכי פשוט.'],
  contactIntro: 'שלחו לי הודעה, ספרו קצת על עצמכם — ונתאים יחד את השיעור הראשון שלכם.',
  privacy: 'מדיניות פרטיות',
  terms: 'תנאי שימוש',
  healthForm: 'הצהרת בריאות',
  healthFormShort: 'הצהרת בריאות',
  healthFormPrompt: 'כבר קבעת אימון?',
  healthFormCta: 'למילוי הצהרת בריאות אונליין',
  footerSignoff: 'באהבה,',
  channels: { whatsapp: 'וואטסאפ', email: 'מייל', instagram: 'אינסטגרם', website: 'האתר' },
  galleryNav: 'גלריה',
  galleryEyebrow: 'גלריה',
  galleryTitle: 'רגעים בתנועה',
  galleryIntro: 'מהשיעורים, מהאירועים ומהדרך.',
  galleryOpen: 'פתיחה בגודל מלא',
  galleryClose: 'סגירה',
  galleryPrev: 'הקודם',
  galleryNext: 'הבא',
  galleryVideo: 'סרטון',
};

// Everything the site renders for one language. content.en.ts provides the
// English counterpart with the same shape.
export const HE = {
  lang: 'he' as 'he' | 'en',
  BRAND,
  CONTACT,
  PHOTOS,
  NAV_LINKS,
  GUIDE_NAV,
  HERO,
  PRINCIPLES_TICKER,
  ABOUT,
  CERTIFICATES,
  CLASSES,
  SHOW_PRICING,
  PRICING,
  BOOKING,
  TOOL,
  AUDIENCE,
  PRINCIPLES,
  SHOW_LOCATIONS,
  LOCATIONS,
  TESTIMONIALS,
  FAQ,
  FOOTER_PAGES,
  GUIDES,
  APP_PROMO,
  UI,
};

export type SiteContent = typeof HE;
