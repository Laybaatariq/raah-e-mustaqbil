import { CAREERS } from './careerCatalog.js';
import { UNIVERSITIES } from './universityCatalog.js';

/**
 * Turns saved records into the one item shape the Saved Items page uses:
 *   { type, id, title, subtitle, description, url, path, savedAt }
 */
export const ITEM_TYPES = ['career', 'university', 'idea', 'resource'];

const careerById = new Map(CAREERS.map((c) => [c.id, c]));
const universityById = new Map(UNIVERSITIES.map((u) => [u.id, u]));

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
  if (!c) return null;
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

export function researchIdeaItem(doc) {
  const idea = doc.idea;
  if (!idea?.id || !idea.title) return null;
  return {
    type: 'idea',
    id: idea.id,
    title: idea.title,
    subtitle: [idea.scope?.toUpperCase(), idea.domain].filter(Boolean).join(' · ') || 'Research idea',
    description: idea.summary || '',
    url: null,
    path: '/research',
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