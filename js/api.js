/* ==========================================================================
   StayCut — Backend Orchestrator Client + Safe Static/Offline Demo Fallback
   Never crashes on non-JSON or static hosting; uses /api/* when Express is active.
   ========================================================================== */

window.StayCutAPI = (function () {
  let status = { geminiConfigured: false, mode: 'demo', model: 'StayCut Demo Engine' };

  function updateStatusBadge() {
    const pill = document.getElementById('engine-status-pill');
    const txt = document.getElementById('engine-status-text');
    if (!pill || !txt) return;
    if (status.mode === 'gemini') {
      pill.classList.add('live');
      txt.textContent = 'GEMINI LIVE';
      pill.title = `Connected to ${status.model}`;
    } else {
      pill.classList.remove('live');
      txt.textContent = 'DEMO MODE';
      pill.title = 'Running Marathi/Hindi/English Demo Engine';
    }
  }

  async function checkHealth() {
    try {
      const res = await fetch('/api/health');
      const raw = await res.text();
      if (res.ok && raw) {
        status = JSON.parse(raw);
      }
    } catch {
      status = { geminiConfigured: false, mode: 'demo', model: 'Client Demo Fallback' };
    }
    updateStatusBadge();
    return status;
  }

  /* ----- Client-Side Safe Fallback (if Express API is unavailable) ----- */
  function isAppTopic(t = '') {
    const s = t.toLowerCase();
    return s.includes('app') || s.includes('अ‍ॅप') || s.includes('build');
  }

  function clientFallback(endpoint, p) {
    const lang = p.idea?.language || p.language || p.targetLanguage || 'Marathi';
    const topic = (p.idea?.topic || 'How to make an app using AI').trim();

    if (endpoint.includes('directions')) {
      return {
        ok: true,
        mode: 'demo',
        notice: 'Demo Mode: Generated creative directions.',
        data: [
          {
            id: 'dir-1',
            angle: lang === 'Marathi' ? `${topic} — सोपा स्टेप-बाय-स्टेप डेमो` : `Practical Guide: ${topic}`,
            approach: 'Live Walkthrough',
            concept: lang === 'Marathi'
              ? `"${topic}" अगदी शून्यातून सोप्या भाषेत करून दाखवणे.`
              : `Step-by-step walkthrough of "${topic}" with real examples.`,
            hook: lang === 'Marathi'
              ? 'कोडिंग न येताही आज तुम्ही स्वतःचं अ‍ॅप बनवू शकता — पहा कसं!'
              : 'Here is how to go from idea to working app in minutes.'
          },
          {
            id: 'dir-2',
            angle: lang === 'Marathi' ? 'खर्च आणि वेळेची बचत' : 'Time & Cost Saver',
            approach: 'Problem -> Solution',
            concept: lang === 'Marathi' ? 'महागड्या डेव्हलपर्सशिवाय प्रोटोटाइप कसा तयार करायचा.' : 'Build a prototype without expensive agency fees.',
            hook: lang === 'Marathi' ? 'फक्त १५ मिनिटांत तुमची कल्पना अ‍ॅपमध्ये बदला.' : 'Turn your concept into a working prototype today.'
          },
          {
            id: 'dir-3',
            angle: lang === 'Marathi' ? 'सामान्य चुका आणि मर्यादा' : 'Honest Trade-Offs',
            approach: 'Reality Check',
            concept: lang === 'Marathi' ? 'AI अ‍ॅप बनवताना कोणती काळजी घ्यावी.' : 'What works and what still needs human review.',
            hook: lang === 'Marathi' ? 'फक्त प्रॉम्प्ट देऊन अ‍ॅप बनतं का? खरं सत्य पहा.' : 'Can AI really build an app from one prompt?'
          }
        ]
      };
    }

    if (endpoint.includes('titles')) {
      if (lang === 'Marathi') {
        const titles = isAppTopic(topic)
          ? [
              { id: 't-1', category: 'Curiosity', title: 'कोडिंगशिवाय AI वापरून स्वतःचं अ‍ॅप कसं बनवायचं?' },
              { id: 't-2', category: 'Educational', title: 'फक्त १५ मिनिटांत AI ने अ‍ॅप तयार करा (संपूर्ण मराठी गाइड)' },
              { id: 't-3', category: 'Storytelling', title: 'मी AI च्या मदतीने माझं पहिलं अ‍ॅप बनवलं — अनुभव पहा!' },
              { id: 't-4', category: 'Documentary', title: 'AI ने अ‍ॅप बनवणं खरंच सोपं आहे का? थेट चाचणी' },
              { id: 't-5', category: 'Emotional', title: 'आता प्रत्येक विद्यार्थी स्वतःचं स्टार्टअप अ‍ॅप बनवू शकतो!' },
              { id: 't-6', category: 'Entertaining', title: 'AI ला सांगितलं "माझ्यासाठी अ‍ॅप बनव" — पुढे काय झालं पहा!' }
            ]
          : [
              { id: 't-1', category: 'Curiosity', title: `${topic} — हे खरंच इतकं सोपं आहे का?` },
              { id: 't-2', category: 'Educational', title: `${topic}: संपूर्ण मराठी मार्गदर्शन` },
              { id: 't-3', category: 'Storytelling', title: `मी ${topic} स्वतः करून पाहिलं — पहा काय झालं!` },
              { id: 't-4', category: 'Documentary', title: `${topic} चं खरं वास्तव (फायदे आणि मर्यादा)` },
              { id: 't-5', category: 'Emotional', title: `सामान्य क्रिएटर्ससाठी ${topic} का महत्त्वाचं आहे?` },
              { id: 't-6', category: 'Entertaining', title: `${topic} लाइव्ह टेस्ट — संपूर्ण अनुभव!` }
            ];
        return { ok: true, mode: 'demo', notice: 'Demo Mode: Marathi titles generated.', data: titles };
      }
      if (lang === 'Hindi') {
        return {
          ok: true, mode: 'demo', notice: 'Demo Mode: Hindi titles generated.',
          data: [
            { id: 't-1', category: 'Curiosity', title: `बिना कोडिंग AI से अपना ऐप कैसे बनाएं?` },
            { id: 't-2', category: 'Educational', title: `${topic}: आसान स्टेप-बाय-स्टेप हिंदी गाइड` },
            { id: 't-3', category: 'Storytelling', title: `मैंने AI की मदद से अपना पहला ऐप बनाया — असली अनुभव` },
            { id: 't-4', category: 'Documentary', title: `क्या AI सच में पूरा ऐप बना सकता है? लाइव टेस्ट` },
            { id: 't-5', category: 'Emotional', title: `हर छात्र अब अपना खुद का ऐप बना सकता है!` },
            { id: 't-6', category: 'Entertaining', title: `AI से बनवाया एक पूरा ऐप — देखिए क्या कमाल हुआ!` }
          ]
        };
      }
      return {
        ok: true, mode: 'demo', notice: 'Demo Mode: English titles generated.',
        data: [
          { id: 't-1', category: 'Curiosity', title: `How to Build a Real App Using AI (No Guesswork)` },
          { id: 't-2', category: 'Educational', title: `${topic}: Step-by-Step Practical Guide` },
          { id: 't-3', category: 'Storytelling', title: `I Built My First App With AI — Here Is What Worked` },
          { id: 't-4', category: 'Documentary', title: `Can AI Really Build an App End-to-End?` },
          { id: 't-5', category: 'Emotional', title: `Why Anyone Can Launch an App Idea Today` },
          { id: 't-6', category: 'Entertaining', title: `Prompt to Working App in 15 Minutes (Live Test)` }
        ]
      };
    }

    if (endpoint.includes('generate-package')) {
      const title = p.selectedTitle || topic;
      const hook = lang === 'Marathi'
        ? `आपण सगळेच विचारतो — "${title}" आज आपण हे प्रत्यक्ष करून पाहणार आहोत.`
        : lang === 'Hindi'
        ? `आज हम लाइव देखेंगे — "${title}" बिना किसी उलझन के।`
        : `Everyone asks "${title}" — today let us build it step by step.`;
      const intro = lang === 'Marathi'
        ? `नमस्कार मंडळी, मी आरव. आजचा विषय आहे "${topic}". पूर्वी अ‍ॅप बनवायचं म्हणजे महिने लागायचे, पण आता AI मुळे तुम्ही तुमची कल्पना थेट अ‍ॅपमध्ये बदलू शकता.`
        : lang === 'Hindi'
        ? `नमस्ते दोस्तों, आज हम "${topic}" को स्टेप-बाय-स्टेप आसान भाषा में समझेंगे।`
        : `Hey, I am Aarav. Today we are turning "${topic}" into a real working product.`;
      return {
        ok: true,
        mode: 'demo',
        notice: 'Demo Mode: Connected package generated.',
        data: {
          title,
          language: lang,
          description: `${title}\n\n${intro}\n\n00:00 सुरुवात आणि मुख्य कल्पना\n01:30 AI ला योग्य सूचना कशा द्यायच्या?\n04:00 थेट अ‍ॅप डेमो\n06:30 निष्कर्ष`,
          hooks: [hook, `${topic} — फक्त १५ मिनिटांत पहिली झलक पहा.`],
          outline: ['1. Hook', '2. Problem & Idea', '3. Live AI Build', '4. Testing & CTA'],
          talkingPoints: ['Clear prompt structure', 'Testing edge cases', 'Publishing fast'],
          cta: lang === 'Marathi' ? 'तुम्हाला कोणतं अ‍ॅप बनवायचं आहे? कमेंटमध्ये नक्की सांगा!' : 'What app do you want to build next? Comment below!',
          tags: ['AI App Builder', 'StayCut', lang, 'Aarav Creates'],
          thumbnailConcept: {
            headline: lang === 'Marathi' ? '१५ मिनिटांत अ‍ॅप!' : 'APP WITH AI',
            badge: 'NO CODE',
            visual: 'Clean app preview on screen + bold 2-3 word headline.',
            avoidNote: 'No clickbait clutter'
          },
          shorts: [
            { title: lang === 'Marathi' ? 'Short: ३० सेकंदांत AI अ‍ॅप आयडिया' : 'Short: Idea to App in 30s', script: hook }
          ],
          communityPost: `${title} — नवीन व्हिडिओ लवकरच येत आहे!`,
          socialCaptions: `${title} #StayCut #AICreator`,
          scriptSections: {
            hook,
            introduction: intro,
            mainStory: lang === 'Marathi'
              ? 'सगळ्यात आधी आपली कल्पना स्पष्ट शब्दांत मांडावी लागते — अ‍ॅप कोणासाठी आहे आणि त्यात काय काम होणार आहे. त्यानंतर AI टूलला टप्प्याटप्प्याने स्क्रीन आणि बटणे तयार करायला सांगायचं.'
              : 'Start by writing a crystal-clear product goal, then build one screen at a time.',
            examples: lang === 'Marathi'
              ? 'उदाहरणार्थ, जर तुम्हाला विद्यार्थ्यांसाठी अभ्यासाचं अ‍ॅप हवं असेल, तर आधी लॉगिन, मग नोट्स आणि मग क्विझ असे छोटे भाग बनवा.'
              : 'For example, start with one core user flow before adding extra features.',
            transitions: '',
            conclusion: lang === 'Marathi'
              ? 'थोडक्यात सांगायचं तर, AI तुमचा वेग वाढवतो — पण योग्य दिशा तुमचीच असते!'
              : 'AI accelerates the build, while your clarity guides the product.',
            cta: lang === 'Marathi' ? 'तुम्हाला कोणतं अ‍ॅप बनवायचं आहे? कमेंटमध्ये सांगा!' : 'Tell me what you want to build in the comments!'
          }
        }
      };
    }

    if (endpoint.includes('adapt')) {
      const tgt = p.targetLanguage || 'Hindi';
      return {
        ok: true,
        mode: 'demo',
        data: {
          adaptedText: tgt === 'Hindi'
            ? `हम सब सोचते हैं — बिना कोडिंग AI से अपना ऐप कैसे बनाएं? आज हम इसे बिल्कुल आसान तरीके से लाइव करके देखेंगे।\n\nसबसे पहले अपनी आइडिया को साफ शब्दों में लिखें, फिर एक-एक स्क्रीन बनवाएं। सही गाइडेंस के साथ कोई भी छात्र अपना पहला ऐप लॉन्च कर सकता है!`
            : tgt === 'English'
            ? `Everyone wonders: How do you actually build an app using AI without getting stuck? Today let us walk through it step by step.\n\nStart by defining one clear problem, then build screen by screen. With the right structure, any creator or student can ship a real prototype.`
            : `आपण सगळेच विचारतो — कोडिंगशिवाय AI वापरून स्वतःचं अ‍ॅप कसं बनवायचं? आज आपण हे अगदी सोप्या पद्धतीने थेट पाहणार आहोत.`,
          culturalNotes: [`Naturally adapted from ${p.sourceLanguage || 'Marathi'} to ${tgt} preserving conversational tone.`]
        }
      };
    }

    return {
      ok: true,
      mode: 'demo',
      data: {
        improvedText: (lang === 'Marathi' ? 'प्रभावी सुरुवात: ' : 'Sharper hook: ') + (p.text || ''),
        note: 'Polished for clarity and spoken delivery.'
      }
    };
  }

  async function post(url, payload) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const raw = await res.text();
      if (!res.ok || !raw) {
        return clientFallback(url, payload);
      }
      const json = JSON.parse(raw);
      if (!json.ok) {
        return clientFallback(url, payload);
      }
      if (json.mode) {
        status.mode = json.mode;
        updateStatusBadge();
      }
      return json;
    } catch {
      status.mode = 'demo';
      updateStatusBadge();
      return clientFallback(url, payload);
    }
  }

  return {
    getStatus: () => status,
    checkHealth,
    directions: (payload) => post('/api/workflow/directions', payload),
    titles: (payload) => post('/api/workflow/titles', payload),
    generatePackage: (payload) => post('/api/workflow/generate-package', payload),
    adapt: (payload) => post('/api/workflow/adapt', payload),
    improveSection: (payload) => post('/api/studio/improve', payload)
  };
})();
