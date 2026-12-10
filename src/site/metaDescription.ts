// Published <meta name="description"> length. Bing flags short snippets;
// results cut off past ~160 characters. The build and the test both use this.
// New copy should aim for 120–155; these bounds are the hard failure.

export const META_DESCRIPTION_MIN = 110;
export const META_DESCRIPTION_MAX = 160;

/** Clip at the last word so the published snippet is at most `max` characters. */
export function clipMetaDescription(text: string, max = META_DESCRIPTION_MAX): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(' ');
  // Prefer a word boundary when it still leaves a usable snippet. Otherwise
  // keep the character budget (ellipsis included) so the check can pass.
  const base = space >= META_DESCRIPTION_MIN ? cut.slice(0, space) : cut.slice(0, max - 1);
  const clipped = `${base}…`;
  return clipped.length <= max ? clipped : `${clipped.slice(0, max - 1)}…`;
}

export function metaDescriptionProblem(description: string): string | null {
  const length = description.length;
  if (length < META_DESCRIPTION_MIN) return `too short (${length} < ${META_DESCRIPTION_MIN})`;
  if (length > META_DESCRIPTION_MAX) return `too long (${length} > ${META_DESCRIPTION_MAX})`;
  return null;
}
