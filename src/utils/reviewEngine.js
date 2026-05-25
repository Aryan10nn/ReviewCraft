import {
  bodyTemplates,
  closingTemplates,
  defaultIssues,
  formalityPairs,
  genericPlaces,
  issueSummaryTemplates,
  openingTemplates,
  punctuationStyles,
} from './templateBank.js';
import { getToneOption, toneModifiers } from './toneModifiers.js';

export function parseKeywords(input = '') {
  return input
    .split(',')
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}

export function generateReviews({
  keywordsInput = '',
  placeName = '',
  tone = 'frustrated',
  length = 'medium',
  count = 1,
  excludeReviews = [],
}) {
  const customKeywords = parseKeywords(keywordsInput);
  const issues = customKeywords.length ? createCustomIssues(customKeywords) : defaultIssues;
  const maxCount = Math.min(Math.max(Number(count) || 1, 1), 50);
  const excludedSignatures = new Set(excludeReviews);
  const generated = [];
  const usedOpeners = [];
  let previousStart = '';
  let attempts = 0;

  while (generated.length < maxCount && attempts < maxCount * 2000) {
    const candidate = buildReview({
      index: generated.length + attempts,
      issues,
      placeName,
      tone,
      length,
      previousStart,
      usedOpeners,
    });

    attempts += 1;

    if (
      !excludedSignatures.has(getReviewSignature(candidate.review)) &&
      !isTooSimilar(candidate.review, generated)
    ) {
      generated.push({
        id: generated.length + 1,
        review: candidate.review,
        tone: candidate.tone,
        charCount: candidate.review.length,
      });
      previousStart = getFirstWord(candidate.review);
      usedOpeners.push(candidate.openingTemplate);
    }
  }

  let fallbackAttempts = 0;

  while (generated.length < maxCount && fallbackAttempts < maxCount * 2000) {
    const fallback = buildReview({
      index: generated.length + attempts + Date.now(),
      issues,
      placeName,
      tone,
      length,
      previousStart,
      usedOpeners: [],
      forceExtraVariation: true,
    });

    if (
      !excludedSignatures.has(getReviewSignature(fallback.review)) &&
      !isTooSimilar(fallback.review, generated)
    ) {
      generated.push({
        id: generated.length + 1,
        review: fallback.review,
        tone: fallback.tone,
        charCount: fallback.review.length,
      });
      previousStart = getFirstWord(fallback.review);
    }

    attempts += 1;
    fallbackAttempts += 1;
  }

  return generated;
}

export function getReviewSignature(review) {
  return normalizeForCompare(review);
}

function buildReview({
  index,
  issues,
  placeName,
  tone,
  length,
  previousStart,
  usedOpeners,
  forceExtraVariation = false,
}) {
  const selectedTone = toneModifiers[tone] ?? toneModifiers.frustrated;
  const toneOption = getToneOption(tone);
  const openingTemplate = pickOpening(previousStart, usedOpeners);
  const issueSummaryTemplate = randomItem(issueSummaryTemplates);
  const bodyCount = getBodyCount(length);
  const bodyChoices = pickMany(bodyTemplates, bodyCount);
  const closingTemplate = randomItem(closingTemplates);
  const context = buildContext({
    index,
    issues,
    placeName,
    selectedTone,
    forceExtraVariation,
  });

  const templates =
    length === 'short'
      ? [issueSummaryTemplate, closingTemplate]
      : [openingTemplate, issueSummaryTemplate, ...bodyChoices, closingTemplate];

  const sentences = templates.map((template) => renderTemplate(template, context));

  const punctuationStyle = randomItem(punctuationStyles);
  const formal = Math.random() > 0.56;
  const review = polishReview(applyPunctuationStyle(sentences.join(' '), punctuationStyle), formal);
  const badge = randomItem(selectedTone.badges) ?? toneOption.shortLabel ?? toneOption.label;

  return {
    review,
    tone: badge,
    openingTemplate,
  };
}

function buildContext({ index, issues, placeName, selectedTone, forceExtraVariation }) {
  const issueCount = Math.min(issues.length, randomInt(2, 3));
  const selectedIssues = pickRotatedIssues(issues, index, issueCount);
  const renderedIssues = selectedIssues.map(renderIssue);
  const leadIssue = renderedIssues[0];
  const secondIssue = renderedIssues[1] ?? renderedIssues[0];
  const genericPlace = randomItem(genericPlaces);
  const place = placeName.trim() || genericPlace;
  const sentencePrefix = randomItem(selectedTone.sentencePrefixes);
  const tonePhrase = randomItem(selectedTone.phrases);
  const emphasis = forceExtraVariation ? randomItem(['for members', 'during peak hours', 'lately']) : '';

  return {
    keyword: leadIssue.mention,
    keyword2: secondIssue.mention,
    issueList: formatIssueList(renderedIssues.map((issue) => issue.mention)),
    issueDetailLine: formatDetailLine(renderedIssues),
    issueEffectList: formatIssueList(renderedIssues.map((issue) => issue.effect)),
    place,
    tonePrefix: sentencePrefix,
    tonePhrase,
    emphasis,
  };
}

function renderTemplate(template, context) {
  return Object.entries(context).reduce(
    (sentence, [key, value]) => sentence.replaceAll(`[${key}]`, value),
    template,
  );
}

function pickOpening(previousStart, usedOpeners) {
  let choice = randomItem(openingTemplates);
  let tries = 0;

  while (
    tries < 18 &&
    (getFirstWord(choice) === previousStart ||
      (usedOpeners.length < openingTemplates.length && usedOpeners.includes(choice)))
  ) {
    choice = randomItem(openingTemplates);
    tries += 1;
  }

  return choice;
}

function getBodyCount(length) {
  if (length === 'short') return 0;
  if (length === 'long') return randomInt(2, 3);
  return 1;
}

function pickMany(items, count) {
  const pool = [...items];
  const picked = [];

  while (picked.length < count && pool.length) {
    const index = randomInt(0, pool.length - 1);
    picked.push(pool.splice(index, 1)[0]);
  }

  return picked;
}

function pickRotatedIssues(issues, seedIndex, count) {
  const pool = [...issues];
  const picked = [];
  let cursor = seedIndex % pool.length;

  while (picked.length < count && pool.length) {
    const randomOffset = randomInt(0, pool.length - 1);
    cursor = (cursor + randomOffset) % pool.length;
    picked.push(pool.splice(cursor, 1)[0]);
    cursor %= Math.max(pool.length, 1);
  }

  return picked;
}

function renderIssue(issue) {
  return {
    mention: randomItem(issue.mentions),
    detail: randomItem(issue.details),
    effect: randomItem(issue.effects),
  };
}

function formatDetailLine(issues) {
  if (!issues.length) return 'the equipment does not feel properly maintained';
  if (issues.length === 1) return capitalize(issues[0].detail);

  return capitalize(formatIssueList(issues.map((issue) => issue.detail)));
}

function formatIssueList(items) {
  if (items.length <= 1) return items[0] ?? 'equipment maintenance problems';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;

  return `${items.slice(0, -1).join(', ')}, and ${items.at(-1)}`;
}

function createCustomIssues(keywords) {
  return keywords.map((keyword, index) => ({
    id: `custom-${index}`,
    mentions: [keyword],
    details: [
      `${keyword} has not been handled properly`,
      `${keyword} keeps affecting workouts`,
      `${keyword} has been noticeable for too long`,
    ],
    effects: [
      'it makes the workout frustrating',
      'it should have been fixed sooner',
      'it lowers the overall experience',
    ],
  }));
}

function capitalize(value) {
  return value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : value;
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getFirstWord(value) {
  const match = value
    .replace(/^\[tonePrefix\]/, '')
    .trim()
    .match(/[A-Za-z]+/);

  return match ? match[0].toLowerCase() : '';
}

function applyPunctuationStyle(review, style) {
  if (style === 'ellipsis') {
    return review.replace('. ', '... ');
  }

  if (style === 'dash') {
    return review.replace('. ', ' — ');
  }

  return review;
}

function polishReview(review, formal) {
  let polished = review
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s+—\s+/g, ' — ')
    .replace(/,\s*\./g, '.')
    .trim();

  if (formal) {
    formalityPairs.forEach(([informal, formalVersion]) => {
      polished = polished.replaceAll(informal, formalVersion);
    });
  }

  return sentenceCase(polished);
}

function sentenceCase(value) {
  return value.replace(/(^|[.!?]\s+)([a-z])/g, (match, boundary, letter) => {
    return `${boundary}${letter.toUpperCase()}`;
  });
}

function isTooSimilar(candidate, generated) {
  return generated.some((item) => similarity(candidate, item.review) > 0.8);
}

function similarity(a, b) {
  const left = normalizeForCompare(a);
  const right = normalizeForCompare(b);

  if (!left || !right) return 0;
  if (Math.abs(left.length - right.length) / Math.max(left.length, right.length) > 0.35) return 0;

  const distance = levenshteinDistance(left, right);
  return 1 - distance / Math.max(left.length, right.length);
}

function normalizeForCompare(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function levenshteinDistance(a, b) {
  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = new Array(b.length + 1);

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;

    for (let j = 1; j <= b.length; j += 1) {
      const substitutionCost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + substitutionCost,
      );
    }

    for (let j = 0; j <= b.length; j += 1) {
      previous[j] = current[j];
    }
  }

  return previous[b.length];
}
