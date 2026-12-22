import { INITIAL_EXERCISES } from '../data';
import type { Exercise } from '../types';
import { APPARATUS, PUBLISH_CONDITION_TABLES, exerciseSlug } from './static/StaticPages';
import { EXERCISE_DESCRIPTIONS, EXERCISE_TITLES } from './static/exerciseDescriptions';
import { LANDINGS } from './static/landings';

// Titles and meta descriptions for every indexable static page. Home pages
// live in index.html and en/index.html. /app/, /health/ and the 404 are
// noindex and are not listed here. scripts/prerender.mjs clips the
// description to META_DESCRIPTION_MAX before writing the tag.

const LEVEL_PHRASE = { beginner: 'למתחילים', intermediate: 'ברמה בינונית', advanced: 'למתקדמים' } as const;

export function exerciseMetaDescription(ex: Exercise) {
  const custom = EXERCISE_DESCRIPTIONS[ex.id];
  if (custom) return custom;
  const benefits = ex.benefits.replace(/[.\s]+$/, '');
  const apparatus = APPARATUS[ex.apparatus].label;
  const muscles = ex.targetMuscles.slice(0, 2).join(' ו');
  // Lead with what the searcher gets (how to do it), then the specifics that
  // make the snippet stand out: apparatus, level and the main muscles.
  return `איך מבצעים ${ex.name}, תרגיל פילאטיס ${apparatus} ${LEVEL_PHRASE[ex.difficulty]}: ${benefits}. שלבי ביצוע ונשימה${muscles ? `, עבודה על ${muscles}` : ''}.`;
}

export function exercisePageTitle(ex: Exercise) {
  return EXERCISE_TITLES[ex.id] ?? `${ex.name}: איך מבצעים | תרגיל פילאטיס ${APPARATUS[ex.apparatus].label}`;
}

export const EXERCISES_INDEX_TITLE = 'ספריית תרגילי פילאטיס: מזרן, כיסא ומכשירים | פילאטיס בתנועה';

export function exercisesIndexDescription() {
  return `ספריית תרגילי פילאטיס בעברית: מזרן, רפורמר, קדילק, כיסא ואביזרים. לכל תרגיל ביצוע, נשימה ושרירים עיקריים${PUBLISH_CONDITION_TABLES ? ', והתאמה לגב תחתון, הריון ואחרי לידה' : ''}.`;
}

export const LEGAL_PAGES = [
  {
    path: 'privacy/',
    kind: 'privacy' as const,
    title: 'מדיניות פרטיות | פילאטיס בתנועה',
    name: 'מדיניות פרטיות',
    description: 'מדיניות הפרטיות של פילאטיס בתנועה: איזה מידע נאסף באתר ובכלי השיעורים, איך הוא נשמר, ולשם מה הוא משמש. המידע אינו נמכר ואינו מועבר לפרסום.',
  },
  {
    path: 'terms/',
    kind: 'terms' as const,
    title: 'תנאי שימוש | פילאטיס בתנועה',
    name: 'תנאי שימוש',
    description: 'תנאי השימוש באתר פילאטיס בתנועה: כלי לבניית שיעורים למדריכות, בעלות על המערכים, שיתוף בקישור ציבורי, והגבלת אחריות. הגלישה מהווה הסכמה.',
  },
];

export interface StaticMeta {
  path: string;
  title: string;
  description: string;
}

export function indexableStaticMeta(): StaticMeta[] {
  const pages: StaticMeta[] = [];
  const seen = new Set<string>();
  const add = (page: StaticMeta) => {
    if (seen.has(page.path)) throw new Error(`duplicate indexable meta ${page.path}`);
    seen.add(page.path);
    pages.push(page);
  };

  for (const page of LANDINGS) {
    if (page.noindex) continue;
    add({ path: `${page.slug}/`, title: page.title, description: page.description });
  }
  add({ path: 'exercises/', title: EXERCISES_INDEX_TITLE, description: exercisesIndexDescription() });
  for (const ex of INITIAL_EXERCISES) {
    add({
      path: `exercises/${exerciseSlug(ex)}/`,
      title: exercisePageTitle(ex),
      description: exerciseMetaDescription(ex),
    });
  }
  for (const page of LEGAL_PAGES) {
    add({ path: page.path, title: page.title, description: page.description });
  }
  return pages;
}
