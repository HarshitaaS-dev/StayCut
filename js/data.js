/* ==========================================================================
   StayCut — Demo Data (Marathi-First Creator: Aarav Creates)
   ========================================================================== */

window.StayCutData = {
  creatorPresets: [
    {
      id: 'cv-marathi-mentor',
      name: 'Marathi Tech Storyteller (Default)',
      personality: 'Warm, grounded, clear, encouraging',
      preferredLanguage: 'Marathi',
      formality: 'Conversational yet credible',
      humour: 'Subtle relatable student & daily-life observations',
      storytellingStyle: 'Question -> Everyday Indian Example -> Honest Trade-Off -> Clear Takeaway',
      vocabulary: 'सोपी बोलचाल, प्रत्यक्ष उदाहरणे, विश्वासार्ह शब्द',
      audience: 'Students, young professionals & independent creators across Maharashtra and India',
      avoid: 'Robotic literal English-to-Marathi translation, clickbait, fake urgency'
    },
    {
      id: 'cv-hindi-explainer',
      name: 'Crisp Hindi Explainer',
      personality: 'Direct, thoughtful, practical',
      preferredLanguage: 'Hindi',
      formality: 'Friendly Hinglish-ready Hindi',
      humour: 'Light relatable sarcasm on tech hype',
      storytellingStyle: 'Real Problem -> Step-by-Step Demo -> Balanced Takeaway',
      vocabulary: 'सरल हिंदी, रोज़मर्रा के शब्द, बिना किताबी भारीपन',
      audience: 'Students & indie builders across Tier-1/2/3 India',
      avoid: 'Overly formal Sanskritized textbook words, fake hype'
    },
    {
      id: 'cv-english-doc',
      name: 'Editorial English',
      personality: 'Analytical, calm, structured',
      preferredLanguage: 'English',
      formality: 'Modern editorial',
      humour: 'Minimal dry wit',
      storytellingStyle: 'Thesis -> Ground Evidence -> Nuanced Synthesis',
      vocabulary: 'Crisp, specific, zero buzzword fluff',
      audience: 'Creators, founders, and curious technologists',
      avoid: 'Smash that like button, insane hack, guaranteed viral'
    }
  ],

  supportedLanguages: [
    { name: 'Marathi', native: 'मराठी', status: 'Active (Primary Demo)' },
    { name: 'Hindi', native: 'हिन्दी', status: 'Active' },
    { name: 'English', native: 'English', status: 'Active' },
    { name: 'Bengali', native: 'বাংলা', status: 'Coming Soon' },
    { name: 'Tamil', native: 'தமிழ்', status: 'Coming Soon' },
    { name: 'Telugu', native: 'తెలుగు', status: 'Coming Soon' },
    { name: 'Gujarati', native: 'ગુજરાती', status: 'Coming Soon' },
    { name: 'Punjabi', native: 'ਪੰਜਾਬੀ', status: 'Coming Soon' },
    { name: 'Kannada', native: 'ಕನ್ನಡ', status: 'Coming Soon' },
    { name: 'Malayalam', native: 'മലയാളം', status: 'Coming Soon' }
  ],

  exampleProject: {
    id: 'proj-edu-ai',
    updatedAt: '2026-12-05',
    status: 'In Progress',
    stage: 2,
    idea: {
      topic: 'How AI will change education in India',
      roughIdea: 'Explain honestly how AI changes self-study, coaching, and regional language access for Indian students without fear-mongering.',
      reference: 'Contrast Tier-1 coaching access vs small-town students learning in Marathi/Hindi.',
      audience: 'Students, parents & indie creators in Maharashtra and India',
      platform: 'YouTube',
      format: 'Explainer & Storytelling',
      language: 'Marathi'
    },
    directions: [
      {
        id: 'dir-1',
        angle: 'वास्तवाची बाजू (Reality Check for Students & Parents)',
        approach: 'Storytelling + Local Classroom Reality',
        concept: 'भारतातील शाळा, ट्युशन्स आणि स्पर्धा परीक्षांवर AI चा नेमका परिणाम काय होईल — भीती न घालता प्रामाणिक विश्लेषण.',
        hook: 'पुढच्या ५ वर्षांत भारतात शिकण्याची पद्धत पूर्णपणे बदलणार आहे — पण शाळा बंद पडणार का?'
      },
      {
        id: 'dir-2',
        angle: 'संधी आणि धोके (Smart Co-Pilot vs Copy-Paste)',
        approach: 'Balanced Analytical Explainer',
        concept: 'जे विद्यार्थी AI चा वापर समजून घेण्यासाठी करतील ते पुढे जातील; फक्त कॉपी-पेस्ट करणारे मागे पडतील.',
        hook: 'AI शिक्षकांची जागा घेणार नाही — पण AI वापरणारा विद्यार्थी न वापरणाऱ्याच्या पुढे नक्की जाईल.'
      },
      {
        id: 'dir-3',
        angle: 'सामान्य विद्यार्थ्याची गोष्ट (Tier-2/3 Empowerment)',
        approach: 'Character-Driven Narrative',
        concept: 'सातारा किंवा नाशिकमधील एक सामान्य विद्यार्थी AI ट्यूटरच्या मदतीने स्वतःच्या भाषेत अवघड विषय कसा शिकू शकतो.',
        hook: 'महागड्या कोचिंगशिवाय गावातील विद्यार्थीही आज टॉप लेव्हलचे शिक्षण घेऊ शकतो.'
      }
    ],
    selectedDirectionId: 'dir-1',
    titles: [
      { id: 't-1', category: 'Educational', title: 'भारतातील शिक्षणाचं भविष्य AI बदलणार?' },
      { id: 't-2', category: 'Curiosity', title: 'AI मुळे शिक्षण पूर्णपणे बदलणार का?' },
      { id: 't-3', category: 'Storytelling', title: 'आता शिक्षकांची जागा AI घेणार?' },
      { id: 't-4', category: 'Documentary', title: 'भारतीय शाळा आणि AI: पुढच्या ५ वर्षांत काय घडणार?' },
      { id: 't-5', category: 'Emotional', title: 'गावातील विद्यार्थ्यांसाठी AI वरदान ठरणार का?' },
      { id: 't-6', category: 'Entertaining', title: 'परीक्षा, ट्युशन आणि AI — विद्यार्थ्यांसाठी खरं सत्य!' }
    ],
    selectedTitle: 'AI मुळे शिक्षण पूर्णपणे बदलणार का?',
    generatedForTitle: 'AI मुळे शिक्षण पूर्णपणे बदलणार का?',
    staleFields: [],
    approvedFields: {
      description: true,
      script: true,
      hooks: true,
      shorts: true,
      thumbnailConcept: true
    },
    package: {
      description: `AI मुळे शिक्षण पूर्णपणे बदलणार का?\n\nया व्हिडिओमध्ये आपण "How AI will change education in India" या विषयावर सोप्या मराठीत चर्चा केली आहे.\n\nतुम्ही या व्हिडिओत काय पहाल:\n00:00 मुख्य प्रश्न आणि सुरुवात\n00:45 भारतातील सद्यस्थिती\n02:15 मराठी विद्यार्थ्यांसाठी AI कसं उपयुक्त ठरतं?\n04:30 कॉपी-पेस्टचा धोका आणि शिक्षकांची भूमिका\n06:15 निष्कर्ष आणि पुढची दिशा`,
      hooks: [
        'आपण सगळेच विचारतो — "AI मुळे शिक्षण पूर्णपणे बदलणार का?" आज आपण या प्रश्नाचं उत्तर कोणत्याही अफवेवर नाही, तर प्रत्यक्ष उदाहरणावर शोधणार आहोत.',
        'पुढच्या ५ वर्षांत भारतात शिकण्याची पद्धत पूर्णपणे बदलणार आहे — पण शाळा बंद पडणार का?',
        'महागडी ट्युशन नाही, इंग्रजीची भीती नाही — आता प्रत्येक विद्यार्थ्याकडे स्वतःचा AI मार्गदर्शक असू शकतो.'
      ],
      outline: [
        '१. हुक: "AI मुळे शिक्षण पूर्णपणे बदलणार का?" या प्रश्नाची थेट सुरुवात',
        '२. संदर्भ: भारतातील शाळा आणि ट्युशन्सची सद्यस्थिती',
        '३. मुख्य उदाहरण: प्रादेशिक भाषेतील विद्यार्थ्यांचा अनुभव',
        '४. मर्यादा आणि धोके: विचारशक्ती कमी होऊ नये म्हणून काळजी',
        '५. निष्कर्ष व चर्चा (CTA)'
      ],
      talkingPoints: [
        'रट्टा मारण्याऐवजी संकल्पना समजून घेण्यावर भर',
        'मराठी व अन्य भारतीय भाषांमधील सोप्या मार्गदर्शनाची उपलब्धता',
        'शिक्षकांची भूमिका: माहिती देण्यापेक्षा मार्गदर्शन करणे',
        'जबाबदार वापर (Copy-Paste टाळणे)'
      ],
      cta: 'तुम्हाला काय वाटतं? AI मुळे अभ्यास सोपा होईल की आळस वाढेल? कमेंटमध्ये तुमचं प्रामाणिक मत नक्की सांगा!',
      tags: ['AI in India', 'Marathi Tech', 'Education Future', 'Aarav Creates', 'AI आणि शिक्षण'],
      thumbnailConcept: {
        headline: 'शिक्षण बदलणार?',
        badge: 'AI vs वर्ग',
        visual: 'एका बाजूला पारंपरिक वही-पुस्तक आणि दुसऱ्या बाजूला चमकणारा AI मार्गदर्शक — स्वच्छ गडद पार्श्वभूमीवर मोठा मराठी मजकूर.',
        avoidNote: 'Clickbait किंवा अतिशयोक्ती टाळलेली आहे.'
      },
      shorts: [
        {
          title: 'Short 1: AI शिक्षकांची जागा घेणार का?',
          script: '३० सेकंदांत खरं उत्तर: AI तुम्हाला उत्तर देईल, पण विचार करायला फक्त शिक्षकच शिकवतात. म्हणून AI हा मदतनीस आहे, पर्याय नाही.'
        },
        {
          title: 'Short 2: मराठीत शिका काहीही!',
          script: 'इंग्रजी कठीण वाटतं म्हणून विषय सोडू नका — योग्य प्रश्न विचारून आज तुम्ही कोणताही तांत्रिक विषय मराठीत समजू शकता.'
        }
      ],
      communityPost: 'नवीन व्हिडिओ: "AI मुळे शिक्षण पूर्णपणे बदलणार का?" — तुम्ही तुमच्या अभ्यासात AI कशासाठी वापरता? कमेंटमध्ये सांगा!',
      socialCaptions: 'एकच कल्पना, आपल्या भाषेत प्रभावी सादरीकरण. "AI मुळे शिक्षण पूर्णपणे बदलणार का?" — पूर्ण व्हिडिओ आता चॅनेलवर.',
      scriptSections: {
        hook: 'आपण सगळेच विचारतो — "AI मुळे शिक्षण पूर्णपणे बदलणार का?" आज आपण या प्रश्नाचं उत्तर कोणत्याही अफवेवर नाही, तर प्रत्यक्ष उदाहरणावर शोधणार आहोत.',
        introduction: 'नमस्कार मंडळी, मी आरव. आजचा विषय आहे भारतातील शिक्षण आणि AI. गेल्या काही वर्षांत इंटरनेटमुळे माहिती मिळाली, पण आता AI मुळे वैयक्तिक मार्गदर्शन मिळायला लागलं आहे.',
        mainStory: 'पूर्वी एखादी संकल्पना समजली नाही तर विद्यार्थी वर्गात विचारायला संकोच करायचे. पण आज मराठीत, हिंदीत किंवा इंग्रजीत AI ट्यूटर तेच गणित किंवा विज्ञान १० वेळा वेगळ्या उदाहरणांतून समजावून सांगू शकतो — तेही न थकता.',
        examples: 'समजा सातारा किंवा नाशिकमधील एक विद्यार्थी कोडिंग शिकतोय. त्याला एरर आला, तर AI फक्त उत्तर देत नाही, तर चूक कुठे झाली हे त्याच्या भाषेत समजावून सांगतं. पण इथे एक मोठा धोका आहे — फक्त कॉपी-पेस्ट केलं, तर शिकणंच थांबेल.',
        transitions: 'आता महत्त्वाचा प्रश्न: मग शिक्षकांची भूमिका काय राहील? तंत्रज्ञान कितीही पुढे गेलं, तरी विद्यार्थ्याला प्रेरणा देणं आणि योग्य दिशा दाखवणं हे फक्त माणूस शिक्षकच करू शकतो.',
        conclusion: 'थोडक्यात सांगायचं तर, AI शिक्षण संपवणार नाही — तर जे विद्यार्थी आणि शिक्षक हे साधन स्मार्टपणे वापरतील, त्यांच्यासाठी शिकण्याचा वेग दुपटीने वाढेल.',
        cta: 'तुम्हाला काय वाटतं? AI मुळे अभ्यास सोपा होईल की आळस वाढेल? कमेंटमध्ये तुमचं प्रामाणिक मत नक्की सांगा!'
      }
    },
    adaptations: {
      Hindi: {
        adaptedText: 'हम सबके मन में एक ही सवाल है — क्या AI भारत में पढ़ाई का तरीका हमेशा के लिए बदल देगा? आज हम इसका जवाब किसी अफवाह से नहीं, बल्कि असली उदाहरणों से समझेंगे।\n\nपहले अगर क्लास में कोई बात समझ नहीं आती थी, तो छात्र झिझक की वजह से पूछ नहीं पाते थे। लेकिन आज वही कॉन्सेप्ट अपनी भाषा में दस बार अलग-अलग उदाहरणों के साथ समझा जा सकता है।\n\nध्यान रखने वाली बात बस इतनी है: अगर हम सिर्फ कॉपी-पेस्ट करेंगे तो सीखना रुक जाएगा, लेकिन अगर AI को एक स्मार्ट साथी बनाएंगे तो पढ़ाई दोगुनी तेज़ होगी।\n\nमशीन जानकारी दे सकती है, पर सही दिशा और हौसला सिर्फ एक शिक्षक ही दे सकता है। आपकी क्या राय है? कमेंट में जरूर बताएं!',
        culturalNotes: [
          'Used natural spoken Hindi cadence instead of word-for-word Marathi translation.',
          'Adapted "संकोच करायचे" into natural Hindi "झिझक की वजह से".'
        ]
      },
      English: {
        adaptedText: 'Everyone is asking the same question: Will AI completely change how India learns? Today let us skip the hype and look at real everyday classrooms.\n\nFor years, students hesitated to raise their hand when a concept did not click the first time. Today, an AI tutor can walk through that exact problem ten different ways in your own language — patiently and without judgment.\n\nThe real catch is simple: copy-pasting answers kills curiosity, while using AI to question and test yourself doubles how fast you learn.\n\nTechnology can deliver information, yet only a real teacher builds discipline, confidence, and direction. What is your honest take? Drop it in the comments.',
        culturalNotes: [
          'Preserved rhetorical pacing and mentor warmth in clean, idiomatic English.',
          'Kept the tier-2 classroom empathy intact without textbook stiffness.'
        ]
      }
    },
    versions: [
      { id: 'ver-1', label: 'v1 · Initial Marathi Package', timestamp: '2026-12-05 08:10', title: 'AI मुळे शिक्षण पूर्णपणे बदलणार का?' }
    ]
  },

  secondaryProjects: [
    {
      id: 'proj-local-ai',
      updatedAt: '2026-12-01',
      status: 'Published',
      stage: 7,
      idea: {
        topic: 'Running Free Local AI on an 8GB Laptop',
        roughIdea: 'Show Indian students how to run offline open models without paying ₹1,600/month.',
        reference: '8GB RAM benchmark in Marathi + Hinglish.',
        audience: 'Students & indie devs',
        platform: 'YouTube',
        format: 'Deep Dive Demo',
        language: 'Marathi'
      },
      directions: [
        { id: 'd-loc-1', angle: '₹0 Offline AI Setup', approach: 'Practical Live Test', concept: '8GB लॅपटॉपवर मोफत AI चालवून दाखवणे.', hook: 'दरमहा ₹1,600 वाचवा.' }
      ],
      selectedDirectionId: 'd-loc-1',
      titles: [{ id: 'tl-1', category: 'Curiosity', title: 'दरमहा ₹१,६०० वाचवा: साध्या लॅपटॉपवर मोफत AI कसे चालवायचे?' }],
      selectedTitle: 'दरमहा ₹१,६०० वाचवा: साध्या लॅपटॉपवर मोफत AI कसे चालवायचे?',
      generatedForTitle: 'दरमहा ₹१,६०० वाचवा: साध्या लॅपटॉपवर मोफत AI कसे चालवायचे?',
      staleFields: [],
      approvedFields: { description: true, script: true, hooks: true, shorts: true, thumbnailConcept: true },
      package: {
        description: 'साध्या 8GB लॅपटॉपवर ऑफलाइन AI चालवण्याचा संपूर्ण डेमो.',
        hooks: ['जर तुम्ही दरमहा AI वर ₹१,६०० खर्च करत असाल, तर हा व्हिडिओ तुमचे पैसे वाचवेल.'],
        outline: ['१. हुक', '२. सेटअप', '३. स्पीड टेस्ट', '४. निष्कर्ष'],
        talkingPoints: ['ऑफलाइन प्रायव्हसी', 'शून्य सबस्क्रिप्शन खर्च'],
        cta: 'तुमच्या लॅपटॉपची RAM कमेंटमध्ये सांगा!',
        tags: ['Local AI', 'Marathi Tech'],
        thumbnailConcept: { headline: 'मोफत AI!', badge: 'NO ₹1,600/MO', visual: 'Laptop + 8GB RAM badge', avoidNote: 'Clean layout' },
        shorts: [{ title: 'Short: 8GB लॅपटॉपवर AI?', script: 'हो, इंटरनेटशिवायही चालतं — पहा कसं.' }],
        communityPost: 'नवीन डेमो व्हिडिओ पाहिला का?',
        socialCaptions: 'साध्या लॅपटॉपवर मोफत लोकल AI.',
        scriptSections: {
          hook: 'जर तुम्ही दरमहा AI वर ₹१,६०० खर्च करत असाल, तर हा व्हिडिओ तुमचे पैसे वाचवेल.',
          introduction: 'आज आपण 8GB RAM असलेल्या सामान्य लॅपटॉपवर लोकल AI टेस्ट करणार आहोत.',
          mainStory: 'हल्ली अनेक छोटे क्रिएटर्स डॉलर्समधील प्लॅन घेऊ शकत नाहीत.',
          examples: 'मी स्वतः ३ वेगवेगळी कामे ऑफलाइन चालवून पाहिली.',
          transitions: 'पण एक मर्यादा नक्की आहे — स्पीड थोडा मध्यम असतो.',
          conclusion: 'रोजच्या ड्राफ्टिंगसाठी हा पर्याय उत्तम आहे.',
          cta: 'कमेंटमध्ये तुमचा अनुभव सांगा!'
        }
      },
      adaptations: {},
      versions: [{ id: 'ver-loc-1', label: 'v1 · Published', timestamp: '2026-12-01 18:00', title: 'दरमहा ₹१,६०० वाचवा: साध्या लॅपटॉपवर मोफत AI कसे चालवायचे?' }]
    }
  ],

  channelAnalysisDemo: {
    channelName: 'Aarav Creates',
    handle: '@aaravcreates',
    primaryLanguage: 'Marathi (with Hindi & English reach)',
    subscribers: '48.2K (Demo)',
    avgViews: '31.4K (Demo)',
    videos: [
      { title: 'AI मुळे शिक्षण पूर्णपणे बदलणार का? (Draft)', category: 'AI & Society', views: 'Planned', signal: 'High Potential' },
      { title: 'दरमहा ₹१,६०० वाचवा: साध्या लॅपटॉपवर मोफत AI', category: 'Practical AI', views: '64.2K', signal: 'Outlier' },
      { title: 'मराठी क्रिएटर्ससाठी स्क्रिप्ट लिहिण्याची सोपी पद्धत', category: 'Creator Craft', views: '41.8K', signal: 'Strong' },
      { title: 'साप्ताहिक टेक बातम्या #१८', category: 'Tech News', views: '9.4K', signal: 'Low' }
    ],
    observations: [
      'Natural Marathi explainers around cost-saving and education outperform generic tech news by 4.5x.',
      'Question-led Marathi titles (40–55 characters) receive stronger comment discussions.',
      'Audience frequently requests Hindi & English versions of your best Marathi deep-dives.'
    ],
    opportunities: [
      'How AI will change education in India (Marathi + Hindi + English multi-release)',
      'AI tools for small-town freelancers in Maharashtra',
      'Voice-note to Marathi script workflow for solo creators'
    ]
  },

  initialLibrary: [
    { id: 'lib-1', type: 'Title', language: 'Marathi', title: 'AI मुळे शिक्षण पूर्णपणे बदलणार का?', content: 'Project: How AI will change education in India | Curiosity', favorite: true, createdAt: '2026-12-05' },
    { id: 'lib-2', type: 'Hook', language: 'Marathi', title: 'Education AI 5-Sec Hook', content: 'पुढच्या ५ वर्षांत भारतात शिकण्याची पद्धत पूर्णपणे बदलणार आहे — पण शाळा बंद पडणार का?', favorite: true, createdAt: '2026-12-05' },
    { id: 'lib-3', type: 'Script', language: 'Hindi', title: 'AI और भारत में शिक्षा (Adapted Script)', content: 'हम सबके मन में एक ही सवाल है — क्या AI भारत में पढ़ाई का तरीका हमेशा के लिए बदल देगा?', favorite: false, createdAt: '2026-12-05' }
  ],

  initialCalendar: [
    { id: 'cal-1', date: '2026-12-06', title: 'AI मुळे शिक्षण पूर्णपणे बदलणार का?', language: 'Marathi', status: 'In Review' },
    { id: 'cal-2', date: '2026-12-10', title: 'AI और भारत में शिक्षा (Hindi Release)', language: 'Hindi', status: 'Adapted' },
    { id: 'cal-3', date: '2026-12-14', title: 'Will AI Change Education in India?', language: 'English', status: 'Planned' }
  ]
};
