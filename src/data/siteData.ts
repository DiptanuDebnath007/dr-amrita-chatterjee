export type NormalCategory =
  | 'Menstrual Health'
  | 'PCOS'
  | 'Hormonal Health'
  | 'Pregnancy & Maternal Care'
  | 'Intimate & Sexual Health'
  | 'Fertility Awareness';

export type SeriesCategory =
  | 'All Series'
  | 'Decoding Gynae'
  | 'PCOS Saga'
  | 'Intimate Health'
  | 'Clinical & Ward'
  | 'Collaborations';

export interface QualificationItem {
  code: string;
  label: string;
}

export interface PhilosophyPillar {
  index: string;
  eyebrow: string;
  title: string;
  italicAccent: string;
  summary: string;
  detail: string;
  reflectionNote: string;
}

export interface FocusArea {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  summary: string;
  prepChecklist: string[];
  discussionPrompts: string[];
}

export interface MythTruthCard {
  id: string;
  category: NormalCategory;
  focusAreaId: string;
  question: string;
  commonMyth: string;
  stigmaFreeTruth: string;
  whenToConsult: string;
  reassuranceTag: string;
}

export interface ContentSeriesItem {
  id: string;
  title: string;
  seriesLabel: string;
  category: Exclude<SeriesCategory, 'All Series'>;
  episodeTag: string;
  format: 'Reel Series' | 'Educational Reel' | 'Storytelling' | 'Brand & Community';
  editorialNote: string;
  keyTakeaway: string;
  themeVariant: 'ivory' | 'blush' | 'burgundy' | 'stone';
  instagramUrl: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl?: string;
  thumbnailPosition?: string;
  thumbnailStyle?: 'cover' | 'editorial-cutout';
  reelShortcode?: string;
  focusAreaId?: string;
  hasIndividualPermalink: boolean;
  isLiveRecent?: boolean;
  publishedLabel?: string;
  likesCount?: number | null;
  commentsCount?: number | null;
}

export interface FeaturedInstagramReel {
  id: string;
  shortcode: string;
  title: string;
  seriesTag: string;
  topicLabel: string;
  captionExcerpt: string;
  focusAreaId: string;
  thumbnailUrl: string;
  instagramUrl: string;
  embedUrl: string;
}

export interface UnprovidedPlaceholders {
  /* PLACEHOLDER: Clinic Address — set when an official clinic address is confirmed */
  clinicAddress: string | null;
  /* PLACEHOLDER: Hospital Affiliations — add verified hospital affiliations when confirmed */
  hospitalAffiliations: string[];
  /* PLACEHOLDER: Consultation Fee — add verified consultation fee details when confirmed */
  consultationFee: string | null;
  /* PLACEHOLDER: Direct Clinic Email — add verified email if public inquiries are desired */
  contactEmail: string | null;
  /* PLACEHOLDER: Clinic Contact Phone — add verified phone number when confirmed */
  contactPhone: string | null;
  /* PLACEHOLDER: Verified Patient Testimonials — intentionally empty; never fabricate */
  testimonials: Array<{ quote: string; attribution: string }>;
}

export const SITE_DATA = {
  profile: {
    fullName: 'Dr. Amrita Chatterjee',
    brandName: 'The Gynae Giggles',
    profession: 'Obstetrician & Gynaecologist',
    country: 'India',
    qualificationsString: 'MBBS, MS, DNB, FMAS',
    qualifications: [
      { code: 'MBBS', label: 'Bachelor of Medicine, Bachelor of Surgery' },
      { code: 'MS', label: 'Master of Surgery (Obstetrics & Gynaecology)' },
      { code: 'DNB', label: 'Diplomate of National Board' },
      { code: 'FMAS', label: 'Fellowship in Minimal Access Surgery' },
    ] as QualificationItem[],
    tagline: 'Helping Women Understand – Is This Normal?',
    taglineLead: 'Helping Women Understand',
    taglineEmphasis: 'Is This Normal?',
    portrait: {
      // Exact primary portrait asset at /public/images/dr-amrita-chatterjee.png (1598x2000 RGBA)
      src: '/images/dr-amrita-chatterjee.png',
      repoPath: '/public/images/dr-amrita-chatterjee.png',
      alt: 'Dr. Amrita Chatterjee, Obstetrician & Gynaecologist and Founder of The Gynae Giggles',
    },
    studioPortrait: {
      // Official studio portrait at /public/images/dr-amrita-chatterjee-studio.jpg (1598x2000)
      src: '/images/dr-amrita-chatterjee-studio.jpg',
      repoPath: '/public/images/dr-amrita-chatterjee-studio.jpg',
      alt: 'Studio portrait of Dr. Amrita Chatterjee (MBBS, MS, DNB, FMAS), Obstetrician & Gynaecologist',
    },
    heroIntro:
      'Indian Obstetrician & Gynaecologist and founder of The Gynae Giggles—creating an honest, judgment-free space where everyday questions about periods, hormones, pregnancy, and intimate health are answered with warmth and clinical clarity.',
    aboutParagraphs: [
      'Dr. Amrita Chatterjee is an Obstetrician & Gynaecologist in India holding MBBS, MS, DNB, and FMAS qualifications. Through her clinical practice and her verified platform The Gynae Giggles, she bridges the gap between medical science and the everyday questions women often hesitate to voice aloud.',
      'Guided by the philosophy "Helping Women Understand – Is This Normal?", her educational work spans menstrual health, PCOS, hormonal balance, pregnancy and maternal health, fertility awareness, intimate health education, and preventive care.',
      'Whether demystifying painful intercourse, exploring practical PCOS breakfast options, sharing real reflections from hospital wards, or raising awareness around ectopic pregnancy, her voice remains steady: evidence-led, culturally grounded, and wholly free of shame.',
    ],
  },

  social: {
    instagramHandle: '@the_gynae_giggles',
    instagramUrl: 'https://www.instagram.com/the_gynae_giggles/',
    verified: true,
    metrics: {
      followers: '~67K',
      followersLabel: 'Followers',
      posts: '134',
      postsLabel: 'Posts',
      following: '358',
      followingLabel: 'Following',
    },
    managementHandle: '@blutribe.blubox',
    managementUrl: 'https://www.instagram.com/blutribe.blubox/',
  },

  booking: {
    provider: 'Calendly',
    calendlyUrl: 'https://calendly.com/thegynaegiggles',
    primaryCtaLabel: 'Book a Consultation',
    prepCtaLabel: 'Prepare & Book Consultation',
    disclaimer:
      'Educational Disclaimer: The interactive modules and articles on this website are intended solely for general women’s health awareness and patient education. They do not constitute a medical diagnosis, treatment plan, or substitute for an individualized 1-on-1 consultation with a qualified gynaecologist.',
  },

  philosophyPillars: [
    {
      index: '01',
      eyebrow: 'Chapter One · Stigma-Free Dialogue',
      title: 'Destigmatizing',
      italicAccent: "Women's Health",
      summary:
        'Too many women quietly normalize discomfort or hesitate to ask intimate questions out of embarrassment.',
      detail:
        'From painful intercourse to unexpected cycle changes, The Gynae Giggles replaces whispered myths with calm, respectful conversations—so every woman knows her questions deserve a straight, compassionate answer.',
      reflectionNote: 'No question is too small, awkward, or overdue.',
    },
    {
      index: '02',
      eyebrow: 'Chapter Two · Evidence With Empathy',
      title: 'Science Made',
      italicAccent: 'Human',
      summary:
        'Clinical training (MBBS, MS, DNB, FMAS) translated into clear, relatable language rooted in real life.',
      detail:
        'Medical terminology shouldn’t feel like a locked door. Whether unpacking PCOS breakfast habits or explaining ectopic pregnancy warning signs, clinical truth becomes far more empowering when it feels approachable and honest.',
      reflectionNote: 'Rooted in clinical rigour, delivered in human warmth.',
    },
    {
      index: '03',
      eyebrow: 'Chapter Three · Ahead of Symptoms',
      title: 'Preventive &',
      italicAccent: 'Informed Care',
      summary:
        'Understanding your reproductive health before a crisis arrives changes how you navigate every decade.',
      detail:
        'Preventive healthcare education, fertility awareness, and hormonal literacy help women recognize what is routine, spot red flags earlier, and walk into clinical consultations feeling prepared and heard.',
      reflectionNote: 'Clarity today builds confidence for every life stage.',
    },
  ] as PhilosophyPillar[],

  // All 10 verified Areas of Focus
  areasOfFocus: [
    {
      id: 'reproductive-health',
      number: '01',
      title: "Women's reproductive health",
      shortTag: 'Foundational Care',
      summary:
        'Comprehensive guidance across reproductive life stages—helping you understand normal anatomy, cycle rhythms, and long-term gynaecological wellbeing.',
      prepChecklist: [
        'Note the start date of your last menstrual period (LMP) and typical cycle length.',
        'Jot down any new physical changes, discomfort, or questions you have hesitated to ask.',
        'Keep a list of any ongoing medications, supplements, or past surgical history handy.',
        'Gather recent ultrasound or lab reports if you already have them (not required to start).',
      ],
      discussionPrompts: [
        'What baseline checks make sense for my current age and life stage?',
        'How do I distinguish everyday cycle variations from symptoms worth investigating?',
      ],
    },
    {
      id: 'menstrual-health',
      number: '02',
      title: 'Menstrual health and menstrual problems',
      shortTag: 'Cycles & Flow',
      summary:
        'Evidence-based clarity on irregular periods, painful cramps, heavy bleeding, spotting, and cycle tracking—without brushing pain aside as “just normal.”',
      prepChecklist: [
        'Track your last 2–3 cycle start dates, flow duration, and days of heaviest bleeding.',
        'Note how pain affects your daily work, sleep, or college routine on a 1–10 scale.',
        'Mention any passing of large clots, intermenstrual spotting, or severe fatigue.',
        'List pain-relief measures or remedies you have already tried.',
      ],
      discussionPrompts: [
        'Is my level of period pain or flow within a healthy range?',
        'What underlying factors could be causing my cycles to shift?',
      ],
    },
    {
      id: 'pcos',
      number: '03',
      title: 'PCOS (Polycystic Ovary Syndrome)',
      shortTag: 'Metabolic & Ovarian',
      summary:
        'Nuanced, non-shaming guidance on PCOS diagnosis, practical Indian nutrition habits, cycle regularity, insulin sensitivity, and sustainable care.',
      prepChecklist: [
        'Write down your cycle intervals over the last 6 months and any missed periods.',
        'Note symptoms like persistent acne, unwanted facial/body hair, scalp thinning, or energy dips.',
        'Keep previous pelvic ultrasound or hormone/glucose reports nearby if already done.',
        'Think about your realistic daily meal and movement routine so guidance fits your life.',
      ],
      discussionPrompts: [
        'Do my symptoms and reports actually meet PCOS diagnostic criteria?',
        'What sustainable nutrition and medical steps make sense for my goals?',
      ],
    },
    {
      id: 'hormonal-health',
      number: '04',
      title: 'Hormonal health',
      shortTag: 'Endocrine Balance',
      summary:
        'Understanding how reproductive hormones interact with mood, skin, sleep, thyroid balance, and energy throughout different phases of life.',
      prepChecklist: [
        'Note when symptoms peak in relation to your menstrual cycle (e.g., pre-period week).',
        'List recent changes in sleep quality, stress load, weight trends, or mood.',
        'Keep any recent thyroid, prolactin, vitamin, or iron panels ready if available.',
        'Note any hormonal contraception you currently use or recently stopped.',
      ],
      discussionPrompts: [
        'Which hormone tests are genuinely useful—and which ones are unnecessary?',
        'How do cycle-linked hormonal shifts explain what I have been experiencing?',
      ],
    },
    {
      id: 'pregnancy-maternal',
      number: '05',
      title: 'Pregnancy and maternal health',
      shortTag: 'Antenatal & Maternal',
      summary:
        'Warm, clinically grounded guidance for preconception planning, early pregnancy awareness (including ectopic pregnancy signs), and maternal wellness.',
      prepChecklist: [
        'Have your last menstrual period (LMP) date and positive pregnancy test date written down.',
        'Keep any early beta-hCG blood work, antenatal scans, or prescriptions accessible.',
        'Note any nausea, cramping, spotting, dizziness, or specific questions about daily habits.',
        'Write down any medical history from prior pregnancies, if applicable.',
      ],
      discussionPrompts: [
        'What early pregnancy symptoms are reassuring, and which require prompt evaluation?',
        'How can I plan nutrition, rest, and follow-up milestones thoughtfully?',
      ],
    },
    {
      id: 'fertility-awareness',
      number: '06',
      title: 'Fertility awareness',
      shortTag: 'Cycle Literacy',
      summary:
        'Clear, calm education on ovulation biology, fertile windows, preconception preparation, and age-appropriate fertility planning without panic.',
      prepChecklist: [
        'Note how long you have been tracking cycles or planning conception (if applicable).',
        'Record any cycle irregularity, ovulation tracking observations, or partner history.',
        'Bring any prior fertility, AMH, or ultrasound reports if already conducted.',
        'Write down your timeline and priorities so the conversation stays aligned with you.',
      ],
      discussionPrompts: [
        'How do I accurately understand my ovulation window without guesswork?',
        'When is the right time to look deeper into fertility evaluations?',
      ],
    },
    {
      id: 'gynaecological-concerns',
      number: '07',
      title: 'Gynaecological concerns',
      shortTag: 'Clinical Evaluation',
      summary:
        'Thoughtful assessment and second-opinion clarity for pelvic discomfort, fibroids, ovarian cysts, unusual discharge, or minimal-access surgical questions.',
      prepChecklist: [
        'Describe the location, timing, and duration of your primary symptom in your own words.',
        'Gather imaging reports (pelvic ultrasound/MRI) or discharge summaries if you have them.',
        'Note what makes symptoms better or worse day to day.',
        'Write down your top 3 questions so nothing gets forgotten during the consultation.',
      ],
      discussionPrompts: [
        'What are the likely reasons behind my symptoms, and what tests clarify them?',
        'What conservative versus procedural options should I understand?',
      ],
    },
    {
      id: 'intimate-sexual-health',
      number: '08',
      title: 'Intimate and sexual health education',
      shortTag: 'Zero Judgment',
      summary:
        'Respectful, candid, shame-free support around painful intercourse, vaginal comfort, lubrication, contraception awareness, and intimate wellbeing.',
      prepChecklist: [
        'Know you can describe symptoms in whatever plain words feel comfortable—zero judgment.',
        'Note whether discomfort occurs at entry, deeply, occasionally, or consistently.',
        'Mention any itching, dryness, recurrent infections, or recent soap/product changes.',
        'Write down questions about comfort, contraception, or safe intimacy you want answered.',
      ],
      discussionPrompts: [
        'Why does intimacy feel painful or uncomfortable, and what can help?',
        'What everyday intimate hygiene practices help versus harm natural balance?',
      ],
    },
    {
      id: 'womens-health-awareness',
      number: '09',
      title: "Women's health awareness",
      shortTag: 'Myth Busting',
      summary:
        'Replacing internet anxiety and inherited taboos with trustworthy, culturally aware answers to the question every woman asks: "Is this normal?"',
      prepChecklist: [
        'List the top 2–3 health questions or confusing myths you have come across recently.',
        'Note any subtle changes in your body that you have been unsure whether to bring up.',
        'Bring curiosity—this space is designed for clear, calm dialogue.',
        'Keep your basic cycle and health background handy for personalized context.',
      ],
      discussionPrompts: [
        'How do I separate evidence-based women’s health advice from viral myths?',
        'Are the changes I am noticing part of a normal physiological variation?',
      ],
    },
    {
      id: 'preventive-healthcare',
      number: '10',
      title: 'Preventive healthcare education',
      shortTag: 'Proactive Wellness',
      summary:
        'Proactive guidance on age-appropriate gynaecological check-ups, cervical health awareness, vaccination literacy, and long-term preventive habits.',
      prepChecklist: [
        'Note the date of your last routine gynaecological check-up or screening (if any).',
        'Check any relevant family history of reproductive, thyroid, or metabolic conditions.',
        'Write down questions on preventive screenings or vaccinations relevant to your age.',
        'Share your lifestyle goals so preventive advice stays practical and sustainable.',
      ],
      discussionPrompts: [
        'Which preventive screenings should I prioritize in my 20s, 30s, or beyond?',
        'How often should I schedule routine check-ups when I feel completely fine?',
      ],
    },
  ] as FocusArea[],

  normalCategories: [
    'Menstrual Health',
    'PCOS',
    'Hormonal Health',
    'Pregnancy & Maternal Care',
    'Intimate & Sexual Health',
    'Fertility Awareness',
  ] as NormalCategory[],

  mythTruthCards: [
    {
      id: 'normal-period-pain',
      category: 'Menstrual Health',
      focusAreaId: 'menstrual-health',
      question: 'Is severe period pain that disrupts work or sleep just a normal part of having periods?',
      commonMyth:
        '“Everyone gets bad cramps—you just have to endure it every month until life changes.”',
      stigmaFreeTruth:
        'Mild cramping on the first day or two can be common, but pain severe enough to stop you from functioning, attending work, or sleeping well is NOT something you should silently tolerate. Conditions like endometriosis, adenomyosis, or fibroids often go unrecognized for years because pain is normalized.',
      whenToConsult:
        'Worth discussing if pain steadily worsens over time, over-the-counter relief barely helps, or pain shows up outside your period days.',
      reassuranceTag: 'Pain deserves attention',
    },
    {
      id: 'normal-cycle-variation',
      category: 'Menstrual Health',
      focusAreaId: 'menstrual-health',
      question: 'Does a “normal” cycle have to arrive on the exact 28th day every single month?',
      commonMyth:
        '“If my period shifts by 3 or 4 days, something must be seriously wrong with my uterus.”',
      stigmaFreeTruth:
        'A textbook 28-day clock is an average, not a strict rule. For many adults, cycles between roughly 21 and 35 days—with a few days of natural variation from travel, stress, or illness—can still fall within a healthy physiological range.',
      whenToConsult:
        'Consider checking in if cycles are consistently shorter than 21 days, longer than 35 days, suddenly skipped, or accompanied by heavy clotting.',
      reassuranceTag: 'Bodies aren’t clocks',
    },
    {
      id: 'normal-pcos-breakfast',
      category: 'PCOS',
      focusAreaId: 'pcos',
      question: 'Does managing PCOS mean giving up traditional Indian breakfasts forever?',
      commonMyth:
        '“PCOS requires extreme crash diets, starving through mornings, or cutting out every Indian dish.”',
      stigmaFreeTruth:
        'Sustainable PCOS care is rarely built on extreme restriction. Pairing protein, fibre, and healthy fats with familiar Indian breakfast staples—rather than skipping meals or eating refined carbs alone—helps support steadier blood sugar and energy throughout the day.',
      whenToConsult:
        'A 1-on-1 review helps tailor medical and lifestyle strategies to your specific PCOS pattern rather than generic internet meal rules.',
      reassuranceTag: 'Inspired by PCOS Saga',
    },
    {
      id: 'normal-pcos-ultrasound',
      category: 'PCOS',
      focusAreaId: 'pcos',
      question: 'If an ultrasound mentions “polycystic ovaries,” do I automatically have PCOS?',
      commonMyth:
        '“One ultrasound line means a lifelong diagnosis, even if my cycles and hormones are fine.”',
      stigmaFreeTruth:
        'Ultrasound appearance alone does not establish a PCOS diagnosis. Clinicians look at a broader picture—including cycle regularity, clinical or lab signs of androgen excess, and excluding other causes—before labelling it PCOS.',
      whenToConsult:
        'Bring your scan and cycle history to a gynaecologist for an accurate interpretation before jumping into self-prescribed supplements.',
      reassuranceTag: 'Context over labels',
    },
    {
      id: 'normal-hormonal-discharge',
      category: 'Hormonal Health',
      focusAreaId: 'hormonal-health',
      question: 'Is changing vaginal discharge across the month a sign of an infection?',
      commonMyth:
        '“Any noticeable discharge means something is unclean or infected.”',
      stigmaFreeTruth:
        'Clear, creamy, or stretchy egg-white-like discharge often shifts naturally across your menstrual cycle as estrogen and progesterone rise and fall. It is actually part of your body’s healthy, self-cleaning physiology.',
      whenToConsult:
        'Seek evaluation if discharge suddenly develops a strong unpleasant odour, greenish/greyish colour, curdy texture, itching, burning, or pelvic pain.',
      reassuranceTag: 'Physiology, not taboo',
    },
    {
      id: 'normal-hormonal-pms',
      category: 'Hormonal Health',
      focusAreaId: 'hormonal-health',
      question: 'Are intense pre-period mood shifts and exhaustion just “in my head”?',
      commonMyth:
        '“Mood dips, bloating, or fatigue before periods are exaggerated or purely emotional.”',
      stigmaFreeTruth:
        'Hormonal fluctuations in the luteal phase genuinely affect brain neurotransmitters, sleep quality, and energy. While mild PMS is common, overwhelming mood changes or persistent fatigue can point to PMDD, iron deficiency, or thyroid shifts that can be thoughtfully evaluated.',
      whenToConsult:
        'Book a conversation if premenstrual symptoms disrupt relationships, work, or mental wellbeing month after month.',
      reassuranceTag: 'Real, valid biology',
    },
    {
      id: 'normal-ectopic-awareness',
      category: 'Pregnancy & Maternal Care',
      focusAreaId: 'pregnancy-maternal',
      question: 'Why is early pregnancy awareness around ectopic pregnancy so important?',
      commonMyth:
        '“Once a pregnancy test is positive, you only need to check in with a doctor much later.”',
      stigmaFreeTruth:
        'In an ectopic pregnancy, a fertilized egg implants outside the main uterine cavity—most often in a fallopian tube. Early clinical check-ins confirm healthy uterine implantation and catch warning signs before complications escalate.',
      whenToConsult:
        'Seek urgent medical care in early pregnancy for sharp one-sided pelvic/abdominal pain, unusual bleeding, shoulder-tip pain, or sudden dizziness.',
      reassuranceTag: 'Early awareness saves lives',
    },
    {
      id: 'normal-early-cramping',
      category: 'Pregnancy & Maternal Care',
      focusAreaId: 'pregnancy-maternal',
      question: 'Is every twinge or mild cramp in early pregnancy a sign that something is wrong?',
      commonMyth:
        '“Any abdominal sensation in the first trimester means an immediate emergency.”',
      stigmaFreeTruth:
        'Gentle stretching sensations or mild, brief cramping without bleeding can happen as the uterus adapts early in pregnancy. Knowing the difference between mild physiological adaptation and red-flag symptoms brings immense peace of mind.',
      whenToConsult:
        'Always check in promptly with your obstetrician if cramping is severe, persistent, one-sided, or paired with spotting or bleeding.',
      reassuranceTag: 'Calm clarity matters',
    },
    {
      id: 'normal-painful-intercourse',
      category: 'Intimate & Sexual Health',
      focusAreaId: 'intimate-sexual-health',
      question: 'Is painful intercourse something women are simply expected to put up with?',
      commonMyth:
        '“Discomfort during intimacy is unavoidable, embarrassing to mention, or just gets better if you ignore it.”',
      stigmaFreeTruth:
        'Painful intercourse (dyspareunia) is common—and it is NEVER something you simply have to endure. Causes range from inadequate lubrication, pelvic floor tension, and vaginismus to infections, endometriosis, or hormonal dryness—all of which can be discussed openly and addressed with compassion.',
      whenToConsult:
        'Speak with a gynaecologist whenever intimacy repeatedly causes stinging, tightness, burning, or deep pelvic ache.',
      reassuranceTag: 'Zero shame, real relief',
    },
    {
      id: 'normal-intimate-washes',
      category: 'Intimate & Sexual Health',
      focusAreaId: 'intimate-sexual-health',
      question: 'Do scented intimate washes or internal douching keep vaginal health cleaner?',
      commonMyth:
        '“Fragranced washes and internal cleansing prevent infections and odour.”',
      stigmaFreeTruth:
        'The vagina has a protective acidic microbiome that cleans itself naturally. Harsh fragranced products or internal douching can disrupt protective flora and actually trigger irritation or recurrent imbalance. Gentle external cleansing with plain lukewarm water is usually enough.',
      whenToConsult:
        'If you are using washes to mask itching, persistent odour, or discomfort, consult a gynaecologist to address the true cause gently.',
      reassuranceTag: 'Protect your microbiome',
    },
    {
      id: 'normal-fertility-window',
      category: 'Fertility Awareness',
      focusAreaId: 'fertility-awareness',
      question: 'Do period-tracking apps always pinpoint the exact day I ovulate?',
      commonMyth:
        '“My phone app says Day 14 is ovulation, so that date is guaranteed every cycle.”',
      stigmaFreeTruth:
        'Most apps estimate ovulation using mathematical averages from past cycles—not your live biology. Ovulation can shift earlier or later depending on cycle length, stress, or PCOS, which is why learning real biological cues and clinical basics is far more reliable.',
      whenToConsult:
        'A fertility-awareness consult can help you interpret your cycle accurately whether you are planning soon or simply planning ahead.',
      reassuranceTag: 'Biology over algorithms',
    },
    {
      id: 'normal-fertility-timeline',
      category: 'Fertility Awareness',
      focusAreaId: 'fertility-awareness',
      question: 'Should you wait until you face a problem before talking about fertility awareness?',
      commonMyth:
        '“Fertility conversations are only for couples struggling for years.”',
      stigmaFreeTruth:
        'Proactive fertility literacy removes panic later. Understanding cycle health, thyroid/iron basics, preconception folic acid, and realistic timelines helps women make informed decisions calmly on their own terms.',
      whenToConsult:
        'Consider a preconception or fertility awareness check-in a few months before planning, or earlier if cycles are irregular or you have known gynaecological conditions.',
      reassuranceTag: 'Informed, never pressured',
    },
  ] as MythTruthCard[],

  seriesCategories: [
    'All Series',
    'Decoding Gynae',
    'PCOS Saga',
    'Intimate Health',
    'Clinical & Ward',
    'Collaborations',
  ] as SeriesCategory[],

  // 5 Verified, Live Playable Public Instagram Reels from @the_gynae_giggles
  featuredReels: [
    {
      id: 'reel-decoding-gynae-ep3',
      shortcode: 'DhCtvwshfRt',
      title: 'Decoding Gynae – Episode 3: Galat Darwaza',
      seriesTag: 'Decoding Gynae',
      topicLabel: 'Episode 03 · Anatomy & Conception',
      captionExcerpt:
        '“Infertility is not always a consequence of an underlying medical condition. Sometimes, a lack of awareness about reproductive anatomy, the female reproductive tract, and the physiological process of conception can also contribute to difficulties in achieving pregnancy.”',
      focusAreaId: 'fertility-awareness',
      thumbnailUrl: '/images/reels/DhCtvwshfRt.jpg',
      instagramUrl: 'https://www.instagram.com/reel/DhCtvwshfRt/',
      embedUrl: 'https://www.instagram.com/reel/DhCtvwshfRt/embed/',
    },
    {
      id: 'reel-pcos-saga-ep1',
      shortcode: 'DcGgVVVRtA3',
      title: 'PCOS Saga – Breakfast Options, Episode 1',
      seriesTag: 'The PCOS Saga',
      topicLabel: 'Episode 01 · Practical Nutrition',
      captionExcerpt:
        '“Episode 1 — The PCOS Saga: PCOS facts & foods.” Sustainable, everyday Indian breakfast clarity built around balance rather than crash diets.',
      focusAreaId: 'pcos',
      thumbnailUrl: '/images/reels/DcGgVVVRtA3.jpg',
      instagramUrl: 'https://www.instagram.com/reel/DcGgVVVRtA3/',
      embedUrl: 'https://www.instagram.com/reel/DcGgVVVRtA3/embed/',
    },
    {
      id: 'reel-painful-intercourse',
      shortcode: 'Dg17Wr4M6c6',
      title: 'Causes You Are Having Painful Intercourse',
      seriesTag: 'Intimate Health Education',
      topicLabel: 'Zero-Shame Clinical Clarity',
      captionExcerpt:
        '“Painful intercourse is not NORMAL!!” — Opening a candid, respectful conversation so women know discomfort deserves answers, never silence.',
      focusAreaId: 'intimate-sexual-health',
      thumbnailUrl: '/images/reels/Dg17Wr4M6c6.jpg',
      instagramUrl: 'https://www.instagram.com/reel/Dg17Wr4M6c6/',
      embedUrl: 'https://www.instagram.com/reel/Dg17Wr4M6c6/embed/',
    },
    {
      id: 'reel-vaginal-dryness',
      shortcode: 'DhFoQVtpyP5',
      title: 'Why Are You Dry? — Vaginal Dryness Explained',
      seriesTag: 'Hormonal & Intimate Health',
      topicLabel: 'Hormones, Stress & Comfort',
      captionExcerpt:
        '“Vaginal dryness is not just a menopause-related concern! Hormonal changes, medications, breastfeeding, stress and inadequate arousal can all contribute. Understanding the cause is the first step towards finding the right solution.”',
      focusAreaId: 'intimate-sexual-health',
      thumbnailUrl: '/images/reels/DhFoQVtpyP5.jpg',
      instagramUrl: 'https://www.instagram.com/reel/DhFoQVtpyP5/',
      embedUrl: 'https://www.instagram.com/reel/DhFoQVtpyP5/embed/',
    },
    {
      id: 'reel-clinical-milestone',
      shortcode: 'Dgzc92rggcj',
      title: 'Ward Stories, Highlights & Officially MBBS, MS, DNB, FMAS',
      seriesTag: 'Clinical Journey & Highlights',
      topicLabel: 'Credentials · Ward Stories · Ectopic',
      captionExcerpt:
        '“All Because I love updating my bio — Officially MBBS MS (OBGY) DNB (OBGY) FMAS (AMASI).” Celebrating surgical & clinical milestones alongside Ward Stories, Ectopic, and Collabs.',
      focusAreaId: 'womens-health-awareness',
      thumbnailUrl: '/images/reels/Dgzc92rggcj.jpg',
      instagramUrl: 'https://www.instagram.com/reel/Dgzc92rggcj/',
      embedUrl: 'https://www.instagram.com/reel/Dgzc92rggcj/embed/',
    },
  ] as FeaturedInstagramReel[],

  // 6 Verified Signature Series Directory Cards with Real Official Instagram Thumbnails
  contentHubItems: [
    {
      id: 'decoding-gynae-ep3',
      title: 'Decoding Gynae – Episode 3: Galat Darwaza',
      seriesLabel: 'Decoding Gynae',
      category: 'Decoding Gynae',
      episodeTag: 'Episode 03',
      format: 'Reel Series',
      editorialNote:
        'Breaking down everyday misconceptions about reproductive anatomy and conception with signature warmth, clarity, and relatable storytelling.',
      keyTakeaway:
        'Replacing awkward myths with honest, everyday understanding—one candid episode at a time.',
      themeVariant: 'burgundy',
      thumbnailUrl: '/images/reels/DhCtvwshfRt.jpg',
      thumbnailPosition: 'object-[50%_38%]',
      thumbnailStyle: 'cover',
      reelShortcode: 'DhCtvwshfRt',
      focusAreaId: 'fertility-awareness',
      instagramUrl: 'https://www.instagram.com/reel/DhCtvwshfRt/',
      hasIndividualPermalink: true,
    },
    {
      id: 'pcos-saga-ep1',
      title: 'PCOS Saga – Breakfast Options, Episode 1',
      seriesLabel: 'PCOS Saga',
      category: 'PCOS Saga',
      episodeTag: 'Episode 01',
      format: 'Reel Series',
      editorialNote:
        'Practical, culturally grounded Indian breakfast ideas for PCOS—focused on balance and nourishment instead of restrictive diet culture.',
      keyTakeaway:
        'Thoughtful morning choices designed to support PCOS care without giving up real, everyday food.',
      themeVariant: 'ivory',
      thumbnailUrl: '/images/reels/DcGgVVVRtA3.jpg',
      thumbnailPosition: 'object-[50%_26%]',
      thumbnailStyle: 'cover',
      reelShortcode: 'DcGgVVVRtA3',
      focusAreaId: 'pcos',
      instagramUrl: 'https://www.instagram.com/reel/DcGgVVVRtA3/',
      hasIndividualPermalink: true,
    },
    {
      id: 'painful-intercourse',
      title: 'Educational Content: Painful Intercourse',
      seriesLabel: 'Intimate Health Education',
      category: 'Intimate Health',
      episodeTag: 'Patient Guide',
      format: 'Educational Reel',
      editorialNote:
        'An empathetic, judgment-free deep dive into why painful intercourse happens and why women never have to dismiss discomfort as normal.',
      keyTakeaway:
        'Opening up a taboo topic with clinical respect so women feel safe seeking real answers.',
      themeVariant: 'blush',
      thumbnailUrl: '/images/reels/Dg17Wr4M6c6.jpg',
      thumbnailPosition: 'object-[50%_38%]',
      thumbnailStyle: 'cover',
      reelShortcode: 'Dg17Wr4M6c6',
      focusAreaId: 'intimate-sexual-health',
      instagramUrl: 'https://www.instagram.com/reel/Dg17Wr4M6c6/',
      hasIndividualPermalink: true,
    },
    {
      id: 'vaginal-dryness',
      title: 'Why Are You Dry? — Intimate & Hormonal Clarity',
      seriesLabel: 'Intimate Health Education',
      category: 'Intimate Health',
      episodeTag: 'Educational Reel',
      format: 'Educational Reel',
      editorialNote:
        'Vaginal dryness is not only menopause-related—hormonal shifts, breastfeeding, stress, medications, and arousal all matter.',
      keyTakeaway:
        'Understanding the root cause gently is the first step toward lasting comfort and relief.',
      themeVariant: 'blush',
      thumbnailUrl: '/images/reels/DhFoQVtpyP5.jpg',
      thumbnailPosition: 'object-[50%_42%]',
      thumbnailStyle: 'cover',
      reelShortcode: 'DhFoQVtpyP5',
      focusAreaId: 'intimate-sexual-health',
      instagramUrl: 'https://www.instagram.com/reel/DhFoQVtpyP5/',
      hasIndividualPermalink: true,
    },
    {
      id: 'ward-stories',
      title: 'Ward Stories & Ectopic Awareness Highlights',
      seriesLabel: 'Inside Clinical Life',
      category: 'Clinical & Ward',
      episodeTag: 'Highlights & Series',
      format: 'Storytelling',
      editorialNote:
        'Humanized reflections from hospital wards alongside vital ectopic pregnancy awareness featured in @the_gynae_giggles Highlights.',
      keyTakeaway:
        'Where clinical care meets human connection, early pregnancy safety, and real OB-GYN life.',
      themeVariant: 'stone',
      thumbnailUrl: '/images/reels/Dgzc92rggcj.jpg',
      thumbnailPosition: 'object-[50%_88%]',
      thumbnailStyle: 'cover',
      reelShortcode: 'Dgzc92rggcj',
      focusAreaId: 'pregnancy-maternal',
      instagramUrl: 'https://www.instagram.com/reel/Dgzc92rggcj/',
      hasIndividualPermalink: true,
    },
    {
      id: 'collaborations',
      title: 'Collaborations & Women’s Health Awareness',
      seriesLabel: 'Community & Partnerships',
      category: 'Collaborations',
      episodeTag: 'Featured',
      format: 'Brand & Community',
      editorialNote:
        'Purpose-led educational collaborations and conversations advancing women’s health literacy across India, managed with @blutribe.blubox.',
      keyTakeaway:
        'Expanding credible, doctor-led women’s health awareness to wider communities.',
      themeVariant: 'burgundy',
      thumbnailUrl: '/images/dr-amrita-chatterjee.png',
      thumbnailPosition: 'object-bottom',
      thumbnailStyle: 'editorial-cutout',
      focusAreaId: 'womens-health-awareness',
      /* PLACEHOLDER: Individual Collaboration Reel Permalink URL */
      instagramUrl: 'https://www.instagram.com/the_gynae_giggles/',
      hasIndividualPermalink: false,
    },
  ] as ContentSeriesItem[],

  // Unprovided details intentionally kept null / empty so nothing fabricated renders live
  placeholders: {
    clinicAddress: null /* PLACEHOLDER: Clinic Address */,
    hospitalAffiliations: [] /* PLACEHOLDER: Hospital Affiliations */,
    consultationFee: null /* PLACEHOLDER: Consultation Fee */,
    contactEmail: null /* PLACEHOLDER: Direct Email Address */,
    contactPhone: null /* PLACEHOLDER: Clinic Contact Phone */,
    testimonials: [] /* PLACEHOLDER: Verified Patient Testimonials */,
  } as UnprovidedPlaceholders,
} as const;
