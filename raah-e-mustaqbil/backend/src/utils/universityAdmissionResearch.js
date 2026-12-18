const EDUCATION_TERMS = /\b(inter(?:mediate)?|hssc|higher secondary|fsc|f\.sc|12th|a[- ]levels?|equivalent)\b/i;
const MINIMUM_TERMS = /\b(minimum|at least|required|must have|not less than)\b/i;
const TEST_TERMS = /\b(entry|admission|aptitude|entrance)\s*[- ]?test\b|\bNET\b|\bECAT\b|\bNAT\b/i;
const PERCENT_TERMS = /\b(\d{1,2}(?:\.\d{1,2})?)\s*(?:%|percent)(?![a-z])/i;
const DATE_TERMS =
  /\b(?:(?:0?[1-9]|[12]\d|3[01])(?:st|nd|rd|th)?\s+(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(?:20\d{2})?|(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(?:0?[1-9]|[12]\d|3[01])(?:st|nd|rd|th)?(?:,?\s+20\d{2})?|\d{1,2}[/-]\d{1,2}[/-]20\d{2})\b/i;

const compact = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

function nearestTermDistance(pattern, text, start, end) {
  const matcher = new RegExp(pattern.source, `${pattern.flags}g`);
  let nearest = Infinity;

  for (const match of text.matchAll(matcher)) {
    const matchEnd = match.index + match[0].length;
    const distance = match.index >= end
      ? match.index - end
      : matchEnd <= start ? start - matchEnd : 0;
    nearest = Math.min(nearest, distance);
  }

  return nearest;
}

export function filterOfficialUniversityResults(results, officialHost) {
  return results.filter((result) => {
    try {
      const url = new URL(result.url);
      const host = url.hostname.toLowerCase();
      return url.protocol === 'https:' &&
        (host === officialHost || host.endsWith(`.${officialHost}`));
    } catch {
      return false;
    }
  });
}

function sentencesFromResults(results) {
  return results.flatMap((result) => {
    const text = `${result.title}\n${result.content}\n${result.raw_content || ''}`;
    return text.split(/[\r\n]+|(?<=[.!?])\s+/)
      .map(compact)
      .filter(Boolean)
      .map((text) => ({ text, result }));
  });
}

function extractMinimumInterPercent(sentences) {
  const found = [];
  const criteriaExcerpts = [];

  for (const { text, result } of sentences) {
    if (!EDUCATION_TERMS.test(text) || !PERCENT_TERMS.test(text)) continue;

    criteriaExcerpts.push({
      text: text.slice(0, 360),
      sourceTitle: result.title,
      sourceUrl: result.url,
    });

    const percentages = new RegExp(PERCENT_TERMS.source, `${PERCENT_TERMS.flags}g`);
    for (const percentMatch of text.matchAll(percentages)) {
      const percentStart = percentMatch.index;
      const percentEnd = percentStart + percentMatch[0].length;
      const educationDistance = nearestTermDistance(EDUCATION_TERMS, text, percentStart, percentEnd);
      const testDistance = nearestTermDistance(TEST_TERMS, text, percentStart, percentEnd);
      const minimumDistance = nearestTermDistance(MINIMUM_TERMS, text, percentStart, percentEnd);

      if (
        educationDistance <= 70 &&
        minimumDistance <= 80 &&
        testDistance > educationDistance
      ) {
        found.push(Number(percentMatch[1]));
      }
    }
  }

  const uniquePercentages = [...new Set(found)];
  return {
    minimumInterPercent: uniquePercentages.length === 1 ? uniquePercentages[0] : null,
    criteriaConflict: uniquePercentages.length > 1,
    criteriaExcerpts: criteriaExcerpts.slice(0, 5),
  };
}

function dateStatus(dateText, now) {
  if (!/\b20\d{2}\b/.test(dateText) || /^\d{1,2}[/-]\d{1,2}[/-]20\d{2}$/.test(dateText)) {
    return 'year-unconfirmed';
  }
  const date = new Date(dateText);
  if (Number.isNaN(date.getTime())) return 'year-unconfirmed';
  return date >= new Date(now.getFullYear(), now.getMonth(), now.getDate()) ? 'upcoming' : 'past';
}

function extractEntryTestDates(sentences, now) {
  const seen = new Set();
  const dates = [];

  for (const { text, result } of sentences) {
    if (!TEST_TERMS.test(text)) continue;
    const match = text.match(DATE_TERMS);
    if (!match) continue;
    const key = `${result.url}:${match[0].toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    dates.push({
      date: match[0],
      status: dateStatus(match[0], now),
      excerpt: text.slice(0, 360),
      sourceTitle: result.title,
      sourceUrl: result.url,
    });
    if (dates.length === 8) break;
  }

  return dates;
}

export function extractOfficialAdmissionInfo({
  eligibilityResults,
  testDateResults,
  now = new Date(),
}) {
  const eligibilitySentences = sentencesFromResults(eligibilityResults);
  const { minimumInterPercent, criteriaConflict, criteriaExcerpts } =
    extractMinimumInterPercent(eligibilitySentences);

  return {
    minimumInterPercent,
    criteriaConflict,
    criteriaExcerpts,
    entryTestDates: extractEntryTestDates(sentencesFromResults(testDateResults), now),
  };
}

export function evaluateInterEligibility(admissionInfo, interMarks, maxInterMarks = 1100) {
  const interPercentage = Number(((interMarks / maxInterMarks) * 100).toFixed(2));
  const eligibilityStatus = admissionInfo.minimumInterPercent === null
    ? 'unknown'
    : interPercentage >= admissionInfo.minimumInterPercent ? 'meets-minimum' : 'below-minimum';

  return {
    interMarks,
    maxInterMarks,
    interPercentage,
    minimumInterPercent: admissionInfo.minimumInterPercent,
    eligibilityStatus,
    criteriaConflict: admissionInfo.criteriaConflict,
    criteriaExcerpts: admissionInfo.criteriaExcerpts,
    entryTestDates: admissionInfo.entryTestDates,
  };
}
