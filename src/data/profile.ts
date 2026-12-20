export type Lang = "hi" | "en";

export interface GalleryItem {
  id: string;
  src: string;
  category: "academic" | "milestones" | "campus";
  alt: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  year: string;
  objectPosition?: string;
}

export type InfluenceCategory = "classical" | "modernist" | "contemporary";

export interface InfluenceItem {
  id: string;
  category: InfluenceCategory;
  tag: Record<Lang, string>;
  author: Record<Lang, string>;
  era: Record<Lang, string>;
  quote: Record<Lang, string>;
  frontSubtitle: Record<Lang, string>;
  reflection: Record<Lang, string>;
}

export const PROFILE = {
  email: "iampushpanjali1404@gmail.com",
  linkedin: "https://www.linkedin.com/in/pushpanjali-singh-06a415182",
  heroImage: "/images/hero-jnu.webp",
  studyImage: "/images/study-portrait.webp",
  seminarImage: "/images/seminar-portrait.webp",
  name: {
    hi: "पुष्पांजलि कुमारी",
    en: "Pushpanjali Kumari",
  },
  formalName: {
    hi: "सुश्री पुष्पांजलि कुमारी",
    en: "Ms. Pushpanjali Kumari",
  },
  monogram: {
    hi: "पु.",
    en: "PK",
  },
  role: {
    hi: "सहायक प्राध्यापक · हिंदी विभाग",
    en: "Assistant Professor · Department of Hindi",
  },
  currentCollege: {
    hi: "शहीद स्मारक राजकीय स्नातकोत्तर महाविद्यालय, तिगांव, फरीदाबाद, हरियाणा",
    en: "Shaheed Smarak Government PG College, Tigaon, Faridabad, Haryana",
  },
  currentCollegeShort: {
    hi: "राजकीय स्नातकोत्तर महाविद्यालय, तिगांव",
    en: "Govt. PG College, Tigaon",
  },
  heroGreeting: {
    hi: "नमस्ते, मैं हूँ",
    en: "Namaste, I am",
  },
  heroTagline: {
    hi: "शब्द, संवेदना और साहित्य की साधना।",
    en: "Grace in Words, Depth in Literature.",
  },
  heroDescription: {
    hi: "मैं वर्तमान में शहीद स्मारक राजकीय स्नातकोत्तर महाविद्यालय, तिगांव (फरीदाबाद) के हिंदी विभाग में सहायक प्राध्यापक हूँ और दिल्ली विश्वविद्यालय में पीएच.डी. शोधार्थी हूँ। समकालीन हिंदी कविता, विनोद कुमार शुक्ल के काव्य-संसार तथा स्त्री-विमर्श के क्षेत्र में अध्ययन, अध्यापन और संवाद मेरी साहित्य-यात्रा के केंद्र में हैं।",
    en: "I am an Assistant Professor in the Department of Hindi at Shaheed Smarak Government PG College, Tigaon (Faridabad), and a Ph.D. scholar at the University of Delhi. My academic journey centers on Contemporary Hindi Poetry, the poetic world of Vinod Kumar Shukla, and Women's Discourse.",
  },
  quote: {
    hi: {
      lines: [
        "मेरी आवाज़ ही पर्दा है मेरे चेहरे का,",
        "मैं हूँ ख़ामोश जहाँ, मुझको वहाँ से सुनिए।",
      ],
      author: "— निदा फ़ाज़ली",
      translationHint: "My voice alone is the veil upon my face; where I fall silent, listen to me from there.",
    },
    en: {
      lines: [
        "My voice alone is the veil upon my face;",
        "Where I fall silent, listen to me from there.",
      ],
      author: "— Nida Fazli",
      translationHint: "मेरी आवाज़ ही पर्दा है मेरे चेहरे का, मैं हूँ ख़ामोश जहाँ, मुझको वहाँ से सुनिए।",
    },
  },
  about: {
    eyebrow: {
      hi: "मेरे बारे में · साहित्यिक दृष्टिकोण",
      en: "About Me · Literary Vision",
    },
    title: {
      hi: "काशी से जेएनयू और दिल्ली विश्वविद्यालय तक की मेरी साहित्य-यात्रा",
      en: "My Literary Journey from BHU to JNU & Delhi University",
    },
    paragraphs: {
      hi: [
        "मेरा नाम पुष्पांजलि कुमारी है। मैं वर्तमान में शहीद स्मारक राजकीय स्नातकोत्तर महाविद्यालय, तिगांव (फरीदाबाद, हरियाणा) के हिंदी विभाग में सहायक प्राध्यापक के रूप में कार्यरत हूँ। इससे पूर्व मैंने राजकीय महाविद्यालय, ईशरवाल (भिवानी, हरियाणा) में भी इसी पद पर अध्यापन किया।",
        "काशी हिंदू विश्वविद्यालय (BHU) से हिंदी ऑनर्स और जवाहरलाल नेहरू विश्वविद्यालय (JNU) से ‘आधुनिक हिंदी कविता और स्त्री-विमर्श’ में एम.ए. करने के बाद, वर्तमान में मैं दिल्ली विश्वविद्यालय (DU) से समकालीन हिंदी कविता और विनोद कुमार शुक्ल की कविताओं पर अपना पीएच.डी. शोध कार्य कर रही हूँ। मेरे लिए साहित्य केवल परीक्षा या पाठ्यक्रम का विषय नहीं, बल्कि संवेदना, चिंतन और समाज से जुड़ने का जीवंत माध्यम है।",
      ],
      en: [
        "I am Pushpanjali Kumari, currently teaching as an Assistant Professor in the Department of Hindi at Shaheed Smarak Government PG College, Tigaon (Faridabad, Haryana). Earlier, I served in the same capacity at Government College, Isharwal (Bhiwani, Haryana).",
        "After completing my B.A. (Hons.) in Hindi from Banaras Hindu University (BHU) and my M.A. from Jawaharlal Nehru University (JNU) specializing in Modern Hindi Poetry and Women's Discourse, I am now pursuing my Ph.D. at the University of Delhi on Contemporary Hindi Poetry and the poetry of Vinod Kumar Shukla. For me, literature is not merely a syllabus—it is a living way to understand human sensitivity, language, and society.",
      ],
    },
  },
  stats: [
    {
      value: { hi: "03", en: "03" },
      label: { hi: "अध्ययन संस्थान (BHU · JNU · DU)", en: "Alma Maters (BHU · JNU · DU)" },
    },
    {
      value: { hi: "JRF", en: "JRF" },
      label: { hi: "UGC-NET एवं जूनियर रिसर्च फ़ेलोशिप", en: "UGC-NET & Junior Research Fellowship" },
    },
    {
      value: { hi: "HPSC", en: "HPSC" },
      label: { hi: "चयनित सहायक प्राध्यापक (हरियाणा)", en: "Selected Assistant Professor (Haryana)" },
    },
    {
      value: { hi: "04", en: "04" },
      label: { hi: "मेरी भाषाएँ (हिंदी · अंग्रेज़ी · भोजपुरी · बांग्ला)", en: "Languages I Know (Hindi · English · Bhojpuri · Bangla)" },
    },
  ],
  focusAreas: [
    {
      icon: "feather",
      title: {
        hi: "समकालीन कविता एवं विनोद कुमार शुक्ल",
        en: "Contemporary Poetry & Vinod Kumar Shukla",
      },
      desc: {
        hi: "मेरे पीएच.डी. शोध के केंद्र में समकालीन हिंदी कविता और विनोद कुमार शुक्ल की कविताओं की सहज भाषा, मौन आत्मीयता और सूक्ष्म संवेदना है।",
        en: "My doctoral research focuses on Contemporary Hindi Poetry and the quiet wonder, everyday language, and human warmth of Vinod Kumar Shukla's verse.",
      },
    },
    {
      icon: "sparkles",
      title: {
        hi: "आधुनिक कविता एवं स्त्री-विमर्श",
        en: "Modern Poetry & Women's Discourse",
      },
      desc: {
        hi: "जेएनयू में एम.ए. की विशेषज्ञता के अंतर्गत मैंने आधुनिक हिंदी कविता में स्त्री-चेतना, आत्म-अभिव्यक्ति और प्रतिरोध के स्वर का अध्ययन किया।",
        en: "Building on my JNU M.A. specialization, I study women's agency, self-expression, and quiet resistance across modern Hindi poetry.",
      },
    },
    {
      icon: "book",
      title: {
        hi: "मेरा अध्यापन दृष्टिकोण",
        en: "My Teaching Approach",
      },
      desc: {
        hi: "मेरा प्रयास रहता है कि मेरी कक्षा रटने के बजाय संवाद, पठन-आनंद, आलोचनात्मक दृष्टि और विद्यार्थियों की मौलिक अभिव्यक्ति का मंच बने।",
        en: "I strive to make my classroom an open space where students move beyond rote learning toward close reading, original thinking, and confident expression.",
      },
    },
  ],
  influences: [
    {
      id: "vinod-kumar-shukla",
      category: "contemporary",
      tag: { hi: "पीएच.डी. शोध केंद्र", en: "Ph.D. Research Focus" },
      author: { hi: "विनोद कुमार शुक्ल", en: "Vinod Kumar Shukla" },
      era: { hi: "समकालीन हिंदी कविता", en: "Contemporary Hindi Poetry" },
      quote: {
        hi: "“अपने हिस्से में लोग आकाश देखते हैं और पूरा आकाश देख लेते हैं; सबके हिस्से का आकाश पूरा आकाश है।”",
        en: "“People look at their own share of the sky and behold the whole sky; every share of the sky is the entire sky.”",
      },
      frontSubtitle: { hi: "मेरा शोध-संसार · चिंतन पढ़ें", en: "My Doctoral Inquiry · Flip" },
      reflection: {
        hi: "विनोद कुमार शुक्ल की कविताएँ मुझे सिखाती हैं कि बिना किसी आडंबर के, रोज़मर्रा के छोटे-छोटे क्षणों में भी गहरा जीवन-दर्शन बसा होता है। यही सहजता मेरे पीएच.डी. शोध की प्रेरणा है।",
        en: "Vinod Kumar Shukla's poems show me how profound philosophy lives inside ordinary moments and unassuming words. Studying his poetic voice anchors my Ph.D. research at Delhi University.",
      },
    },
    {
      id: "nida-fazli",
      category: "contemporary",
      tag: { hi: "मेरी प्रिय पंक्तियाँ", en: "My Signature Couplet" },
      author: { hi: "निदा फ़ाज़ली", en: "Nida Fazli" },
      era: { hi: "आधुनिक ग़ज़ल एवं नज़्म", en: "Modern Poetry & Couplets" },
      quote: {
        hi: "“मेरी आवाज़ ही पर्दा है मेरे चेहरे का, मैं हूँ ख़ामोश जहाँ, मुझको वहाँ से सुनिए।”",
        en: "“My voice alone is the veil upon my face; where I fall silent, listen to me from there.”",
      },
      frontSubtitle: { hi: "मेरी जीवन-दृष्टि · चिंतन पढ़ें", en: "My Personal Motto · Flip" },
      reflection: {
        hi: "यह शेर मेरे स्वभाव और शिक्षण-दर्शन को बयाँ करता है—कि हर अभिव्यक्ति केवल बोले गए शब्दों में नहीं होती; कई बार संवेदनशीलता और सच मौन के बीच भी गूँजता है।",
        en: "This couplet captures how I see life and literature—meaning does not live only in loud statements; often the deepest truths resonate in quiet empathy and attentive listening.",
      },
    },
    {
      id: "kabir",
      category: "classical",
      tag: { hi: "भक्तिकाल · निर्गुण", en: "Bhakti Era" },
      author: { hi: "कबीरदास", en: "Kabir" },
      era: { hi: "संत काव्य परंपरा", en: "Sant Poetry Tradition" },
      quote: {
        hi: "“ऐसी वाणी बोलिए, मन का आपा खोय। औरन को शीतल करै, आपहुँ शीतल होय॥”",
        en: "“Speak such words as dissolve the ego of the mind—bringing coolness to others, and serenity to yourself.”",
      },
      frontSubtitle: { hi: "वाणी व सत्य · चिंतन पढ़ें", en: "Voice & Truth · Flip" },
      reflection: {
        hi: "कबीर मेरे लिए केवल मध्यकालीन संत नहीं, बल्कि भाषा के निर्भीक और संवेदनशील प्रयोगकर्ता हैं। उनकी साखियाँ कक्षा में विनम्र संवाद और सामाजिक विवेक सिखाती हैं।",
        en: "For me, Kabir is not just a medieval mystic but a fearless master of direct language whose couplets still teach humility, clarity, and social conscience in my classroom.",
      },
    },
    {
      id: "tulsidas",
      category: "classical",
      tag: { hi: "भक्तिकाल · मर्यादा", en: "Bhakti Era" },
      author: { hi: "गोस्वामी तुलसीदास", en: "Goswami Tulsidas" },
      era: { hi: "लोकमंगल काव्य", en: "Devotional & Ethical Verse" },
      quote: {
        hi: "“परहित सरिस धर्म नहिं भाई। पर पीड़ा सम नहिं अधमाई॥”",
        en: "“There is no righteousness equal to serving others, and no failing deeper than causing another pain.”",
      },
      frontSubtitle: { hi: "लोकमंगल दृष्टि · चिंतन पढ़ें", en: "Compassion & Ethics · Flip" },
      reflection: {
        hi: "तुलसीदास की लोकमंगल की भावना और शब्द-संयोजन मुझे साहित्य के नैतिक उत्तरदायित्व से जोड़ता है—जहाँ करुणा ही सबसे बड़ा धर्म है।",
        en: "Tulsidas's vision of universal goodwill and musical cadence reminds me of literature's ethical core—where empathy for others remains the highest measure.",
      },
    },
    {
      id: "premchand",
      category: "classical",
      tag: { hi: "कथा सम्राट", en: "Fiction Master" },
      author: { hi: "मुंशी प्रेमचंद", en: "Munshi Premchand" },
      era: { hi: "यथार्थवादी कथा साहित्य", en: "Realist Prose & Novels" },
      quote: {
        hi: "“साहित्य का आधार जीवन का यथार्थ है, और साहित्य का उद्देश्य जीवन की आलोचना और व्याख्या करना है।”",
        en: "“Literature is rooted in the reality of life, and its purpose is to examine and illuminate human existence.”",
      },
      frontSubtitle: { hi: "जीवन-यथार्थ · चिंतन पढ़ें", en: "Social Realism · Flip" },
      reflection: {
        hi: "प्रेमचंद को पढ़ाना विद्यार्थियों को समाज के साधारण मनुष्य की गरिमा, संघर्ष और संवेदना से प्रत्यक्ष परिचय कराने जैसा अनुभव है।",
        en: "Teaching Premchand introduces students directly to the dignity, everyday struggles, and moral conscience of ordinary Indian life.",
      },
    },
    {
      id: "nirala",
      category: "classical",
      tag: { hi: "महाप्राण · छायावाद", en: "Chhayavad Pioneer" },
      author: { hi: "सूर्यकांत त्रिपाठी ‘निराला’", en: "Suryakant Tripathi 'Nirala'" },
      era: { hi: "आधुनिक मुक्त छंद", en: "Modern Free Verse" },
      quote: {
        hi: "“वर दे, वीणावादिनि वर दे! प्रिय स्वतंत्र रव अमृत-मंत्र नव भारत में भर दे!”",
        en: "“Grant us light, O Goddess of Wisdom—fill new India with the fearless, immortal cadence of freedom!”",
      },
      frontSubtitle: { hi: "नव-चेतना · चिंतन पढ़ें", en: "Ojas & Renewal · Flip" },
      reflection: {
        hi: "निराला की कविता में विद्रोह का ओज और करुणा की कोमलता एक साथ मिलती है—वे हिंदी कविता की सबसे मुक्त और प्रखर आवाज़ों में हैं।",
        en: "In Nirala's poetry, defiant energy and tender compassion live side by side—marking one of the boldest, freest voices in Hindi verse.",
      },
    },
    {
      id: "mahadevi-varma",
      category: "classical",
      tag: { hi: "छायावाद · स्त्री-चेतना", en: "Chhayavad & Prose" },
      author: { hi: "महादेवी वर्मा", en: "Mahadevi Varma" },
      era: { hi: "आधुनिक कविता एवं गद्य", en: "Modern Poetry & Essays" },
      quote: {
        hi: "“मैं नीर भरी दुख की बदली! विस्तृत नभ का कोई कोना, मेरा न कभी अपना होना।”",
        en: "“I am a rain-laden cloud of sorrow—no single corner of this vast sky ever belongs to me alone.”",
      },
      frontSubtitle: { hi: "संवेदना व अस्मिता · चिंतन पढ़ें", en: "Sensitivity & Voice · Flip" },
      reflection: {
        hi: "आधुनिक कविता और स्त्री-विमर्श के अध्ययन के दौरान महादेवी वर्मा की काव्य-संवेदना व गद्य-चिंतन ने मुझे स्त्री-अस्मिता और बौद्धिक दृढ़ता को गहराई से समझने की दृष्टि दी।",
        en: "While studying Modern Hindi Poetry and Women's Discourse at JNU, Mahadevi Varma shaped how I read compassion, dignity, and women's intellectual voice.",
      },
    },
    {
      id: "renu",
      category: "modernist",
      tag: { hi: "आंचलिक कथा", en: "Regional Realism" },
      author: { hi: "फणीश्वर नाथ ‘रेणु’", en: "Phanishwar Nath 'Renu'" },
      era: { hi: "मैला आंचल परंपरा", en: "Aanchalik Literature" },
      quote: {
        hi: "“साहित्यकार को चाहिए कि वह अपने परिवेश को संपूर्णता और ईमानदारी से जिए।”",
        en: "“A writer must inhabit their own soil and surroundings with honesty and wholeness.”",
      },
      frontSubtitle: { hi: "माटी की गंध · चिंतन पढ़ें", en: "Rootedness · Flip" },
      reflection: {
        hi: "रेणु जी के लेखन में लोक-संस्कृति, बोली की मिठास और गाँव की जीवंत धड़कन सुनाई देती है—जो मुझे अपनी मातृबोली भोजपुरी और लोक-परंपरा से जोड़ती है।",
        en: "Renu's prose carries the music of folk speech and rural memory—connecting my scholarship with living regional rhythms and my own Bhojpuri roots.",
      },
    },
    {
      id: "nagarjun",
      category: "modernist",
      tag: { hi: "जनकवि · प्रगतिवाद", en: "People's Poet" },
      author: { hi: "बाबा नागार्जुन", en: "Nagarjun" },
      era: { hi: "जनवादी कविता", en: "Progressive Verse" },
      quote: {
        hi: "“कई दिनों तक चूल्हा रोया, चक्की रही उदास; कई दिनों तक कानी कुतिया सोई उसके पास।”",
        en: "“For many days the hearth wept and the millstone stayed still; for many days the one-eyed dog slept beside it.”",
      },
      frontSubtitle: { hi: "जन-संवेदना · चिंतन पढ़ें", en: "Empathy in Verse · Flip" },
      reflection: {
        hi: "नागार्जुन की कविताएँ बताती हैं कि बिना भारी शब्दों के भी, केवल चार पंक्तियों में पूरे समाज का सच और मानवीय पीड़ा कैसे उकेरी जा सकती है।",
        en: "Nagarjun proves how just four unadorned lines can hold an entire society's grief, resilience, and unvarnished truth.",
      },
    },
    {
      id: "agyeya",
      category: "modernist",
      tag: { hi: "प्रयोगवाद · नई कविता", en: "Nai Kavita Pioneer" },
      author: { hi: "सच्चिदानंद हीरानंद वात्स्यायन ‘अज्ञेय’", en: "S. H. V. 'Agyeya'" },
      era: { hi: "तार सप्तक परंपरा", en: "Taar Saptak Tradition" },
      quote: {
        hi: "“यह दीप अकेला स्नेह भरा, है गर्व भरा मदमाता, पर इसको भी पंक्ति को दे दो।”",
        en: "“This solitary lamp brims with oil and quiet pride—yet offer it too to the shared row of lights.”",
      },
      frontSubtitle: { hi: "व्यक्ति और समाज · चिंतन पढ़ें", en: "Self & Collective · Flip" },
      reflection: {
        hi: "अज्ञेय की कविता व्यक्ति की स्वतंत्र चेतना और सामूहिक जीवन के बीच सुंदर संतुलन खोजती है—आधुनिक हिंदी काव्य-चिंतन का यह एक महत्वपूर्ण पड़ाव है।",
        en: "Agyeya seeks a delicate balance between individual consciousness and collective belonging—a cornerstone in my understanding of modern Hindi poetics.",
      },
    },
    {
      id: "muktibodh",
      category: "modernist",
      tag: { hi: "अंतःसंघर्ष · नई कविता", en: "Modernist Critique" },
      author: { hi: "गजानन माधव ‘मुक्तिबोध’", en: "Gajanan Madhav 'Muktibodh'" },
      era: { hi: "दीर्घ कविता परंपरा", en: "Long Poetic Meditations" },
      quote: {
        hi: "“जो है, उससे कहीं बेहतर चाहिए! आत्म-संशोधन के बिना सत्य अधूरा है।”",
        en: "“What exists is not enough—we must strive for something far better.”",
      },
      frontSubtitle: { hi: "आत्म-पड़ताल · चिंतन पढ़ें", en: "Moral Inquiry · Flip" },
      reflection: {
        hi: "मुक्तिबोध मुझे सिखाते हैं कि एक सजग पाठक और अध्यापक का काम स्वयं से निरंतर प्रश्न पूछना और सहज उत्तरों से आगे जाकर सच खोजना है।",
        en: "Muktibodh reminds me that a thoughtful reader and teacher must keep questioning comfortable answers in pursuit of deeper truth.",
      },
    },
    {
      id: "shamsher",
      category: "modernist",
      tag: { hi: "कवियों के कवि", en: "Poet's Poet" },
      author: { hi: "शमशेर बहादुर सिंह", en: "Shamsher Bahadur Singh" },
      era: { hi: "बिंब एवं काव्य-शिल्प", en: "Imagery & Poetic Craft" },
      quote: {
        hi: "“बात बोलेगी, हम नहीं; भेद खोलेगी बात ही!”",
        en: "“The word itself will speak, not we; the word alone will reveal the hidden truth.”",
      },
      frontSubtitle: { hi: "शब्द-शिल्प · चिंतन पढ़ें", en: "Silence & Craft · Flip" },
      reflection: {
        hi: "शमशेर बहादुर सिंह की पंक्तियाँ काव्य-भाषा की मितव्ययिता और बिंब-सौंदर्य की अद्भुत मिसाल हैं—जहाँ कम शब्द ज़्यादा अर्थ कहते हैं।",
        en: "Shamsher's poetry is a masterclass in restraint and visual imagery—where fewer words carry deeper resonance.",
      },
    },
    {
      id: "kedarnath-singh",
      category: "contemporary",
      tag: { hi: "समकालीन कविता", en: "Contemporary Verse" },
      author: { hi: "केदारनाथ सिंह", en: "Kedarnath Singh" },
      era: { hi: "लोक-संवेदना व बनारस", en: "Contemporary Poetics" },
      quote: {
        hi: "“दुनिया को हाथ की तरह गर्म और सुंदर होना चाहिए।”",
        en: "“The world ought to be as warm and as beautiful as a human hand.”",
      },
      frontSubtitle: { hi: "मानवीय ऊष्मा · चिंतन पढ़ें", en: "Human Warmth · Flip" },
      reflection: {
        hi: "काशी से जुड़ी केदारनाथ सिंह की कविताएँ मेरी BHU की स्मृतियों और समकालीन कविता के शोध दोनों से आत्मीय रूप से जुड़ती हैं।",
        en: "Kedarnath Singh's gentle, luminous verse connects deeply with both my years in Varanasi at BHU and my research in contemporary Hindi poetry.",
      },
    },
    {
      id: "krishna-sobti",
      category: "contemporary",
      tag: { hi: "स्त्री-विमर्श · कथा", en: "Women's Voice" },
      author: { hi: "कृष्णा सोबती", en: "Krishna Sobti" },
      era: { hi: "आधुनिक गद्य एवं अस्मिता", en: "Modern Fiction & Voice" },
      quote: {
        hi: "“पढ़ने और मनन करने से बुद्धि तेज़ ज़रूर होती है, पर जीकर ही उसमें अर्थ उत्पन्न होते हैं।”",
        en: "“Reading and reflection sharpen the mind, yet true meaning is born only through lived experience.”",
      },
      frontSubtitle: { hi: "जीवन व अनुभव · चिंतन पढ़ें", en: "Lived Meaning · Flip" },
      reflection: {
        hi: "कृष्णा सोबती का निर्भीक गद्य स्त्री-विमर्श को केवल सिद्धांत से निकालकर जीवित अनुभव और भाषाई आत्मविश्वास के धरातल पर रखता है।",
        en: "Krishna Sobti's fearless prose lifts women's discourse out of abstract theory into lived experience and linguistic confidence.",
      },
    },
    {
      id: "mannu-bhandari",
      category: "contemporary",
      tag: { hi: "नयी कहानी · स्त्री-दृष्टि", en: "Nayi Kahani" },
      author: { hi: "मन्नू भंडारी", en: "Mannu Bhandari" },
      era: { hi: "कथा एवं उपन्यास", en: "Modern Fiction & Drama" },
      quote: {
        hi: "“व्यक्ति में इतनी ताक़त हमेशा होनी चाहिए कि अपने दुख, अपने संघर्षों से अकेले जूझ सके।”",
        en: "“A person must always carry enough inner strength to confront their own sorrows and struggles.”",
      },
      frontSubtitle: { hi: "आत्मबल · चिंतन पढ़ें", en: "Inner Resilience · Flip" },
      reflection: {
        hi: "मन्नू भंडारी की रचनाएँ स्त्री के आत्मसंघर्ष, संवेदनशीलता और निर्णय-क्षमता को अत्यंत आत्मीय तथा वास्तविक रूप में सामने रखती हैं।",
        en: "Mannu Bhandari's stories portray women's inner strength, moral dilemmas, and quiet resilience with unforgettable honesty.",
      },
    },
    {
      id: "anamika",
      category: "contemporary",
      tag: { hi: "समकालीन स्त्री-कविता", en: "Contemporary Stree Vimarsh" },
      author: { hi: "अनामिका", en: "Anamika" },
      era: { hi: "समकालीन कवयित्री", en: "Contemporary Poetry" },
      quote: {
        hi: "“हम भी इनसान हैं, हमें कायदे से पढ़ो एक-एक अक्षर!”",
        en: "“We too are human beings—read us with care, syllable by syllable!”",
      },
      frontSubtitle: { hi: "संवाद और अस्मिता · चिंतन पढ़ें", en: "Dignity & Reading · Flip" },
      reflection: {
        hi: "अनामिका की कविताएँ स्त्री-विमर्श के मेरे अध्ययन में अत्यंत महत्वपूर्ण हैं—वे समकालीन स्त्री की बौद्धिक गरिमा और मानवीय अधिकार को सधे हुए शब्दों में रखती हैं।",
        en: "Anamika is central to my engagement with contemporary women's discourse—articulating women's intellectual dignity and humanity with quiet precision.",
      },
    },
  ] satisfies InfluenceItem[],
  experience: [
    {
      period: { hi: "13 नवंबर 2026 – वर्तमान", en: "13 November 2026 – Present" },
      role: { hi: "सहायक प्राध्यापक, हिंदी विभाग", en: "Assistant Professor, Department of Hindi" },
      institution: {
        hi: "शहीद स्मारक राजकीय स्नातकोत्तर महाविद्यालय, तिगांव, फरीदाबाद, हरियाणा",
        en: "Shaheed Smarak Government PG College, Tigaon, Faridabad, Haryana",
      },
      current: true,
      note: {
        hi: "हरियाणा लोक सेवा आयोग (HPSC) के माध्यम से चयनित होकर मैं यहाँ स्नातक व स्नातकोत्तर कक्षाओं में हिंदी साहित्य का अध्यापन और विद्यार्थियों का मार्गदर्शन कर रही हूँ।",
        en: "Following my selection via the Haryana Public Service Commission (HPSC), I teach undergraduate and postgraduate Hindi literature courses and mentor students here.",
      },
    },
    {
      period: { hi: "14 मई 2026 – 12 नवंबर 2026", en: "14 May 2026 – 12 November 2026" },
      role: { hi: "सहायक प्राध्यापक, हिंदी विभाग", en: "Assistant Professor, Department of Hindi" },
      institution: {
        hi: "राजकीय महाविद्यालय, ईशरवाल, भिवानी, हरियाणा",
        en: "Government College, Isharwal, Bhiwani, Haryana",
      },
      current: false,
      note: {
        hi: "मेरा पूर्व कार्यस्थल—जहाँ मैंने हिंदी विभाग में नियमित अध्यापन, पाठ्यक्रम संचालन और विद्यार्थियों के साहित्यिक विकास में सक्रिय योगदान दिया।",
        en: "My earlier appointment, where I taught Hindi literature, led classroom discussions, and supported students' literary growth.",
      },
    },
  ],
  education: [
    {
      period: { hi: "20 अक्टूबर 2023 – वर्तमान", en: "20 October 2023 – Present" },
      degree: { hi: "पीएच.डी. (हिंदी साहित्य) — शोधरत", en: "Ph.D. in Hindi Literature — Ongoing" },
      institution: { hi: "दिल्ली विश्वविद्यालय (University of Delhi)", en: "University of Delhi (DU)" },
      detail: {
        hi: "मेरा शोध कार्य समकालीन हिंदी कविता और विशेष रूप से विनोद कुमार शुक्ल की कविताओं पर केंद्रित है।",
        en: "My doctoral research is centered on Contemporary Hindi Poetry, with a special focus on the poems of Vinod Kumar Shukla.",
      },
    },
    {
      period: { hi: "2021 – 2023", en: "2021 – 2023" },
      degree: { hi: "एम.ए. (हिंदी)", en: "M.A. in Hindi" },
      institution: { hi: "जवाहरलाल नेहरू विश्वविद्यालय (JNU), नई दिल्ली", en: "Jawaharlal Nehru University (JNU), New Delhi" },
      detail: {
        hi: "मेरी विशेषज्ञता: आधुनिक हिंदी कविता और स्त्री-विमर्श।",
        en: "My specialization: Modern Hindi Poetry and Women's Discourse.",
      },
    },
    {
      period: { hi: "2018 – 2021", en: "2018 – 2021" },
      degree: { hi: "बी.ए. ऑनर्स (हिंदी)", en: "B.A. (Hons.) in Hindi" },
      institution: { hi: "काशी हिंदू विश्वविद्यालय (BHU), वाराणसी", en: "Banaras Hindu University (BHU), Varanasi" },
      detail: {
        hi: "यहाँ से मैंने हिंदी साहित्य के इतिहास, काव्यशास्त्र और आलोचनात्मक लेखन की सुदृढ़ शैक्षणिक नींव अर्जित की।",
        en: "Where I built my foundational training in Hindi literary history, classical poetics, and critical writing.",
      },
    },
  ],
  achievements: [
    {
      tag: { hi: "अंतिम चयन", en: "Selected" },
      title: { hi: "HPSC — सहायक प्राध्यापक", en: "HPSC — Assistant Professor" },
      org: { hi: "हरियाणा लोक सेवा आयोग, पंचकूला", en: "Haryana Public Service Commission, Panchkula" },
      desc: {
        hi: "हरियाणा राज्य के राजकीय महाविद्यालयों हेतु सहायक प्राध्यापक (हिंदी) पद पर मेरा अंतिम चयन।",
        en: "My final selection as Assistant Professor (Hindi) for Government Colleges across Haryana.",
      },
      image: "/images/hpsc-selection.webp",
    },
    {
      tag: { hi: "राष्ट्रीय फ़ेलोशिप", en: "National Fellowship" },
      title: { hi: "UGC-NET · JRF (हिंदी)", en: "UGC-NET · JRF (Hindi)" },
      org: { hi: "विश्वविद्यालय अनुदान आयोग / NTA", en: "University Grants Commission / NTA" },
      desc: {
        hi: "मैंने सहायक प्राध्यापक पात्रता के साथ प्रतिष्ठित जूनियर रिसर्च फ़ेलोशिप (JRF) अर्जित की।",
        en: "I qualified UGC-NET along with the Junior Research Fellowship (JRF) for my doctoral studies.",
      },
      image: null,
    },
    {
      tag: { hi: "साक्षात्कार चरण", en: "Interview Stage" },
      title: { hi: "RPSC — सहायक प्राध्यापक", en: "RPSC — Assistant Professor" },
      org: { hi: "राजस्थान लोक सेवा आयोग, अजमेर", en: "Rajasthan Public Service Commission, Ajmer" },
      desc: {
        hi: "राजस्थान लोक सेवा आयोग की सहायक प्राध्यापक (हिंदी) परीक्षा में मैंने साक्षात्कार चरण तक सफलता प्राप्त की।",
        en: "I reached the Interview Round in the RPSC Assistant Professor (Hindi) selection process.",
      },
      image: "/images/rpsc-interview.webp",
    },
  ],
  languages: [
    { name: { hi: "हिंदी", en: "Hindi" }, level: { hi: "मातृभाषा / शैक्षणिक", en: "Native / Academic" }, pct: 100 },
    { name: { hi: "अंग्रेज़ी", en: "English" }, level: { hi: "दक्ष", en: "Proficient" }, pct: 86 },
    { name: { hi: "भोजपुरी", en: "Bhojpuri" }, level: { hi: "मातृभाषा", en: "Native" }, pct: 95 },
    { name: { hi: "बांग्ला (बंगाली)", en: "Bengali (Bangla)" }, level: { hi: "प्रारंभिक ज्ञान", en: "Basic" }, pct: 40 },
  ],
  gallery: [
    {
      id: "hero-jnu",
      src: "/images/hero-jnu.webp",
      category: "campus",
      year: "JNU",
      title: { hi: "जेएनयू कन्वेंशन सेंटर", en: "JNU Convention Centre" },
      subtitle: { hi: "जवाहरलाल नेहरू विश्वविद्यालय परिसर में मेरी एक स्मृति", en: "A cherished memory on the steps of JNU, New Delhi" },
      alt: { hi: "जेएनयू कन्वेंशन सेंटर के बाहर मेरी तस्वीर", en: "My photograph outside JNU Convention Centre" },
      objectPosition: "center 32%",
    },
    {
      id: "tigaon-college",
      src: "/images/tigaon-college.webp",
      category: "academic",
      year: "2026",
      title: { hi: "राजकीय स्नातकोत्तर महाविद्यालय, तिगांव", en: "Govt. PG College, Tigaon" },
      subtitle: { hi: "मेरा वर्तमान कार्यस्थल · हिंदी विभाग", en: "My Current Workplace · Dept. of Hindi" },
      alt: { hi: "शहीद स्मारक राजकीय स्नातकोत्तर महाविद्यालय तिगांव में मेरी तस्वीर", en: "My photograph at Shaheed Smarak Govt. PG College, Tigaon" },
      objectPosition: "center 24%",
    },
    {
      id: "study-portrait",
      src: "/images/study-portrait.webp",
      category: "academic",
      year: "Study",
      title: { hi: "मेरा अध्ययन एवं शोध-संसार", en: "My Study & Research Desk" },
      subtitle: { hi: "पुस्तकों और समकालीन कविता के बीच मेरे शांत क्षण", en: "Quiet moments among books and contemporary poetry" },
      alt: { hi: "अध्ययन कक्ष में पुस्तकों के बीच मेरी तस्वीर", en: "My portrait in my study surrounded by books" },
      objectPosition: "center 20%",
    },
    {
      id: "jnu-felicitation",
      src: "/images/jnu-felicitation.webp",
      category: "milestones",
      year: "2023",
      title: { hi: "जेएनयू एम.ए. सम्मान समारोह", en: "JNU M.A. Felicitation" },
      subtitle: { hi: "सत्र 2021–2023 · हिंदी विभाग की अविस्मरणीय स्मृति", en: "Batch 2021–2023 · Memorable stage moment at JNU" },
      alt: { hi: "जेएनयू सम्मान समारोह मंच पर स्मृति-चिह्न ग्रहण करते हुए", en: "Receiving a memento on stage during my JNU M.A. felicitation" },
      objectPosition: "center 18%",
    },
    {
      id: "hpsc-selection",
      src: "/images/hpsc-selection.webp",
      category: "milestones",
      year: "HPSC",
      title: { hi: "हरियाणा लोक सेवा आयोग, पंचकूला", en: "HPSC, Panchkula" },
      subtitle: { hi: "सहायक प्राध्यापक (हिंदी) चयन की उपलब्धि", en: "My Assistant Professor (Hindi) selection milestone" },
      alt: { hi: "हरियाणा लोक सेवा आयोग पंचकूला के बाहर मेरी तस्वीर", en: "My photograph outside HPSC Panchkula" },
      objectPosition: "center 15%",
    },
    {
      id: "rpsc-interview",
      src: "/images/rpsc-interview.webp",
      category: "milestones",
      year: "RPSC",
      title: { hi: "राजस्थान लोक सेवा आयोग, अजमेर", en: "RPSC, Ajmer" },
      subtitle: { hi: "सहायक प्राध्यापक · साक्षात्कार चरण की स्मृति", en: "Assistant Professor · My Interview Round milestone" },
      alt: { hi: "राजस्थान लोक सेवा आयोग के बाहर मेरी तस्वीर", en: "My photograph outside the RPSC signboard" },
      objectPosition: "center 22%",
    },
    {
      id: "seminar-portrait",
      src: "/images/seminar-portrait.webp",
      category: "academic",
      year: "Event",
      title: { hi: "साहित्यिक संगोष्ठी पोर्ट्रेट", en: "Literary Seminar Portrait" },
      subtitle: { hi: "अकादमिक कार्यक्रम एवं साहित्यिक संवाद", en: "At an academic gathering and literary celebration" },
      alt: { hi: "साहित्यिक कार्यक्रम में गुलाबी व सुनहरी साड़ी में मेरी तस्वीर", en: "My portrait in a blush-pink and gold saree at a seminar" },
      objectPosition: "center 16%",
    },
    {
      id: "campus-steps",
      src: "/images/campus-steps.webp",
      category: "campus",
      year: "Campus",
      title: { hi: "विश्वविद्यालय प्रांगण", en: "Academic Campus" },
      subtitle: { hi: "परिसर की सीढ़ियों पर एक शांतिपूर्ण दोपहर", en: "A serene afternoon on the academic campus steps" },
      alt: { hi: "विश्वविद्यालय परिसर की सीढ़ियों पर मेरी तस्वीर", en: "My photograph on the brick campus steps" },
      objectPosition: "center 28%",
    },
  ] satisfies GalleryItem[],
  nav: {
    about: { hi: "परिचय", en: "About" },
    influences: { hi: "प्रेरणाएँ", en: "Influences" },
    journey: { hi: "यात्रा", en: "Journey" },
    achievements: { hi: "उपलब्धियाँ", en: "Honors" },
    gallery: { hi: "दीर्घा", en: "Gallery" },
    contact: { hi: "संपर्क", en: "Contact" },
  },
  ui: {
    exploreJourney: { hi: "मेरी यात्रा देखें", en: "Explore My Journey" },
    viewCv: { hi: "मेरा परिचय-पत्र (CV)", en: "View Academic CV" },
    connect: { hi: "मुझसे जुड़ें", en: "Connect with Me" },
    scrollHint: { hi: "3D दृश्य के साथ नीचे स्क्रॉल करें", en: "Move cursor & scroll to explore 3D depth" },
    currentBadge: { hi: "वर्तमान पदस्थापन", en: "Current Role" },
    experienceTitle: { hi: "मेरा अध्यापन अनुभव", en: "My Teaching Appointments" },
    educationTitle: { hi: "मेरी शिक्षा एवं उपाधियाँ", en: "My Education & Degrees" },
    languagesTitle: { hi: "मेरी भाषाएँ", en: "Languages I Know" },
    focusTitle: { hi: "मेरे अध्ययन एवं अध्यापन क्षेत्र", en: "My Research & Teaching Focus" },
    influencesEyebrow: { hi: "साहित्यिक संवाद", en: "Literary Dialogue" },
    influencesTitle: { hi: "मेरी साहित्यिक प्रेरणाएँ", en: "Voices That Shape My Scholarship" },
    influencesHint: {
      hi: "हिंदी साहित्य के इन १६ स्तंभों के उद्धरण देखें — किसी भी कार्ड पर क्लिक कर मेरा चिंतन पढ़ें",
      en: "Explore quotes from these 16 pillars of Hindi literature — click any card to read my personal reflection",
    },
    influenceFilters: {
      all: { hi: "सभी (16)", en: "All (16)" },
      contemporary: { hi: "समकालीन व स्त्री-विमर्श", en: "Contemporary & Women's Voice" },
      modernist: { hi: "नई कविता व प्रगतिवाद", en: "Modernist & Progressive" },
      classical: { hi: "भक्ति, छायावाद व कथा", en: "Bhakti, Chhayavad & Fiction" },
    },
    honorsEyebrow: { hi: "मेरी उपलब्धियाँ", en: "My Milestones" },
    honorsTitle: { hi: "प्रमुख चयन एवं परीक्षाएँ", en: "Competitive Selections & Honors" },
    galleryEyebrow: { hi: "मेरी स्मृतियाँ", en: "My Archive" },
    galleryTitle: { hi: "शैक्षणिक दीर्घा", en: "My Photo Gallery" },
    galleryFilters: {
      all: { hi: "सभी", en: "All" },
      academic: { hi: "शैक्षणिक", en: "Academic" },
      milestones: { hi: "उपलब्धियाँ", en: "Milestones" },
      campus: { hi: "परिसर", en: "Campus" },
    },
    contactEyebrow: { hi: "मुझसे जुड़ें", en: "Get in Touch" },
    contactTitle: { hi: "साहित्य, शोध एवं व्याख्यान हेतु मुझसे संपर्क करें", en: "Reach Out for Research, Talks & Academia" },
    contactSubtitle: {
      hi: "आप मुझसे शैक्षणिक संवाद, संगोष्ठी आमंत्रण, शोध-सहयोग या विद्यार्थियों के मार्गदर्शन के लिए ईमेल अथवा लिंक्डइन के माध्यम से संपर्क कर सकते हैं।",
      en: "Feel free to reach out to me via email or LinkedIn for scholarly dialogue, seminar invitations, research collaboration, or student guidance.",
    },
    copyEmail: { hi: "ईमेल कॉपी करें", en: "Copy Email" },
    copied: { hi: "कॉपी हो गया!", en: "Copied!" },
    openLinkedin: { hi: "मेरा लिंक्डइन", en: "My LinkedIn" },
    formName: { hi: "आपका नाम", en: "Your Name" },
    formEmail: { hi: "आपका ईमेल", en: "Your Email" },
    formMessage: { hi: "मेरे लिए संदेश", en: "Message for Me" },
    formSubmit: { hi: "ईमेल ड्राफ़्ट खोलें", en: "Open Email Draft" },
    formNote: {
      hi: "यह सीधे आपके ईमेल ऐप में मेरे नाम संदेश तैयार कर देगा।",
      en: "Opens a pre-filled message addressed to me in your email client.",
    },
    footerRights: {
      hi: "© 2026 पुष्पांजलि कुमारी · हिंदी विभाग, शहीद स्मारक राजकीय स्नातकोत्तर महाविद्यालय, तिगांव",
      en: "© 2026 Pushpanjali Kumari · Dept. of Hindi, Shaheed Smarak Govt. PG College, Tigaon",
    },
    cvPrint: { hi: "प्रिंट / PDF सहेजें", en: "Print / Save as PDF" },
    cvClose: { hi: "बंद करें", en: "Close" },
  },
};
