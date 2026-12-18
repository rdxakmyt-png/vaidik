export const ASSETS = {
  heroKrishna: '/src/assets/images/hero_krishna_arjuna_1797611353222.jpg',
  aboutDialogue: '/src/assets/images/about_krishna_dialogue_1797611352484.jpg',
  quoteBackdrop: '/src/assets/images/quote_krishna_backdrop_1797611353985.jpg',
  shlokaBackdrop: '/src/assets/images/shloka_sacred_backdrop_1797611350983.jpg',
  ctaTempleDawn: '/src/assets/images/cta_temple_dawn_1797611353453.jpg',
} as const;

export type YogaDivision = 'Karma Yoga' | 'Bhakti Yoga' | 'Jnana Yoga';

export interface ChapterInfo {
  number: number;
  sanskritName: string;
  transliteration: string;
  englishName: string;
  verses: number;
  division: YogaDivision;
  shortDescription: string;
  summary: string;
  keyShloka: {
    reference: string;
    sanskrit: string;
    hindi: string;
    english: string;
  };
}

export interface ShlokaEntry {
  reference: string;
  chapterTitle: string;
  sanskrit: string;
  hindi: string;
  english: string;
  explanation: string;
}

export interface TeachingItem {
  id: string;
  sanskrit: string;
  title: string;
  reference: string;
  description: string;
  icon: 'karma' | 'dharma' | 'bhakti' | 'jnana' | 'yoga' | 'atma';
}

export const CHAPTERS: ChapterInfo[] = [
  {
    number: 1,
    sanskritName: 'अर्जुनविषादयोग',
    transliteration: 'Arjuna Vishada Yoga',
    englishName: 'The Yoga of Arjuna’s Despair',
    verses: 47,
    division: 'Karma Yoga',
    shortDescription:
      'On the field of Kurukshetra, Arjuna faces a profound moral dilemma and turns to Krishna for clarity.',
    summary:
      'As the two armies stand arrayed for battle at Kurukshetra, Arjuna sees revered elders, teachers, and kinsmen on the opposing side. Overwhelmed by grief and compassion, he lowers his bow Gandiva and confesses his inner turmoil, setting the stage for Lord Krishna’s eternal counsel.',
    keyShloka: {
      reference: '1.1',
      sanskrit:
        'धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥',
      hindi:
        'हे संजय! धर्मभूमि कुरुक्षेत्र में एकत्रित, युद्ध की इच्छा वाले मेरे और पाण्डु के पुत्रों ने क्या किया?',
      english:
        'O Sanjaya, gathered on the sacred field of Kurukshetra eager for battle, what did my sons and the sons of Pandu do?',
    },
  },
  {
    number: 2,
    sanskritName: 'सांख्ययोग',
    transliteration: 'Sankhya Yoga',
    englishName: 'The Yoga of Transcendental Knowledge',
    verses: 72,
    division: 'Karma Yoga',
    shortDescription:
      'Krishna reveals the immortality of the soul, the nature of duty, and the steadiness of wisdom.',
    summary:
      'This foundational chapter introduces the core teachings of the entire Gita: the eternal, indestructible nature of the Atman, the call to perform righteous duty without attachment to results, and the serene composure of a person of steady wisdom (Sthitaprajna).',
    keyShloka: {
      reference: '2.47',
      sanskrit:
        'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
      hindi:
        'तेरा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। इसलिए तू कर्मों के फल का हेतु मत बन और न ही तेरी आसक्ति अकर्म में हो।',
      english:
        'You have a right to perform your prescribed duty alone, never to the fruits thereof. Neither let yourself be motivated by the results of action, nor become attached to inaction.',
    },
  },
  {
    number: 3,
    sanskritName: 'कर्मयोग',
    transliteration: 'Karma Yoga',
    englishName: 'The Yoga of Selfless Action',
    verses: 43,
    division: 'Karma Yoga',
    shortDescription:
      'The path of performing righteous action without selfish attachment for the welfare of the world.',
    summary:
      'Lord Krishna explains why no one can remain completely inactive and teaches how work performed as an offering—free from ego and selfish craving—purifies the heart, preserves cosmic harmony, and sets a noble example for society.',
    keyShloka: {
      reference: '3.19',
      sanskrit:
        'तस्मादसक्तः सततं कार्यं कर्म समाचर ।\nअसक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥',
      hindi:
        'इसलिए तू निरन्तर आसक्तिरहित होकर कर्तव्य कर्म का भलीभाँति आचरण कर, क्योंकि आसक्तिरहित होकर कर्म करता हुआ मनुष्य परमात्मा को प्राप्त होता है।',
      english:
        'Therefore, perform your obligatory duty constantly without attachment; by doing work without attachment, a person attains the Supreme.',
    },
  },
  {
    number: 4,
    sanskritName: 'ज्ञानकर्मसंन्यासयोग',
    transliteration: 'Jnana Karma Sanyasa Yoga',
    englishName: 'The Yoga of Knowledge and Renunciation of Action',
    verses: 42,
    division: 'Karma Yoga',
    shortDescription:
      'The ancient lineage of yoga, the mystery of divine incarnation, and the purifying fire of wisdom.',
    summary:
      'Krishna unveils the timeless continuity of this wisdom and explains why the Divine manifests in every age to restore Dharma. He clarifies that true renunciation is not abandoning work, but performing action grounded in spiritual knowledge.',
    keyShloka: {
      reference: '4.7',
      sanskrit:
        'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥',
      hindi:
        'हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं स्वयं को प्रकट करता हूँ।',
      english:
        'Whenever there is a decline in righteousness and a rise in unrighteousness, O Arjuna, at that time I manifest Myself.',
    },
  },
  {
    number: 5,
    sanskritName: 'कर्मसंन्यासयोग',
    transliteration: 'Karma Sanyasa Yoga',
    englishName: 'The Yoga of Renunciation',
    verses: 29,
    division: 'Karma Yoga',
    shortDescription:
      'Both renunciation and selfless action lead to liberation, yet Karma Yoga offers serene clarity.',
    summary:
      'Addressing Arjuna’s question about whether to renounce action or act selflessly, Krishna shows that both paths share the same destination. The wise remain untouched by outcomes, just as a lotus leaf rests gently above water without getting wet.',
    keyShloka: {
      reference: '5.10',
      sanskrit:
        'ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः ।\nलिप्यते न स पापेन पद्मपत्रमिवाम्भसा ॥',
      hindi:
        'जो पुरुष सब कर्मों को परमात्मा में अर्पण करके और आसक्ति त्यागकर कर्म करता है, वह जल से कमल के पत्ते की भाँति पाप से लिप्त नहीं होता।',
      english:
        'One who performs actions without attachment, surrendering them to the Supreme, is unaffected by sin, just as a lotus leaf remains untouched by water.',
    },
  },
  {
    number: 6,
    sanskritName: 'ध्यानयोग',
    transliteration: 'Dhyana Yoga',
    englishName: 'The Yoga of Meditation',
    verses: 47,
    division: 'Karma Yoga',
    shortDescription:
      'Disciplining the restless mind through steady practice, detachment, and inner stillness.',
    summary:
      'Krishna outlines the practical art of meditation, balance in daily living, and self-mastery. He reassures the sincere seeker that no effort along the spiritual path is ever wasted, and that the disciplined mind becomes one’s greatest friend.',
    keyShloka: {
      reference: '6.5',
      sanskrit:
        'उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥',
      hindi:
        'मनुष्य को अपने द्वारा अपना उद्धार करना चाहिए और अपना पतन नहीं होने देना चाहिए, क्योंकि यह मन ही अपना मित्र है और यही अपना शत्रु है।',
      english:
        'Elevate yourself by your own mind; do not degrade yourself. The mind alone is the friend of the self, and the mind alone is the enemy of the self.',
    },
  },
  {
    number: 7,
    sanskritName: 'ज्ञानविज्ञानयोग',
    transliteration: 'Jnana Vijnana Yoga',
    englishName: 'The Yoga of Knowledge and Wisdom',
    verses: 30,
    division: 'Bhakti Yoga',
    shortDescription:
      'Understanding the material and spiritual energies woven seamlessly into the Divine.',
    summary:
      'Opening the middle section centered on devotion, Krishna describes His lower material nature and higher spiritual nature. Everything in creation is strung upon the Divine like precious pearls resting upon a single invisible thread.',
    keyShloka: {
      reference: '7.7',
      sanskrit:
        'मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय ।\nमयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ॥',
      hindi:
        'हे धनंजय! मुझसे श्रेष्ठ दूसरा कोई भी नहीं है। यह सम्पूर्ण जगत सूत्र में मणियों के समूह की भाँति मुझमें गुँथा हुआ है।',
      english:
        'There is no truth superior to Me, O Arjuna. All that exists rests upon Me, like pearls strung upon a thread.',
    },
  },
  {
    number: 8,
    sanskritName: 'अक्षरब्रह्मयोग',
    transliteration: 'Akshara Brahma Yoga',
    englishName: 'The Yoga of the Imperishable Absolute',
    verses: 28,
    division: 'Bhakti Yoga',
    shortDescription:
      'Contemplation of the Eternal Absolute and the power of constant remembrance throughout life.',
    summary:
      'Krishna answers Arjuna’s inquiries regarding Brahman, karma, and the final moment of departure. He explains that steady remembrance of the Divine in every season of life shapes consciousness and leads toward the imperishable supreme abode.',
    keyShloka: {
      reference: '8.7',
      sanskrit:
        'तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च ।\nमय्यर्पितमनोबुद्धिर्मामेवैष्यस्यसंशयः ॥',
      hindi:
        'इसलिए तू सब समय में निरन्तर मेरा स्मरण कर और अपना कर्तव्य कर। मुझमें अर्पण किए हुए मन और बुद्धि से युक्त होकर तू निःसन्देह मुझे ही प्राप्त होगा।',
      english:
        'Therefore, remember Me at all times and carry out your duty. With mind and intellect surrendered to Me, you shall surely come to Me.',
    },
  },
  {
    number: 9,
    sanskritName: 'राजविद्याराजगुह्ययोग',
    transliteration: 'Raja Vidya Raja Guhya Yoga',
    englishName: 'The Yoga of Sovereign Knowledge and Sovereign Secret',
    verses: 34,
    division: 'Bhakti Yoga',
    shortDescription:
      'The supreme secret of unalloyed devotion, where even a humble offering is received with grace.',
    summary:
      'Called the king of all knowledge, this chapter illuminates the boundless compassion of Lord Krishna. Whether a person offers a leaf, a flower, a fruit, or water with sincere love, the Lord accepts the devotion and guards the devotee’s welfare.',
    keyShloka: {
      reference: '9.22',
      sanskrit:
        'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥',
      hindi:
        'जो अनन्य भाव से मेरा चिन्तन करते हुए मेरी उपासना करते हैं, उन नित्य मुझसे जुड़े भक्तों का योगक्षेम मैं स्वयं वहन करता हूँ।',
      english:
        'To those who are steadfastly devoted and meditate on Me with single-minded love, I preserve what they have and provide what they lack.',
    },
  },
  {
    number: 10,
    sanskritName: 'विभूतियोग',
    transliteration: 'Vibhuti Yoga',
    englishName: 'The Yoga of Divine Glories',
    verses: 42,
    division: 'Bhakti Yoga',
    shortDescription:
      'Recognizing the sacred radiance present in all beauty, wisdom, strength, and stillness.',
    summary:
      'To awaken awe and intimate devotion, Krishna enumerates His divine manifestations throughout nature, wisdom, and human excellence. Whatever displays majesty, serenity, or luminous grace reflects a spark of the Infinite.',
    keyShloka: {
      reference: '10.20',
      sanskrit:
        'अहमात्मा गुडाकेश सर्वभूताशयस्थितः ।\nअहमादिश्च मध्यं च भूतानामन्त एव च ॥',
      hindi:
        'हे अर्जुन! मैं समस्त प्राणियों के हृदय में स्थित आत्मा हूँ तथा मैं ही समस्त प्राणियों का आदि, मध्य और अन्त हूँ।',
      english:
        'I am the Self, O Arjuna, seated in the hearts of all beings. I am the beginning, the middle, and the end of all existence.',
    },
  },
  {
    number: 11,
    sanskritName: 'विश्वरूपदर्शनयोग',
    transliteration: 'Vishvarupa Darshana Yoga',
    englishName: 'The Yoga of the Universal Form',
    verses: 55,
    division: 'Bhakti Yoga',
    shortDescription:
      'Arjuna receives divine vision to behold the limitless cosmic form encompassing all creation.',
    summary:
      'At Arjuna’s earnest request, Lord Krishna bestows divine sight and reveals the awe-inspiring Vishvarupa—where galaxies, eras, and all beings unfold within the Infinite. Humbled by wonder, Arjuna returns to serene devotion in Krishna’s gentle form.',
    keyShloka: {
      reference: '11.32',
      sanskrit:
        'कालोऽस्मि लोकक्षयकृत्प्रवृद्धो\nलोकान्समाहर्तुमिह प्रवृत्तः ।\nऋतेऽपि त्वां न भविष्यन्ति सर्वे\nयेऽवस्थिताः प्रत्यनीकेषु योधाः ॥',
      hindi:
        'मैं लोकों का नाश करने वाला बढ़ा हुआ महाकाल हूँ और इस समय इन लोकों को समेटने में प्रवृत्त हुआ हूँ। तुम्हारे बिना भी प्रतिपक्षी सेनाओं के ये योद्धा जीवित नहीं रहेंगे।',
      english:
        'I am mighty Time, the destroyer of worlds, come forth here to gather up the realms. Even without your action, the warriors arrayed in the opposing ranks shall not remain.',
    },
  },
  {
    number: 12,
    sanskritName: 'भक्तियोग',
    transliteration: 'Bhakti Yoga',
    englishName: 'The Yoga of Devotion',
    verses: 20,
    division: 'Bhakti Yoga',
    shortDescription:
      'The gentle qualities of a true devotee: compassion, forgiveness, serenity, and freedom from malice.',
    summary:
      'Concise and deeply moving, this chapter praises loving devotion to the Divine and describes the virtues cherished most by Lord Krishna—kindness toward all creatures, patience in hardship, humility, and an unshakeable inner peace.',
    keyShloka: {
      reference: '12.15',
      sanskrit:
        'यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः ।\nहर्षामर्षभयोद्वेगैर्मुक्तो यः स च मे प्रियः ॥',
      hindi:
        'जिससे कोई भी प्राणी उद्विग्न नहीं होता और जो स्वयं किसी से उद्विग्न नहीं होता, तथा जो हर्ष, अमर्ष, भय और उद्वेग से मुक्त है—वह भक्त मुझे प्रिय है।',
      english:
        'One by whom the world is not agitated and who is not agitated by the world, who is free from elation, envy, fear, and anxiety—that devotee is dear to Me.',
    },
  },
  {
    number: 13,
    sanskritName: 'क्षेत्रक्षेत्रज्ञविभागयोग',
    transliteration: 'Kshetra Kshetrajna Vibhaga Yoga',
    englishName: 'The Yoga of the Field and the Knower of the Field',
    verses: 34,
    division: 'Jnana Yoga',
    shortDescription:
      'Distinguishing the changing body from the witnessing consciousness that illuminates it.',
    summary:
      'Entering the final philosophical triad, Krishna explains the sacred distinction between the field (Kshetra—body and nature) and the knower of the field (Kshetrajna—the conscious Self). True knowledge is discerning both clearly and abiding in harmony.',
    keyShloka: {
      reference: '13.2',
      sanskrit:
        'क्षेत्रज्ञं चापि मां विद्धि सर्वक्षेत्रेषु भारत ।\nक्षेत्रक्षेत्रज्ञयोर्ज्ञानं यत्तज्ज्ञानं मतं मम ॥',
      hindi:
        'हे भारत! समस्त क्षेत्रों में क्षेत्रज्ञ भी तू मुझे ही जान। क्षेत्र और क्षेत्रज्ञ को जो तत्व से जानना है, वही मेरा मत है कि सच्चा ज्ञान है।',
      english:
        'Know Me also as the Knower within all fields, O Arjuna. The understanding of both the field and its knower is, in My view, true knowledge.',
    },
  },
  {
    number: 14,
    sanskritName: 'गुणत्रयविभागयोग',
    transliteration: 'Gunatraya Vibhaga Yoga',
    englishName: 'The Yoga of the Three Gunas',
    verses: 27,
    division: 'Jnana Yoga',
    shortDescription:
      'How Sattva, Rajas, and Tamas weave human experience—and how steadiness rises beyond them.',
    summary:
      'Krishna elucidates the three subtle qualities of nature: Sattva (clarity and harmony), Rajas (passion and restlessness), and Tamas (inertia and confusion). Understanding their play equips the seeker to cultivate balance and transcend worldly conditioning.',
    keyShloka: {
      reference: '14.26',
      sanskrit:
        'मां च योऽव्यभिचारेण भक्तियोगेन सेवते ।\nस गुणान्समतीत्यैतान्ब्रह्मभूयाय कल्पते ॥',
      hindi:
        'जो व्यक्ति अनन्य भक्तियोग द्वारा मेरी सेवा करता है, वह इन तीनों गुणों को लाँघकर ब्रह्मभाव को प्राप्त होने के योग्य हो जाता है।',
      english:
        'One who serves Me with unswerving devotion transcends these three qualities of nature and becomes worthy of union with the Absolute.',
    },
  },
  {
    number: 15,
    sanskritName: 'पुरुषोत्तमयोग',
    transliteration: 'Purushottama Yoga',
    englishName: 'The Yoga of the Supreme Person',
    verses: 20,
    division: 'Jnana Yoga',
    shortDescription:
      'The allegory of the eternal banyan tree and the radiance of the Supreme Being dwelling within.',
    summary:
      'Through the vivid metaphor of an inverted cosmic banyan tree, Krishna describes the mutable and immutable realms, pointing beyond both to Purushottama—the Supreme Person seated inside every heart as the wellspring of memory, knowledge, and clarity.',
    keyShloka: {
      reference: '15.15',
      sanskrit:
        'सर्वस्य चाहं हृदि सन्निविष्टो\nमत्तः स्मृतिर्ज्ञानमपोहनं च ।\nवेदैश्च सर्वैरहमेव वेद्यो\nवेदान्तकृद्वेदविदेव चाहम् ॥',
      hindi:
        'मैं ही सब प्राणियों के हृदय में स्थित हूँ; मुझसे ही स्मृति, ज्ञान और संशय का नाश होता है। समस्त वेदों द्वारा मैं ही जानने योग्य हूँ, तथा वेदान्त का कर्ता और वेदों का ज्ञाता भी मैं ही हूँ।',
      english:
        'I am seated in the hearts of all beings; from Me arise memory, knowledge, and their removal. I am to be known through all the Vedas, and I am the author of Vedanta and the knower of the Vedas.',
    },
  },
  {
    number: 16,
    sanskritName: 'दैवासुरसम्पद्विभागयोग',
    transliteration: 'Daivasura Sampad Vibhaga Yoga',
    englishName: 'The Yoga of Divine and Demonic Qualities',
    verses: 24,
    division: 'Jnana Yoga',
    shortDescription:
      'Contrasting noble virtues of fearlessness and grace with the inner forces of pride and anger.',
    summary:
      'This ethical mirror lists twenty-six divine endowments—including fearlessness, truthfulness, compassion, and forgiveness—alongside destructive tendencies rooted in desire, anger, and greed, encouraging self-reflection guided by sacred wisdom.',
    keyShloka: {
      reference: '16.3',
      sanskrit:
        'तेजः क्षमा धृतिः शौचमद्रोहो नातिमानिता ।\nभवन्ति सम्पदं दैवीमभिजातस्य भारत ॥',
      hindi:
        'हे भारत! तेज, क्षमा, धैर्य, पवित्रता, किसी से द्वेष न करना और अभिमान का अभाव—ये सब दैवी सम्पदा से युक्त होकर जन्मे मनुष्य के लक्षण हैं।',
      english:
        'Vigor, forgiveness, fortitude, purity, absence of malice, and freedom from excessive pride—these belong to one born with the divine heritage, O Arjuna.',
    },
  },
  {
    number: 17,
    sanskritName: 'श्रद्धात्रयविभागयोग',
    transliteration: 'Shraddhatraya Vibhaga Yoga',
    englishName: 'The Yoga of the Threefold Faith',
    verses: 28,
    division: 'Jnana Yoga',
    shortDescription:
      'How faith, nourishment, austerity, and giving are shaped by the orientation of our heart.',
    summary:
      'Krishna reveals that every person is defined by the nature of their faith (Shraddha). He classifies diet, sacrifice, discipline, and charity under the three Gunas, teaching that wholesome simplicity and selfless giving nurture spiritual illumination.',
    keyShloka: {
      reference: '17.3',
      sanskrit:
        'सत्त्वानुरूपा सर्वस्य श्रद्धा भवति भारत ।\nश्रद्धामयोऽयं पुरुषो यो यच्छ्रद्धः स एव सः ॥',
      hindi:
        'हे भारत! सभी मनुष्यों की श्रद्धा उनके अन्तःकरण के अनुरूप होती है। यह मनुष्य श्रद्धामय है; जिसकी जैसी श्रद्धा होती है, वह वैसा ही होता है।',
      english:
        'The faith of every individual conforms to their inner nature, O Arjuna. A person is made of faith; as is one’s faith, so indeed is one.',
    },
  },
  {
    number: 18,
    sanskritName: 'मोक्षसंन्यासयोग',
    transliteration: 'Moksha Sanyasa Yoga',
    englishName: 'The Yoga of Liberation through Renunciation',
    verses: 78,
    division: 'Jnana Yoga',
    shortDescription:
      'The majestic conclusion uniting knowledge, duty, and surrender into enduring peace.',
    summary:
      'The longest and crowning chapter synthesizes every teaching of the Gita—clarifying true renunciation, selfless duty, inner harmony, and loving surrender to the Divine. Hearing these words, Arjuna’s delusion dissolves and his resolve is restored.',
    keyShloka: {
      reference: '18.66',
      sanskrit:
        'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥',
      hindi:
        'सम्पूर्ण धर्मों का आश्रय छोड़कर केवल मेरी ही शरण में आ जा। मैं तुझे समस्त पापों से मुक्त कर दूँगा, तू शोक मत कर।',
      english:
        'Abandoning all varieties of attachment to limited duties, surrender unto Me alone. I shall liberate you from all sorrow and sin; do not grieve.',
    },
  },
];

export const TEACHINGS: TeachingItem[] = [
  {
    id: 'karma',
    sanskrit: 'कर्म',
    title: 'Karma',
    reference: 'Chapter 3',
    description:
      'Act with sincerity and excellence while releasing anxious attachment to outcomes, allowing work itself to become a path of clarity.',
    icon: 'karma',
  },
  {
    id: 'dharma',
    sanskrit: 'धर्म',
    title: 'Dharma',
    reference: 'Chapter 4',
    description:
      'Live in alignment with truth, compassion, and righteous responsibility—upholding harmony within oneself and across society.',
    icon: 'dharma',
  },
  {
    id: 'bhakti',
    sanskrit: 'भक्ति',
    title: 'Devotion',
    reference: 'Chapter 12',
    description:
      'Cultivate heartfelt love, humility, and gratitude toward the Divine, recognizing sacred grace within every living being.',
    icon: 'bhakti',
  },
  {
    id: 'jnana',
    sanskrit: 'ज्ञान',
    title: 'Knowledge',
    reference: 'Chapter 7',
    description:
      'Look beyond fleeting appearances to discern what is enduring, illuminating confusion with calm spiritual discernment.',
    icon: 'jnana',
  },
  {
    id: 'yoga',
    sanskrit: 'योग',
    title: 'Yoga',
    reference: 'Chapter 6',
    description:
      'Attain steadiness of mind and equanimity in praise or blame, joy or sorrow—uniting intention, breath, and peaceful action.',
    icon: 'yoga',
  },
  {
    id: 'atma',
    sanskrit: 'आत्मा',
    title: 'Soul',
    reference: 'Chapter 2',
    description:
      'Understand the eternal, unharmed essence residing within all beings, offering fearless serenity amid the changing seasons of life.',
    icon: 'atma',
  },
];

export const DAILY_SHLOKAS: ShlokaEntry[] = [
  {
    reference: 'Bhagavad Gita 2.22',
    chapterTitle: 'सांख्ययोग · Sankhya Yoga',
    sanskrit:
      'वासांसि जीर्णानि यथा विहाय\nनवानि गृह्णाति नरोऽपराणि ।\nतथा शरीराणि विहाय जीर्णा-\nन्यन्यानि संयाति नवानि देही ॥',
    hindi:
      'जैसे मनुष्य पुराने वस्त्रों को त्यागकर दूसरे नये वस्त्र धारण करता है, वैसे ही जीवात्मा पुराने शरीरों को त्यागकर दूसरे नये शरीरों को प्राप्त होता है।',
    english:
      'Just as a person casts off worn-out garments and puts on new ones, so does the embodied soul shed worn-out bodies and enter into new ones.',
    explanation:
      'This gentle analogy reminds us that our truest identity is not fragile or temporary. While circumstances and bodies naturally change with time, the inner conscious Self remains enduring, luminous, and untouched.',
  },
  {
    reference: 'Bhagavad Gita 2.47',
    chapterTitle: 'सांख्ययोग · Sankhya Yoga',
    sanskrit:
      'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
    hindi:
      'तेरा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। इसलिए तू कर्मों के फल का हेतु मत बन और न ही तेरी आसक्ति अकर्म में हो।',
    english:
      'You have a right to perform your prescribed duty alone, never to the fruits thereof. Neither consider yourself the sole cause of results, nor grow attached to inaction.',
    explanation:
      'Peace enters daily life when we pour our whole heart into honest effort and let go of obsessive worry about outcomes beyond our control.',
  },
  {
    reference: 'Bhagavad Gita 6.5',
    chapterTitle: 'ध्यानयोग · Dhyana Yoga',
    sanskrit:
      'उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥',
    hindi:
      'मनुष्य को अपने द्वारा अपना उद्धार करना चाहिए और अपना पतन नहीं होने देना चाहिए, क्योंकि यह मन ही अपना मित्र है और यही अपना शत्रु है।',
    english:
      'Elevate yourself through the strength of your own mind; never degrade yourself. The mind alone is the friend of the self, and the mind alone is its enemy.',
    explanation:
      'Transformation begins inward. When we guide our thoughts with patience and discipline, our own mind becomes our steadying companion and greatest ally.',
  },
  {
    reference: 'Bhagavad Gita 9.22',
    chapterTitle: 'राजविद्याराजगुह्ययोग · Raja Vidya Yoga',
    sanskrit:
      'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥',
    hindi:
      'जो अनन्य भाव से मेरा चिन्तन करते हुए मेरी उपासना करते हैं, उन नित्य मुझसे जुड़े भक्तों का योगक्षेम मैं स्वयं वहन करता हूँ।',
    english:
      'To those who are steadfastly devoted and meditate on Me with undivided love, I personally preserve what they have and carry what they need.',
    explanation:
      'Sincere faith quiets anxious striving. When our hearts rest in trust and reverence, grace gently sustains us through every challenge.',
  },
  {
    reference: 'Bhagavad Gita 18.66',
    chapterTitle: 'मोक्षसंन्यासयोग · Moksha Sanyasa Yoga',
    sanskrit:
      'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥',
    hindi:
      'सम्पूर्ण धर्मों का आश्रय छोड़कर केवल मेरी ही शरण में आ जा। मैं तुझे समस्त पापों से मुक्त कर दूँगा, तू शोक मत कर।',
    english:
      'Set aside every anxious reliance on lesser obligations and take refuge in Me alone. I shall free you from all sorrow and burden; do not grieve.',
    explanation:
      'Spoken as the culmination of the Gita’s dialogue, this verse invites the weary mind to surrender excessive fear and find repose in divine compassion.',
  },
];

export const ABOUT_POINTS = [
  {
    number: '01',
    question: 'What is Shrimad Bhagavad Gita?',
    answer:
      'A revered 700-verse Sanskrit scripture nestled within the Bhishma Parva of the Mahabharata, structured across 18 luminous chapters of spiritual dialogue.',
  },
  {
    number: '02',
    question: 'Who gave its teachings?',
    answer:
      'Lord Krishna imparted this eternal wisdom directly to the warrior prince Arjuna, guiding him as both charioteer and supreme teacher.',
  },
  {
    number: '03',
    question: 'Why was it spoken?',
    answer:
      'At the threshold of the Kurukshetra war, Arjuna grew overwhelmed by grief and ethical doubt. Krishna spoke to awaken clarity, duty, and inner freedom.',
  },
  {
    number: '04',
    question: 'Why is it important in our lives?',
    answer:
      'Every human being faces moments of confusion, attachment, and fear. The Gita offers practical serenity, selfless purpose, and enduring peace for every era.',
  },
];
