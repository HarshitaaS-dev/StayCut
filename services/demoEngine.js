/* ==========================================================================
   StayCut — Structured Demo Engine (Clearly Labeled Simulated Mode)
   Natural Marathi, Hindi & English creative generation without API keys.
   ========================================================================== */

function isEducationDemoTopic(topic = '') {
  const t = topic.toLowerCase();
  return t.includes('education') || t.includes('शिक्षण') || t.includes('ai will change');
}

function isAppBuildTopic(topic = '') {
  const t = topic.toLowerCase();
  return t.includes('app') || t.includes('अ‍ॅप') || t.includes('website') || t.includes('build');
}

export function demoDirections({ creatorVoice, idea }) {
  const topic = (idea?.topic || 'How AI will change education in India').trim();
  const lang = idea?.language || 'Marathi';
  const edu = isEducationDemoTopic(topic);

  if (lang === 'Marathi') {
    return [
      {
        id: 'dir-1',
        angle: edu ? 'वास्तवाची बाजू (Reality Check for Students & Parents)' : `${topic} — सोपी आणि प्रत्यक्ष बाजू`,
        approach: 'Storytelling + Local Classroom Reality',
        concept: edu
          ? 'भारतातील शाळा, ट्युशन्स आणि स्पर्धा परीक्षांवर AI चा नेमका परिणाम काय होईल — भीती न घालता प्रामाणिक विश्लेषण.'
          : `"${topic}" विषयाचा दैनंदिन आयुष्यावर आणि करिअरवर होणारा खरा परिणाम सोप्या उदाहरणांतून दाखवणे.`,
        hook: edu
          ? 'पुढच्या ५ वर्षांत भारतात शिकण्याची पद्धत पूर्णपणे बदलणार आहे — पण शाळा बंद पडणार का?'
          : `${topic} बद्दल सगळे बोलतात, पण खरा बदल कुठे होतोय हे आज थेट पाहूया.`
      },
      {
        id: 'dir-2',
        angle: edu ? 'संधी आणि धोके (Opportunities vs Risks)' : `${topic} — फायदे आणि मर्यादा`,
        approach: 'Balanced Analytical Explainer',
        concept: edu
          ? 'जे विद्यार्थी AI चा वापर स्मार्टपणे करतील ते पुढे जातील, पण फक्त कॉपी-पेस्ट करणारे मागे पडतील — याचा थेट पुरावा.'
          : `${topic} वापरताना कोणती चूक टाळावी आणि स्मार्ट पद्धत कोणती, याचे स्पष्ट उदाहरण.`,
        hook: edu
          ? 'AI शिक्षकांची जागा घेणार नाही — पण AI वापरणारा विद्यार्थी न वापरणाऱ्याच्या पुढे नक्की जाईल.'
          : 'फक्त साधने वापरणे पुरेसे नाही — योग्य पद्धत समजून घेणे महत्त्वाचे आहे.'
      },
      {
        id: 'dir-3',
        angle: edu ? 'सामान्य विद्यार्थ्याची गोष्ट (Relatable Tier-2/3 Journey)' : `${topic} — वैयक्तिक अनुभव`,
        approach: 'Character-Driven Narrative',
        concept: edu
          ? 'पुणे किंवा नाशिकमधील एक सामान्य विद्यार्थी AI ट्यूटरच्या मदतीने इंग्रजी आणि कोडिंग कसे शिकू शकतो याची गोष्ट.'
          : `एका सामान्य क्रिएटर किंवा विद्यार्थ्याच्या नजरेतून "${topic}" ची गोष्ट उलगडून दाखवणे.`,
        hook: edu
          ? 'महागड्या कोचिंगशिवाय गावातील विद्यार्थीही आज टॉप लेव्हलचे शिक्षण घेऊ शकतो — कसे ते पहा.'
          : 'हे तंत्रज्ञान फक्त मोठ्या शहरांसाठी नाही — तुमच्या हातातील फोनवर ते कसे काम करते ते पहा.'
      }
    ];
  }

  if (lang === 'Hindi') {
    return [
      {
        id: 'dir-1',
        angle: edu ? 'भारतीय छात्रों और कोचिंग का नया सच' : `${topic} — आसान और प्रैक्टिकल नज़रिया`,
        approach: 'Storytelling + Grounded Examples',
        concept: edu
          ? 'बिना डर फैलाए यह समझाना कि AI भारत के स्कूलों, कोचिंग और सेल्फ-स्टडी को कैसे बदल रहा है।'
          : `"${topic}" का आम छात्रों और क्रिएटर्स पर क्या असर होगा, इसका सीधा डेमो।`,
        hook: edu
          ? 'अगले 5 साल में पढ़ाई का तरीका बदलने वाला है — लेकिन क्या सच में टीचर की जरूरत खत्म हो जाएगी?'
          : `${topic} को लेकर जो बातें कोई नहीं बताता, आज लाइव टेस्ट करके देखते हैं।`
      },
      {
        id: 'dir-2',
        angle: edu ? 'सही इस्तेमाल बनाम कॉपी-पेस्ट का खतरा' : `${topic} — स्मार्ट तरीका बनाम गलतियाँ`,
        approach: 'Analytical Comparison',
        concept: 'जो छात्र AI से समझकर सीखेंगे वे आगे बढ़ेंगे; रट्टा मारने वालों के लिए यह बड़ा बदलाव है।',
        hook: 'AI आपकी जगह नहीं लेगा, लेकिन AI सही से इस्तेमाल करने वाला व्यक्ति जरूर आगे निकल जाएगा।'
      },
      {
        id: 'dir-3',
        angle: edu ? 'छोटे शहर के छात्र की असली कहानी' : `${topic} — रियल केस स्टडी`,
        approach: 'Relatable Journey',
        concept: 'बिना महँगी फीस के एक छोटे शहर का छात्र अपनी भाषा में AI से कैसे सीख सकता है।',
        hook: 'अब बड़ी कोचिंग के बिना भी हर छात्र के पास पर्सनल मेंटर हो सकता है — आइए देखते हैं कैसे।'
      }
    ];
  }

  return [
    {
      id: 'dir-1',
      angle: edu ? 'The Ground-Reality Shift in Indian Classrooms' : `Practical Reality Check: ${topic}`,
      approach: 'Balanced Storytelling Explainer',
      concept: edu
        ? 'Move past hype and show how AI actually transforms self-study, coaching, and regional-language learning across India.'
        : `Break down "${topic}" with concrete everyday examples tailored to ${creatorVoice?.audience || 'Indian creators & students'}.`,
      hook: edu
        ? 'AI will not shut down schools in India — but it is quietly rewriting how an average student learns after class.'
        : `Everyone is talking about ${topic}, so let us test what actually works in real life.`
    },
    {
      id: 'dir-2',
      angle: edu ? 'Smart Co-Pilot vs Copy-Paste Trap' : `The Hidden Trade-Offs of ${topic}`,
      approach: 'Analytical Case Study',
      concept: 'Compare students who use AI to question and understand concepts vs those who shortcut homework.',
      hook: 'AI will not replace teachers, yet students who learn with AI will outpace those who ignore it.'
    },
    {
      id: 'dir-3',
      angle: edu ? 'Vernacular Access Beyond Tier-1 Cities' : `Built for Regional Creators: ${topic}`,
      approach: 'Human-Centered Narrative',
      concept: 'Show how a student learning in Marathi or Hindi finally gets personalized explanations without expensive tuition.',
      hook: 'For the first time, language and coaching fees do not have to decide how fast you learn.'
    }
  ];
}

export function demoTitles({ creatorVoice, idea, selectedDirection }) {
  const topic = (idea?.topic || 'How AI will change education in India').trim();
  const lang = idea?.language || 'Marathi';
  const edu = isEducationDemoTopic(topic);

  if (lang === 'Marathi') {
    if (edu) {
      return [
        { id: 't-1', category: 'Curiosity', title: 'AI मुळे शिक्षण पूर्णपणे बदलणार का?' },
        { id: 't-2', category: 'Educational', title: 'भारतातील शिक्षणाचं भविष्य AI बदलणार?' },
        { id: 't-3', category: 'Storytelling', title: 'आता शिक्षकांची जागा AI घेणार?' },
        { id: 't-4', category: 'Documentary', title: 'भारतीय शाळा आणि AI: पुढच्या ५ वर्षांत काय घडणार?' },
        { id: 't-5', category: 'Emotional', title: 'गावातील विद्यार्थ्यांसाठी AI वरदान ठरणार का?' },
        { id: 't-6', category: 'Entertaining', title: 'परीक्षा, ट्युशन आणि AI — विद्यार्थ्यांसाठी खरं सत्य!' }
      ];
    }
    if (isAppBuildTopic(topic)) {
      return [
        { id: 't-1', category: 'Curiosity', title: 'कोडिंगशिवाय AI वापरून स्वतःचं अ‍ॅप कसं बनवायचं?' },
        { id: 't-2', category: 'Educational', title: 'फक्त १५ मिनिटांत AI ने अ‍ॅप तयार करा (संपूर्ण मराठी गाइड)' },
        { id: 't-3', category: 'Storytelling', title: 'मी AI च्या मदतीने माझं पहिलं अ‍ॅप बनवलं — अनुभव पहा!' },
        { id: 't-4', category: 'Documentary', title: 'AI ने अ‍ॅप बनवणं खरंच सोपं आहे का? थेट चाचणी' },
        { id: 't-5', category: 'Emotional', title: 'आता प्रत्येक विद्यार्थी स्वतःचं स्टार्टअप अ‍ॅप बनवू शकतो!' },
        { id: 't-6', category: 'Entertaining', title: 'AI ला सांगितलं "माझ्यासाठी अ‍ॅप बनव" — पुढे काय झालं पहा!' }
      ];
    }
    return [
      { id: 't-1', category: 'Curiosity', title: `${topic} मुळे आपलं काम पूर्णपणे बदलणार का?` },
      { id: 't-2', category: 'Educational', title: `${topic}: प्रत्येक क्रिएटरने समजून घ्यावं असं सोपं विश्लेषण` },
      { id: 't-3', category: 'Storytelling', title: `मी ${topic} स्वतः वापरून पाहिलं — काय अनुभव आला?` },
      { id: 't-4', category: 'Documentary', title: `${topic} चं खरं वास्तव: फायदे आणि मर्यादा` },
      { id: 't-5', category: 'Emotional', title: `सामान्य क्रिएटर्ससाठी ${topic} किती मोठी संधी आहे?` },
      { id: 't-6', category: 'Entertaining', title: `${topic} ची संपूर्ण टेस्ट — काहीच लपवलेलं नाही!` }
    ];
  }

  if (lang === 'Hindi') {
    if (edu) {
      return [
        { id: 't-1', category: 'Curiosity', title: 'क्या AI भारत में पढ़ाई का तरीका हमेशा के लिए बदल देगा?' },
        { id: 't-2', category: 'Educational', title: 'भारत में शिक्षा का भविष्य और AI — पूरी सच्चाई' },
        { id: 't-3', category: 'Storytelling', title: 'क्या अब शिक्षकों की जगह AI ले लेगा?' },
        { id: 't-4', category: 'Documentary', title: 'स्कूल, कोचिंग और AI: अगले 5 साल की असली तस्वीर' },
        { id: 't-5', category: 'Emotional', title: 'छोटे शहर के छात्रों के लिए AI कितनी बड़ी उम्मीद है?' },
        { id: 't-6', category: 'Entertaining', title: 'होमवर्क से एग्जाम तक: AI ने पढ़ाई में क्या-क्या बदला?' }
      ];
    }
    return [
      { id: 't-1', category: 'Curiosity', title: `क्या ${topic} सब कुछ बदलने वाला है?` },
      { id: 't-2', category: 'Educational', title: `${topic} को आसान भाषा में समझें (पूरा गाइड)` },
      { id: 't-3', category: 'Storytelling', title: `मैंने 7 दिन ${topic} टेस्ट किया — असली नतीजे` },
      { id: 't-4', category: 'Documentary', title: `${topic} का पूरा सच: फायदे और सीमाएं` },
      { id: 't-5', category: 'Emotional', title: `भारत के क्रिएटर्स के लिए ${topic} क्यों जरूरी है?` },
      { id: 't-6', category: 'Entertaining', title: `${topic} लाइव टेस्ट — जो किसी ने नहीं दिखाया!` }
    ];
  }

  if (edu) {
    return [
      { id: 't-1', category: 'Curiosity', title: 'Will AI Completely Change Education in India?' },
      { id: 't-2', category: 'Educational', title: 'How AI Is Quietly Reshaping Indian Classrooms (2026)' },
      { id: 't-3', category: 'Storytelling', title: 'Will AI Replace Teachers — Or Empower Every Student?' },
      { id: 't-4', category: 'Documentary', title: 'India’s Education Shift: Inside the AI Classroom' },
      { id: 't-5', category: 'Emotional', title: 'How AI Gives Small-Town Students a Fair Shot' },
      { id: 't-6', category: 'Entertaining', title: 'Homework, Coaching & AI: What Actually Changes Next' }
    ];
  }
  return [
    { id: 't-1', category: 'Curiosity', title: `Is ${topic} Changing Everything Faster Than We Think?` },
    { id: 't-2', category: 'Educational', title: `${topic} Explained Clearly (Practical Guide)` },
    { id: 't-3', category: 'Storytelling', title: `I Tested ${topic} for 7 Days — Here Is What Worked` },
    { id: 't-4', category: 'Documentary', title: `The Real Story Behind ${topic}` },
    { id: 't-5', category: 'Emotional', title: `Why ${topic} Matters for Independent Creators` },
    { id: 't-6', category: 'Entertaining', title: `We Stress-Tested ${topic} Live (Honest Results)` }
  ];
}

export function demoPackage({ creatorVoice, idea, selectedDirection, selectedTitle }) {
  const topic = (idea?.topic || 'How AI will change education in India').trim();
  const lang = idea?.language || 'Marathi';
  const title = selectedTitle || 'AI मुळे शिक्षण पूर्णपणे बदलणार का?';
  const angle = selectedDirection?.angle || 'Balanced Reality Check';
  const avoid = creatorVoice?.avoid || 'अतिशयोक्ती / clickbait';

  if (lang === 'Marathi') {
    const scriptSections = {
      hook: `आपण सगळेच विचारतो — "${title}" आज आपण या प्रश्नाचं उत्तर कोणत्याही अफवेवर नाही, तर प्रत्यक्ष उदाहरणावर शोधणार आहोत.`,
      introduction: `नमस्कार मंडळी, मी आरव. आजचा विषय आहे "${topic}" आणि आपला मुख्य कोन आहे: ${angle}. गेल्या काही वर्षांत आपण पाहिलं की इंटरनेटमुळे माहिती मिळाली, पण आता AI मुळे वैयक्तिक मार्गदर्शन मिळायला लागलं आहे.`,
      mainStory: `पूर्वी एखादी संकल्पना समजली नाही तर विद्यार्थी वर्गात विचारायला संकोच करायचे. पण आज मराठीत, हिंदीत किंवा इंग्रजीत AI ट्यूटर तेच गणित किंवा विज्ञान १० वेळा वेगळ्या उदाहरणांतून समजावून सांगू शकतो — तेही न थकता.`,
      examples: `समजा पुण्यातील किंवा साताऱ्यातील एक विद्यार्थी कोडिंग शिकतोय. त्याला एखादा एरर आला, तर AI फक्त उत्तर देत नाही, तर चूक कुठे झाली हे त्याच्या भाषेत समजावून सांगतं. पण इथे एक मोठा धोका आहे — जर आपण विचार न करता फक्त कॉपी-पेस्ट केलं, तर शिकणंच थांबेल.`,
      transitions: `आता महत्त्वाचा प्रश्न: मग शिक्षकांची भूमिका काय राहील? तंत्रज्ञान कितीही पुढे गेलं, तरी विद्यार्थ्याला प्रेरणा देणं, शिस्त लावणं आणि योग्य दिशा दाखवणं हे फक्त माणूस शिक्षकच करू शकतो.`,
      conclusion: `थोडक्यात सांगायचं तर, AI शिक्षण संपवणार नाही — तर जे विद्यार्थी आणि शिक्षक हे साधन स्मार्टपणे वापरतील, त्यांच्यासाठी शिकण्याचा वेग दुपटीने वाढेल.`,
      cta: `तुम्हाला काय वाटतं? AI मुळे अभ्यास सोपा होईल की आळस वाढेल? कमेंटमध्ये तुमचं प्रामाणिक मत नक्की सांगा!`
    };

    return {
      title,
      language: 'Marathi',
      description: `${title}\n\nया व्हिडिओमध्ये आपण "${topic}" या विषयावर (${angle}) सोप्या मराठीत चर्चा केली आहे.\n\nतुम्ही या व्हिडिओत काय पहाल:\n00:00 मुख्य प्रश्न आणि सुरुवात\n00:45 भारतातील सद्यस्थिती\n02:15 मराठी विद्यार्थ्यांसाठी AI कसं उपयुक्त ठरतं?\n04:30 कॉपी-पेस्टचा धोका आणि शिक्षकांची भूमिका\n06:15 निष्कर्ष आणि पुढची दिशा\n\nCreator Voice: ${creatorVoice?.name || 'Aarav Creates'} (साधी, स्पष्ट आणि विश्वासार्ह मराठी)`,
      hooks: [
        scriptSections.hook,
        `पुढच्या ५ वर्षांत भारतात शिकण्याची पद्धत बदलणार आहे — पण "${title}" याचं खरं उत्तर वेगळं आहे.`,
        `महागडी ट्युशन नाही, इंग्रजीची भीती नाही — आता प्रत्येक विद्यार्थ्याकडे स्वतःचा AI मार्गदर्शक असू शकतो.`
      ],
      outline: [
        `१. हुक: "${title}" या प्रश्नाची थेट सुरुवात`,
        `२. संदर्भ: ${angle}`,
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
      cta: scriptSections.cta,
      tags: ['AI in India', 'Marathi Tech', 'Education Future', 'Aarav Creates', 'AI आणि शिक्षण'],
      thumbnailConcept: {
        headline: 'शिक्षण बदलणार?',
        badge: 'AI vs वर्ग',
        visual: 'एका बाजूला पारंपरिक वही-पुस्तक आणि दुसऱ्या बाजूला चमकणारा AI मार्गदर्शक — स्वच्छ गडद पार्श्वभूमीवर मोठा मराठी मजकूर.',
        avoidNote: `शैली नियम: ${avoid} टाळलेले आहे.`
      },
      shorts: [
        {
          title: 'Short 1: AI शिक्षकांची जागा घेणार का?',
          script: `३० सेकंदांत खरं उत्तर: AI तुम्हाला उत्तर देईल, पण विचार करायला फक्त शिक्षकच शिकवतात. म्हणून AI हा मदतनीस आहे, पर्याय नाही.`
        },
        {
          title: 'Short 2: मराठीत शिका काहीही!',
          script: `इंग्रजी कठीण वाटतं म्हणून विषय सोडू नका — योग्य प्रॉम्प्ट वापरून आज तुम्ही कोणताही तांत्रिक विषय मराठीत समजू शकता.`
        }
      ],
      communityPost: `नवीन व्हिडिओ: "${title}"\nतुम्ही तुमच्या अभ्यासात किंवा कामात AI चा वापर कशासाठी करता? कमेंटमध्ये सांगा!`,
      socialCaptions: `एकच कल्पना, आपल्या भाषेत प्रभावी सादरीकरण. "${title}" — पूर्ण व्हिडिओ आता चॅनेलवर पाहता येईल. #MarathiCreator #AIinEducation`,
      scriptSections
    };
  }

  if (lang === 'Hindi') {
    const scriptSections = {
      hook: `हम सबके मन में एक सवाल है — "${title}" आज बिना किसी हाइप के इसका असली जवाब देखते हैं।`,
      introduction: `नमस्ते दोस्तों, मैं आरव हूँ। आज का हमारा विषय है "${topic}" (${angle})। भारत में पढ़ाई का तरीका अब किताबों से आगे बढ़कर पर्सनल AI गाइडेंस तक पहुँच रहा है।`,
      mainStory: `अक्सर छोटे शहरों के छात्र भाषा या महँगी कोचिंग की वजह से पीछे रह जाते थे। लेकिन अब वही कॉन्सेप्ट छात्र अपनी भाषा में, अपने समय के हिसाब से दस बार समझ सकता है।`,
      examples: `मान लीजिए कोई छात्र कोडिंग या साइंस सीख रहा है। अगर वह AI से सिर्फ होमवर्क कॉपी करेगा तो नुकसान होगा, लेकिन अगर वह हर स्टेप पर "क्यों" पूछेगा तो उसकी समझ दोगुनी तेज़ होगी।`,
      transitions: `तो फिर सवाल यह है कि टीचर का रोल क्या बचेगा? सच यह है कि मशीन जानकारी दे सकती है, लेकिन अनुशासन, प्रेरणा और सही रास्ता सिर्फ एक इंसान गुरु ही दिखा सकता है।`,
      conclusion: `आखिर में बात सीधी है — AI पढ़ाई को खत्म नहीं करेगा, बल्कि हर उस छात्र को बराबर मौका देगा जो सीखना चाहता है।`,
      cta: `आपकी क्या राय है? क्या AI से पढ़ाई बेहतर होगी? नीचे कमेंट में बताइए!`
    };
    return {
      title,
      language: 'Hindi',
      description: `${title}\n\nइस वीडियो में हमने "${topic}" (${angle}) को सरल हिंदी में समझाया है।\n\n00:00 मुख्य सवाल\n00:45 भारत में पढ़ाई की असली स्थिति\n02:15 AI का सही इस्तेमाल कैसे करें\n04:30 टीचर्स की भूमिका\n06:15 निष्कर्ष`,
      hooks: [scriptSections.hook, `क्या महँगी कोचिंग के दिन खत्म होने वाले हैं? "${title}" पर एक ईमानदार नज़र।`],
      outline: ['1. हुक', '2. संदर्भ', '3. लाइव उदाहरण', '4. सावधानियाँ', '5. निष्कर्ष और CTA'],
      talkingPoints: ['रट्टा सिस्टम से कॉन्सेप्ट लर्निंग', 'हिंदी और क्षेत्रीय भाषाओं में आसान सीख', 'टीचर की भूमिका'],
      cta: scriptSections.cta,
      tags: ['AI Education India', 'Hindi Tech', 'Students AI', 'Aarav Creates'],
      thumbnailConcept: {
        headline: 'पढ़ाई बदलेगी?',
        badge: 'AI का सच',
        visual: 'एक तरफ क्लासरूम नोटबुक, दूसरी तरफ साफ AI इंटरफ़ेस और बड़ा हिंदी टेक्स्ट।',
        avoidNote: `Brand check: ${avoid} से मुक्त`
      },
      shorts: [
        { title: 'Short 1: AI से पढ़ाई कैसे करें?', script: 'AI से सिर्फ जवाब कॉपी मत करो — उसे अपना ट्यूटर बनाओ और हर स्टेप पर "क्यों" पूछो।' }
      ],
      communityPost: `नया वीडियो लाइव है: "${title}" — आपका सबसे बड़ा सवाल क्या है?`,
      socialCaptions: `"${title}" — सरल भाषा और असली उदाहरणों के साथ नया वीडियो अब लाइव है। #HindiCreator #AI`,
      scriptSections
    };
  }

  const scriptSections = {
    hook: `Everyone is asking the same question: "${title}" Let us skip the hype and look at what is actually happening in Indian classrooms.`,
    introduction: `Hey, I am Aarav. Today we are exploring "${topic}" through the lens of ${angle}. For decades, quality mentorship in India depended on city, coaching fees, and fluent English.`,
    mainStory: `Now, a student sitting anywhere can ask an AI tutor to break down physics, coding, or economics in Marathi, Hindi, or English until it truly clicks — without fear of judgment.`,
    examples: `Take a first-year student debugging code at midnight. When AI explains why the logic failed in plain everyday language, learning accelerates. The trap, of course, is outsourcing thinking altogether.`,
    transitions: `Which brings us to teachers. Information is cheap now, but mentorship, curiosity, and human accountability matter more than ever.`,
    conclusion: `AI will not replace real education in India — it will widen access for anyone willing to stay curious and do the work.`,
    cta: `Do you use AI to understand concepts or just finish assignments faster? Tell me honestly in the comments.`
  };

  return {
    title,
    language: 'English',
    description: `${title}\n\nIn this video, we break down "${topic}" (${angle}) with practical examples for students and creators across India.\n\nChapters:\n00:00 The Big Question\n00:45 Beyond Tier-1 Coaching\n02:15 Smart Learning vs Shortcut Trap\n04:30 Why Teachers Matter More\n06:15 Honest Takeaway`,
    hooks: [scriptSections.hook, `Language and coaching fees used to decide who got ahead — "${title}" changes that equation.`],
    outline: ['1. Hook & Question', '2. Ground Reality in India', '3. Real Student Example', '4. Copy-Paste Trap vs Mentorship', '5. Conclusion & CTA'],
    talkingPoints: ['Regional language accessibility', 'Active questioning vs copy-paste', 'Evolving role of teachers'],
    cta: scriptSections.cta,
    tags: ['AI in India', 'Education Future', 'Indian Creators', 'Aarav Creates'],
    thumbnailConcept: {
      headline: 'NEW CLASSROOM?',
      badge: 'AI IN INDIA',
      visual: 'Clean split frame: notebook & pen on left, minimal AI interface on right, bold 2-word headline.',
      avoidNote: `Voice guardrail: Avoided ${avoid}`
    },
    shorts: [
      { title: 'Short 1: Use AI Like a Tutor, Not a Shortcut', script: 'Never ask AI to just write your answer. Ask it to quiz you on why the answer works.' }
    ],
    communityPost: `New video out: "${title}" — how do you use AI for learning?`,
    socialCaptions: `One idea, built across Marathi, Hindi & English. Watch "${title}" now. #StayCut #CreatorOS`,
    scriptSections
  };
}

export function demoAdapt({ creatorVoice, sourceLanguage, targetLanguage, content, paragraphIndex }) {
  const txt = (content || '').trim();
  const edu = txt.includes('शिक्षण') || txt.includes('शिक्षक') || txt.toLowerCase().includes('education') || txt.toLowerCase().includes('classroom') || txt.includes('पढ़ाई');

  // Natural cultural adaptations for the star demo script when Marathi <-> Hindi <-> English
  if (paragraphIndex === undefined || paragraphIndex === null) {
    if (targetLanguage === 'Hindi') {
      return {
        adaptedText: edu
          ? `हम सबके मन में एक ही सवाल है — क्या AI भारत में पढ़ाई का तरीका हमेशा के लिए बदल देगा? आज हम इसका जवाब किसी अफवाह से नहीं, बल्कि असली उदाहरणों से समझेंगे।\n\nपहले अगर क्लास में कोई बात समझ नहीं आती थी, तो छात्र झिझक की वजह से पूछ नहीं पाते थे। लेकिन आज वही कॉन्सेप्ट अपनी भाषा में दस बार अलग-अलग उदाहरणों के साथ समझा जा सकता है।\n\nध्यान रखने वाली बात बस इतनी है: अगर हम सिर्फ कॉपी-पेस्ट करेंगे तो सीखना रुक जाएगा, लेकिन अगर AI को एक स्मार्ट साथी बनाएंगे तो पढ़ाई दोगुनी तेज़ होगी।\n\nमशीन जानकारी दे सकती है, पर सही दिशा और हौसला सिर्फ एक शिक्षक ही दे सकता है। आपकी क्या राय है? कमेंट में जरूर बताएं!`
          : `[स्वाभाविक हिंदी रूपांतरण — ${sourceLanguage} से]\n\n${txt}\n\n(सांस्कृतिक संदर्भ, सरल बोलचाल की शब्दावली और क्रिएटर की आवाज़ के साथ अनुकूलित।)`,
        culturalNotes: [
          'Preserved conversational mentor tone ("हम सबके मन में एक सवाल है") instead of stiff literal translation.',
          'Adapted Marathi regional phrasing ("संकोच करायचे") into natural Hindi ("झिझक की वजह से").',
          'Kept the human-teacher closing emphasis intact.'
        ]
      };
    }
    if (targetLanguage === 'English') {
      return {
        adaptedText: edu
          ? `Everyone is asking the same question: Will AI completely change how India learns? Today let us skip the hype and look at real everyday classrooms.\n\nFor years, students hesitated to raise their hand when a concept did not click the first time. Today, an AI tutor can walk through that exact problem ten different ways in your own language — patiently and without judgment.\n\nThe real catch is simple: copy-pasting answers kills curiosity, while using AI to question and test yourself doubles how fast you learn.\n\nTechnology can deliver information, yet only a real teacher builds discipline, confidence, and direction. What is your honest take? Drop it in the comments.`
          : `[Natural English Adaptation from ${sourceLanguage}]\n\n${txt}\n\n(Adapted for flow, clarity, and natural storytelling cadence while keeping your Creator Voice intact.)`,
        culturalNotes: [
          'Transformed Marathi rhetorical pacing into crisp, natural English storytelling.',
          'Replaced literal phrasing with idiomatic flow ("when a concept did not click").',
          'Retained creator warmth and balanced perspective.'
        ]
      };
    }
    if (targetLanguage === 'Marathi') {
      return {
        adaptedText: edu
          ? `आपण सगळेच विचारतो — AI मुळे शिक्षण पूर्णपणे बदलणार का? आज आपण या प्रश्नाचं उत्तर कोणत्याही अफवेवर नाही, तर प्रत्यक्ष उदाहरणावर शोधणार आहोत.\n\nपूर्वी एखादी संकल्पना समजली नाही तर विद्यार्थी वर्गात विचारायला संकोच करायचे. पण आता आपल्या मातृभाषेत तेच उदाहरण १० वेळा शांतपणे समजून घेता येतं.\n\nफक्त एक गोष्ट लक्षात ठेवली पाहिजे: विचार न करता कॉपी-पेस्ट केलं तर शिकणंच थांबेल; पण योग्य प्रश्न विचारले तर शिकण्याचा वेग दुपटीने वाढेल.\n\nतंत्रज्ञान माहिती देऊ शकतं, पण शिस्त आणि योग्य दिशा फक्त शिक्षकच देऊ शकतात. तुमचं मत कमेंटमध्ये नक्की सांगा!`
          : `[नैसर्गिक मराठी रूपांतरण — ${sourceLanguage} मधून]\n\n${txt}\n\n(स्थानिक म्हणी, सोपी भाषा आणि क्रिएटरच्या शैलीनुसार तयार केलेले.)`,
        culturalNotes: [
          'Used warm, everyday Marathi expressions ("आपण सगळेच विचारतो", "संकोच करायचे") rather than textbook translation.',
          'Maintained conversational rhythm suitable for spoken YouTube narration.'
        ]
      };
    }
  }

  // Paragraph-level adaptation
  return {
    adaptedText: `[${targetLanguage} natural adaptation · Voice: ${creatorVoice?.name || 'Creator'}]\n${txt}`,
    culturalNotes: [`Adapted paragraph ${Number(paragraphIndex) + 1} from ${sourceLanguage} to ${targetLanguage} preserving tone and idioms.`]
  };
}

export function demoImproveSection({ creatorVoice, language, sectionName, text, goal }) {
  const clean = (text || '').trim();
  const prefix =
    language === 'Marathi'
      ? goal === 'hook'
        ? 'थेट मुद्द्यावर (मजबूत सुरुवात): '
        : 'अधिक स्पष्ट आणि प्रवाही मराठी: '
      : language === 'Hindi'
      ? goal === 'hook'
        ? 'सीधा और असरदार हुक: '
        : 'सरल और स्पष्ट हिंदी: '
      : goal === 'hook'
      ? 'Sharper opening: '
      : 'Refined flow: ';

  return {
    improvedText: `${prefix}${clean.replace(/hey guys welcome back!?/i, '').trim()}`,
    note: `Aligned ${sectionName} with ${creatorVoice?.name || 'Creator Voice'} (${goal || 'clarity'}).`
  };
}
