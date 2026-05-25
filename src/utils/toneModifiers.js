export const toneOptions = [
  {
    key: 'frustrated',
    label: 'Frustrated',
    icon: '😤',
    description: 'Direct, tired of repeated issues',
  },
  {
    key: 'neutral',
    label: 'Neutral / Matter-of-fact',
    shortLabel: 'Neutral',
    icon: '😐',
    description: 'Plain factual wording',
  },
  {
    key: 'disappointed',
    label: 'Disappointed',
    icon: '😔',
    description: 'Calm but clearly let down',
  },
  {
    key: 'critical',
    label: 'Strongly Critical',
    icon: '🔥',
    description: 'Sharper, more serious criticism',
  },
  {
    key: 'warning',
    label: 'Warning Others',
    shortLabel: 'Warning',
    icon: '⚠️',
    description: 'Cautionary language for readers',
  },
];

export const toneModifiers = {
  frustrated: {
    sentencePrefixes: [
      'Honestly, ',
      'At this point, ',
      'Again and again, ',
      'Seriously, ',
      'By now, ',
    ],
    phrases: [
      'unbelievable',
      'hard to ignore',
      'frustrating every single time',
      'the same tired problem',
      'not acceptable anymore',
    ],
    badges: ['Frustrated', 'Fed Up', 'Ignored Issue', 'Still Broken'],
  },
  neutral: {
    sentencePrefixes: ['', 'From my experience, ', 'In my visits, ', 'To be clear, '],
    phrases: [
      'a consistent issue',
      'a maintenance problem',
      'noticeable',
      'something that needs attention',
      'worth mentioning',
    ],
    badges: ['Neutral', 'Matter-of-fact', 'Factual', 'Balanced'],
  },
  disappointed: {
    sentencePrefixes: [
      'Unfortunately, ',
      'Sad to say, ',
      'I expected better, ',
      'It is disappointing, ',
      'At this point, ',
    ],
    phrases: [
      'really disappointing',
      'below what members should expect',
      'a letdown',
      'not what I hoped for',
      'hard to defend',
    ],
    badges: ['Disappointed', 'Let Down', 'Expected Better', 'Unfortunate'],
  },
  critical: {
    sentencePrefixes: [
      'Frankly, ',
      'This is unacceptable: ',
      'With zero accountability, ',
      'To be direct, ',
      'No serious gym should ignore this: ',
    ],
    phrases: [
      'completely unacceptable',
      'a serious failure',
      'zero accountability',
      'disgraceful',
      'poorly handled',
    ],
    badges: ['Strongly Critical', 'Unacceptable', 'Zero Accountability', 'Serious Issue'],
  },
  warning: {
    sentencePrefixes: [
      'Fair warning, ',
      'Heads up, ',
      'Beware: ',
      'Before you sign up, know that ',
      'To anyone considering it, ',
    ],
    phrases: [
      'something people should know',
      'a red flag',
      'worth thinking twice about',
      'a warning sign',
      'not something to overlook',
    ],
    badges: ['Warning', 'Think Twice', 'Fair Warning', 'Heads Up'],
  },
};

export function getToneOption(key) {
  return toneOptions.find((tone) => tone.key === key) ?? toneOptions[0];
}
