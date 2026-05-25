export const genericPlaces = [
  'this gym',
  'this place',
  'the facility',
  'the gym',
  'this location',
  'this fitness center',
];

export const defaultIssues = [
  {
    id: 'leg-extension',
    mentions: ['the leg extension', 'the leg extension machine', 'leg extensions'],
    details: [
      'the leg extension is often misaligned or out of service for weeks',
      'one side of the leg extension feels different from the other',
      'the leg extension gives uneven force between both legs',
      'leg extensions can cause knee discomfort instead of a clean contraction',
    ],
    effects: [
      'knee pressure becomes a real concern',
      'leg day feels unsafe',
      'the movement feels wrong from the first rep',
    ],
  },
  {
    id: 'hamstring-curl',
    mentions: ['the seated hamstring curl', 'the hamstring curl machine', 'seated hamstring curls'],
    details: [
      'the seated hamstring curl has the same alignment problems as the leg extension',
      'the hamstring curl feels uneven from side to side',
      'the seated hamstring curl does not feel smooth enough to trust under load',
      'the seated hamstring curl feels more like fighting the machine than training hamstrings',
    ],
    effects: [
      'hamstring work feels awkward',
      'proper form becomes difficult',
      'another lower-body machine becomes hard to trust',
    ],
  },
  {
    id: 'standing-leg-curl',
    mentions: ['the standing leg curl', 'the standing leg curl machine', 'the leg curl pads'],
    details: [
      'the standing leg curl pads are badly off-center',
      'the pads sit at noticeably different angles',
      'the standing leg curl puts pressure where it should not',
      'the alignment feels wrong before the set even starts',
    ],
    effects: [
      'the hamstring tendon takes unnecessary stress',
      'heavier sets feel risky',
      'the exercise becomes uncomfortable',
    ],
  },
  {
    id: 'row-machine',
    mentions: [
      'the chest-supported row',
      'the seated chest-supported row',
      'the wide-grip row handles',
    ],
    details: [
      'the wide row handles do not line up properly',
      'one side of the row pulls differently from the other',
      'the row loads the upper back unevenly',
      'the movement feels twisted instead of stable',
    ],
    effects: [
      'upper-back tightness becomes more likely',
      'rows feel lopsided',
      'training the back evenly becomes harder',
    ],
  },
  {
    id: 'lateral-raise',
    mentions: ['the lateral raise machine', 'lateral raises', 'the shoulder raise machine'],
    details: [
      'the lateral raise handles do not feel like they carry the same load',
      'the lateral raise machine keeps breaking down again and again',
      'one side of the lateral raise feels heavier than the other',
      'the machine feels unreliable even when it is technically available',
    ],
    effects: [
      'shoulder work becomes uneven',
      'keeping both sides balanced gets harder',
      'workouts get interrupted too often',
    ],
  },
  {
    id: 'cable-station',
    mentions: ['the narrow cable station', 'the cable station', 'the cable stack'],
    details: [
      'the cable station has different resistance on each side',
      'one cable feels noticeably heavier than the other',
      'the cable station does not feel balanced during bilateral movements',
      'the resistance mismatch is obvious while training',
    ],
    effects: [
      'form gets thrown off',
      'cable work feels uneven',
      'basic calibration feels overdue',
    ],
  },
  {
    id: 'angled-smith',
    mentions: ['the angled Smith machine', 'the angled Smith', 'the angled Smith setup'],
    details: [
      'the angled Smith has bar markings that are not aligned',
      'centering a bench under the angled Smith is almost impossible',
      'pressing on the angled Smith feels uneven',
      'the bench does not line up cleanly with the bar',
    ],
    effects: [
      'basic setup becomes frustrating',
      'pressing confidence takes a hit',
      'safe setup takes more effort than it should',
    ],
  },
  {
    id: 'straight-smith',
    mentions: ['the top-floor Smith machine', 'the straight Smith upstairs', 'the upstairs Smith'],
    details: [
      'the top-floor Smith has the same centering issue as the angled one',
      'the bench alignment is off upstairs too',
      'the upstairs Smith does not feel properly marked or centered',
      'the same Smith-machine problem repeats on another floor',
    ],
    effects: [
      'the problem starts to feel gym-wide',
      'another major station becomes limited',
      'both Smith options feel unreliable',
    ],
  },
  {
    id: 'treadmill',
    mentions: ['the treadmill', 'some treadmills', 'the cardio equipment'],
    details: [
      'the treadmill speed can jump without warning',
      'some treadmills have speed changes that feel genuinely dangerous',
      'the treadmill controls do not feel reliable',
      'the treadmill can go from normal pace to unsafe very quickly',
    ],
    effects: [
      'cardio becomes a real safety concern',
      'members are forced to take an unnecessary risk',
      'running there feels unsafe',
    ],
  },
];

export const openingTemplates = [
  "I've been trying to stay patient with [place], but the maintenance issues are getting hard to ignore.",
  '[place] has decent potential, but the equipment upkeep is seriously letting it down.',
  "I don't mind normal wear and tear in a gym, but what is happening at [place] feels beyond that.",
  'The problem at [place] is not one bad machine for a day; it is a pattern.',
  'I wanted to like [place], but too many machines feel unreliable now.',
  'My main issue with [place] is simple: the equipment does not feel properly maintained.',
  'Training here has become frustrating because I keep running into the same maintenance problems.',
  '[tonePrefix]the equipment situation at [place] needs real attention.',
  'A gym can be busy and still be well maintained, but [place] is missing that mark.',
  'The experience at [place] has gone down because basic machine maintenance is not being handled.',
  'I am writing this because these issues affect actual workouts, not just convenience.',
  'For a paid gym, [place] should be much more careful with equipment safety and alignment.',
];

export const issueSummaryTemplates = [
  'The biggest problems I noticed were [issueList].',
  'On recent visits, [issueList] stood out the most.',
  'The machines that bothered me most were [issueList].',
  'It is especially noticeable with [issueList].',
  'The recurring issues are around [issueList].',
  'My workouts have been affected most by [issueList].',
  '[issueList] should not keep slipping through maintenance.',
  'The concern is not cosmetic; [issueEffectList].',
  'These issues matter because [issueEffectList].',
];

export const bodyTemplates = [
  '[issueDetailLine].',
  'It is hard to train properly when machines feel uneven, misaligned, or unreliable.',
  'I have had to change exercises mid-workout because the machine I planned to use did not feel right.',
  'This is the kind of thing staff should catch before members have to complain about it repeatedly.',
  'When equipment starts affecting form or comfort, it stops being a small inconvenience.',
  'The frustrating part is that these are not hidden issues; you can feel them as soon as you use the machine.',
  'I am not expecting luxury, just equipment that feels safe and consistent.',
  'Several of these problems have been around long enough that they should already have been fixed.',
  'It makes the gym feel neglected, especially when the same machines keep having the same problems.',
  'Paying members should not have to guess which machines are safe to use.',
  'A quick patch is not enough when the alignment or resistance still feels wrong afterward.',
  'Even if the gym is usable, these issues make the experience much worse than it needs to be.',
  'I have skipped machines and changed my workout just to avoid risking bad form.',
  'Some days it feels like you spend more time finding a reliable station than actually training.',
  'This is not about being picky; uneven resistance and bad alignment can genuinely affect form.',
  'The gym should be inspecting these machines before someone gets hurt.',
  'Members have been working around these problems for too long.',
  'A machine being technically present does not help if it feels unsafe or uneven when you use it.',
];

export const closingTemplates = [
  'Would not recommend until the maintenance actually improves.',
  'I hope management takes this seriously and fixes the machines properly.',
  'Members deserve equipment that is safe, balanced, and maintained on time.',
  'For now, I would tell people to think twice before joining.',
  'This could be a much better gym if the basics were handled properly.',
  'I will update my review if the equipment is genuinely fixed.',
  'Until then, it is hard to trust the setup here.',
  'The gym needs real repairs, not temporary adjustments.',
  'People should know what they are walking into before paying for a membership.',
  'This needs proper accountability from management.',
  'Fixing these machines should be treated as urgent, not optional.',
  'Right now, the maintenance standard is not where it should be.',
];

export const punctuationStyles = ['plain'];

export const formalityPairs = [
  ["don't", 'do not'],
  ["doesn't", 'does not'],
  ["it's", 'it is'],
  ["I've", 'I have'],
  ["I'll", 'I will'],
  ["I'm", 'I am'],
  ["you're", 'you are'],
  ["they've", 'they have'],
  ["can't", 'cannot'],
  ["won't", 'will not'],
  ["what's", 'what is'],
];
