export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  era: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  caption?: string;
  narrative: string[];
  culturalInsightTitle: string;
  culturalInsight: string;
  interactiveMode?: 'posture';
}

export interface PostureOption {
  id: 'turned' | 'direct';
  label: string;
  contextLabel: string;
  headAngle: string;
  handPosition: string;
  eyeLine: string;
  summary: string;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EnglishExpression {
  id: string;
  index: string;
  phrase: string;
  category: string;
  pronunciation: string;
  meaning: string;
  culturalLink: string;
  exampleSentence: string;
  dialogue: {
    speakerA: string;
    lineA: string;
    speakerB: string;
    lineB: string;
  };
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_korean_table_1796020972290.jpg',
  alt: 'Two pale celadon ceramic cups and a small stoneware bottle resting on a low Korean wooden dining table bathed in afternoon lattice shadows',
  caption: 'Fig. 1 — Handcrafted celadon cups on a low wooden table beneath traditional lattice window light.',
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'origins',
    number: '01',
    title: 'Roots in Confucian Propriety',
    era: 'Joseon Dynasty · 1392–1897',
    subtitle: 'How sharing a cup became a moral lesson in harmony and hierarchy.',
    image: '/src/assets/images/story_joseon_ritual_1796020972850.jpg',
    imageAlt: 'A traditional Korean ink-wash illustration of an elder scholar and younger student seated respectfully at a low wooden pavilion table',
    caption: 'Fig. 2 — Scholarly table gatherings emphasized seated order, calm posture, and deference to age.',
    narrative: [
      'During the Joseon Dynasty, Neo-Confucian philosophy shaped nearly every aspect of daily life in Korea, from family meals to formal state banquets. Central to this worldview was the principle of "Ye"—the outward practice of inner respect, order, and consideration for others.',
      'Drinking at the table was never viewed as mere casual indulgence. Scholars practiced "Judo," often translated as the Way of Drinking, alongside community rituals known as village drinking ceremonies. These gatherings taught young adults how to honor elders through measured posture and restrained movement.',
    ],
    culturalInsightTitle: 'Why Age Shapes the Table',
    culturalInsight:
      'In Confucian ethics, age represents lived wisdom and responsibility. Showing deference to older companions is not seen as submission; it is how younger people express gratitude and keep social harmony intact.',
  },
  {
    id: 'turning-away',
    number: '02',
    title: 'The Meaning Behind Turning Away',
    era: 'Living Tradition · Table Etiquette',
    subtitle: 'Why making eye contact while drinking in front of an elder feels too bold.',
    image: '/src/assets/images/story_turning_head_1796020973428.jpg',
    imageAlt: 'A young adult gently turning their head and shoulder sideways while holding a small ceramic cup politely near an older companion',
    caption: 'Fig. 3 — Turning slightly to the side and shielding the cup signals modesty and awareness.',
    narrative: [
      'To many international visitors, turning one’s head aside while taking a sip can look surprising—almost as if someone is hiding or pulling away from conversation. In Korean etiquette, the exact opposite is true.',
      'Historically, drinking directly while facing a parent, teacher, or elder was considered too brazen, as tilting the head back and raising a glass straight toward a senior’s face appeared confrontational. By rotating the upper body slightly and covering the cup lightly with the opposite hand, a younger person creates a polite boundary of modesty.',
    ],
    culturalInsightTitle: 'Visibility and Humility',
    culturalInsight:
      'Turning sideways hides the act of swallowing and keeps one’s gaze lower than the elder’s eye level, turning an everyday sip into a quiet bow of respect.',
  },
  {
    id: 'posture',
    number: '03',
    title: 'Choreography of the Gesture',
    era: 'Interactive Guide · Posture & Hands',
    subtitle: 'Explore the subtle difference between peer dining and drinking with an elder.',
    interactiveMode: 'posture',
    narrative: [
      'The gesture follows a gentle, natural rhythm rather than stiff theater. First, receive the poured drink with both hands—or hold the glass in your right hand while supporting your wrist or forearm with your left.',
      'Wait until the eldest person at the table raises their glass first. Then turn your torso slightly away from the elder—making sure not to turn straight into an even older person seated on your other side—shield the rim subtly with your free hand, and take your sip calmly.',
    ],
    culturalInsightTitle: 'Which Way Should You Turn?',
    culturalInsight:
      'If the elder sits to your left, turn gently to your right. If a more senior guest is on both sides, turn slightly toward your shoulder and use your free hand to discreetly shield the glass.',
  },
  {
    id: 'modern-table',
    number: '04',
    title: 'Warmth at Today’s Korean Table',
    era: 'Contemporary Korea · Shared Connection',
    subtitle: 'How international students and visitors carry the spirit forward.',
    image: '/src/assets/images/story_modern_gathering_1796020974650.jpg',
    imageAlt: 'Multigenerational friends and elders gathered warmly around a modern wooden dining table in Seoul under soft paper lanterns',
    caption: 'Fig. 4 — At modern tables across Seoul, respectful gestures deepen intergenerational warmth.',
    narrative: [
      'Today, Korean university students, office teams, and families still observe this gesture during mentor dinners, club welcomes, and holiday meals. Even as dining rooms have grown more relaxed, the small sideways turn remains one of the quickest ways to show social awareness.',
      'Best of all, the custom is about mindfulness rather than alcohol itself. International students or guests who prefer tea, barley water, or soda can still receive their glass with two hands and turn gently when taking their first sip—a thoughtful gesture hosts warmly remember.',
    ],
    culturalInsightTitle: 'Effort Over Perfection',
    culturalInsight:
      'Korean hosts never expect visitors to know every rule from day one. A gentle two-handed pour or a slight sideways turn immediately communicates genuine care for local culture.',
  },
];

export const POSTURE_OPTIONS: Record<'turned' | 'direct', PostureOption> = {
  turned: {
    id: 'turned',
    label: 'Turned Profile (With an Elder)',
    contextLabel: 'Respectful & Traditional',
    headAngle: 'Rotated 45°–75° away from the senior guest',
    handPosition: 'Cup held with both hands or shielded lightly by the free hand',
    eyeLine: 'Softly lowered, avoiding direct confrontation while sipping',
    summary:
      'Demonstrates modesty and deference toward parents, professors, mentors, or older colleagues at the table.',
  },
  direct: {
    id: 'direct',
    label: 'Facing Directly (With Close Peers)',
    contextLabel: 'Casual & Equal Standing',
    headAngle: '0° facing forward across the table',
    handPosition: 'Single hand comfortably holding the glass',
    eyeLine: 'Direct eye contact and relaxed conversation',
    summary:
      'Natural and welcoming among close friends of the same age, though considered too casual when seated with elders.',
  },
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Cultural Meaning',
    question:
      'Why do younger Koreans turn their head away when taking a drink in front of an older person?',
    options: [
      'To hide the expression on their face if the drink tastes bitter',
      'To show Confucian respect by avoiding drinking directly face-to-face with an elder',
      'To signal to the server that their glass needs to be refilled soon',
      'Because traditional tables were too narrow for everyone to face forward',
    ],
    correctIndex: 1,
    explanation:
      'Rooted in Confucian propriety, drinking directly while looking at an elder was seen as overly bold. Turning away quietly honors the elder’s status and keeps the table respectful.',
  },
  {
    id: 2,
    topic: 'Historical Origins',
    question:
      'Which historical era codified Korea’s formal drinking manners and scholarly rituals of respect?',
    options: [
      'The Joseon Dynasty, through Neo-Confucian codes and village drinking ceremonies',
      'The late twentieth century, during the rise of modern corporate office culture',
      'The Three Kingdoms period, solely as a military toast before travel',
      'The industrial era, to standardize restaurant seating arrangements',
    ],
    correctIndex: 0,
    explanation:
      'During the Joseon Dynasty (1392–1897), Neo-Confucian scholars formalized "Judo" (the Way of Drinking) and community rituals that emphasized seated hierarchy and modest posture.',
  },
  {
    id: 3,
    topic: 'Receiving & Pouring',
    question:
      'When an older mentor or host pours a drink into your glass, how should you hold your cup?',
    options: [
      'Leave the glass resting untouched on the table without lifting it',
      'Hold the cup casually with one hand while leaning back in your chair',
      'Hold the glass with both hands, or support your pouring arm with your left hand',
      'Tap the table twice before lifting the glass with your left hand only',
    ],
    correctIndex: 2,
    explanation:
      'Using both hands when pouring or receiving—or placing your left hand gently under your right wrist or chest—is a classic Korean sign of attentiveness and gratitude.',
  },
  {
    id: 4,
    topic: 'Direction & Posture',
    question:
      'Suppose an elder professor sits directly to your left. Which direction should you turn when taking a sip?',
    options: [
      'Turn straight toward the professor so they can see you finish your sip',
      'Turn gently to your right—away from the professor—and shield your cup slightly',
      'Stand up from your chair and walk to the corner of the room',
      'Keep your chin tilted upward while looking straight across the table',
    ],
    correctIndex: 1,
    explanation:
      'You turn away from the senior guest rather than toward them. Shielding the rim lightly with your free hand adds an extra touch of courtesy, especially at formal meals.',
  },
  {
    id: 5,
    topic: 'Non-Alcoholic Participation',
    question:
      'What should an international student or visitor do if they do not drink alcohol at a Korean dinner?',
    options: [
      'Skip the toast entirely and keep their glass upside down all evening',
      'Explain politely and follow the same two-handed and sideways-turning gestures with tea, water, or soda',
      'Pour their own drink silently before anyone else has been served',
      'Avoid sitting at the same table whenever seniors are present',
    ],
    correctIndex: 1,
    explanation:
      'Respectful table etiquette is about social warmth, not alcohol consumption. Using water, tea, or juice while still honoring the two-handed pour and gentle turn is warmly appreciated.',
  },
];

export const ENGLISH_EXPRESSIONS: EnglishExpression[] = [
  {
    id: 'out-of-respect',
    index: 'Expression 01',
    phrase: 'Out of respect for...',
    category: 'Prepositional Phrase · Courteous & Formal',
    pronunciation: 'OUT of re-SPECT for',
    meaning:
      'Doing—or choosing not to do—something specifically to honor another person’s dignity, feelings, or seniority.',
    culturalLink:
      'This is the clearest phrase in English to explain why younger diners turn their heads aside or wait for elders to lift their glasses first.',
    exampleSentence:
      'Many Korean students turn slightly away while drinking out of respect for their professors and older relatives.',
    dialogue: {
      speakerA: 'Maya (Exchange Student)',
      lineA: 'I noticed everyone turned to the side when taking their first sip tonight.',
      speakerB: 'Minjun (Senior Classmate)',
      lineB: 'Yes—we do that out of respect for our advisor at the head of the table.',
    },
  },
  {
    id: 'social-hierarchy',
    index: 'Expression 02',
    phrase: 'Social hierarchy',
    category: 'Noun Phrase · Academic & Cultural',
    pronunciation: 'SO-cial HI-er-ar-chy',
    meaning:
      'A visible or unspoken system of roles, age, or rank that shapes how members of a community speak, sit, and interact.',
    culturalLink:
      'Understanding Korean social hierarchy helps visitors see why age establishes mutual care: juniors show deference, while seniors often host and look after juniors.',
    exampleSentence:
      'Even a small gesture at the dinner table can reflect centuries of social hierarchy and mutual responsibility.',
    dialogue: {
      speakerA: 'Liam (Visiting Researcher)',
      lineA: 'Why did the oldest colleague pay for dinner and pour everyone’s first glass?',
      speakerB: 'Jisoo (Host Colleague)',
      lineB: 'In our social hierarchy, seniority brings responsibility—elders care for younger members, and juniors show respect in return.',
    },
  },
  {
    id: 'honor-a-tradition',
    index: 'Expression 03',
    phrase: 'Honor a tradition',
    category: 'Verb Collocation · Warm & Appreciative',
    pronunciation: 'HON-or a tra-DI-tion',
    meaning:
      'To practice, preserve, or show thoughtful appreciation for a long-standing cultural custom.',
    culturalLink:
      'International guests do not need to be born into Korean culture to honor a tradition; trying the two-handed pour or gentle turn shows genuine cultural curiosity.',
    exampleSentence:
      'Even when sipping sparkling water, international guests can honor a tradition by holding the glass with both hands.',
    dialogue: {
      speakerA: 'Elena (Graduate Student)',
      lineA: 'I don’t drink alcohol, so I wasn’t sure how to join the welcome toast.',
      speakerB: 'Professor Park',
      lineB: 'You honored the tradition wonderfully with your cup of barley tea—the thoughtfulness is what counts.',
    },
  },
];
