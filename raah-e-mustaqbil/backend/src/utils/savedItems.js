import { CAREERS } from './careerCatalog.js';
import { UNIVERSITIES } from './universityCatalog.js';

/**
 * Turns saved records into the one item shape the Saved Items page uses:
 *   { type, id, title, subtitle, description, url, path, savedAt }
 *   type: 'career' | 'university' | 'resource'
 *   path: a page inside the app (careers, universities); url: an outside web link (resources)
 */
export const ITEM_TYPES = ['career', 'university', 'resource'];

const careerById = new Map(CAREERS.map((c) => [c.id, c]));
const universityById = new Map(UNIVERSITIES.map((u) => [u.id, u]));

/** Returns the cleaned address if it is a normal http(s) link, otherwise null (blocks javascript: and similar). */
export function safeHttpUrl(value) {
  try {
    const u = new URL(String(value).trim());
    return ['http:', 'https:'].includes(u.protocol) ? u.toString() : null;
  } catch {
    return null;
  }
}

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

export function careerItem(doc) {
  const c = careerById.get(doc.careerId);
  if (!c) return null; // the career was removed from the catalogue
  return {
    type: 'career',
    id: c.id,
    title: c.title,
    subtitle: c.field,
    description: c.description,
    url: null,
    path: '/career',
    savedAt: doc.createdAt,
  };
}

export function universityItem(doc) {
  const u = universityById.get(doc.universityId);
  if (!u) return null;
  return {
    type: 'university',
    id: u.id,
    title: u.name,
    subtitle: `${u.city} · ${u.sector === 'public' ? 'Public' : 'Private'}`,
    description: '',
    url: null,
    path: `/universities/${u.id}`,
    savedAt: doc.createdAt,
  };
}

export function resourceItem(doc) {
  return {
    type: 'resource',
    id: String(doc._id),
    title: doc.title,
    subtitle: doc.source || hostOf(doc.url),
    description: doc.note || '',
    url: doc.url,
    path: null,
    savedAt: doc.createdAt,
  };
}