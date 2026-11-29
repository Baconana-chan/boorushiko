// Bump when the rendered thumbnail size or encoder changes: browsers cache /t/:id
// for a day, and a new query string makes them fetch the sharper image.
export const THUMB_VERSION = '2';

/**
 * Post ids get reused after a database reset, so the cache key also carries the
 * first bytes of the post hash. Without it a browser keeps a day-old thumbnail
 * of the previous post with the same id and the grid and the post page disagree.
 */
function versionOf(post: number | { md5?: string | null }): string {
  if (typeof post === 'number') return THUMB_VERSION;
  const md5 = post.md5?.slice(0, 8);
  return md5 ? `${THUMB_VERSION}-${md5}` : THUMB_VERSION;
}

type PostRef = number | { id: number; md5?: string | null };

/** Relative links keep the SPA working; absolute ones are for API consumers. */
export function postLinks(post: PostRef, baseUrl: string) {
  const id = typeof post === 'number' ? post : post.id;
  const version = versionOf(post);
  return {
    url: `/i/${id}?v=${version}`,
    thumbUrl: `/t/${id}?v=${version}`,
    absoluteUrl: `${baseUrl}/i/${id}?v=${version}`,
    absoluteThumbUrl: `${baseUrl}/t/${id}?v=${version}`,
  };
}
