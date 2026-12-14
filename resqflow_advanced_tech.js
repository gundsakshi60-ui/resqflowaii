/* ResQFlow AI — Advanced Real-World Tech + Indian Language Selector + Live Camera AI (COCO-SSD) */
(function () {
  if (window.__resqAdvancedLoaded) return;
  window.__resqAdvancedLoaded = true;

  const I18N = {
    en: {
      nav: {
        twin: 'Live Twin', map: 'Multi-Map', dispatch: 'Dispatch', sumo: 'SUMO & Network',
        analytics: 'Analytics', ablation: 'Ablation', safety: 'Safety', audit: 'SQLite Audit', settings: 'Tools & Settings'
      },
      settingsTitle: 'AI, Safety & Location Settings',
      langLabel: 'Dashboard & Voice AI Language (India)',
      applyBtn: 'Apply Live Settings',
      labBtn: '⚡ Advanced Tech Lab',
      labTitle: 'ResQFlow Real-Tech Lab',
      xaiTitle: '1. XAI Decision & CO₂ Telemetry',
      co2Label: 'CO₂ Saved',
      fuelLabel: 'Idle Fuel Saved',
      xaiLabel: 'I11 XAI Attribution:',
      sirenTitle: '2. Acoustic Siren AI (Web Audio FFT)',
      micBtn: 'Start Live Mic',
      sweepBtn: 'Simulate Siren Sweep',
      osrmTitle: '3. Real OSRM City Street Routing',
      osrmDesc: 'Queries live OpenStreetMap/OSRM street route (Navi Mumbai Hospital Corridor):',
      osrmBtn: 'Fetch Real Ambulance Route',
      cvTitle: '4. Live Camera AI (COCO-SSD)',
      camBtn: '📹 Traffic CCTV Demo',
      vidBtn: '🎞️ Load Traffic Video',
      voiceBtn: '🔊 Speak Alert',
      speechLang: 'en-IN',
      alertMsg: 'Emergency ambulance green wave active. Corridor cleared ahead.'
    },
    hi: {
      nav: {
        twin: 'लाइव ट्विन', map: 'मल्टी-मैप', dispatch: 'डिस्पैच', sumo: 'SUMO और नेटवर्क',
        analytics: 'एनालिटिक्स', ablation: 'एब्लेशन', safety: 'सुरक्षा', audit: 'SQLite ऑडिट', settings: 'टूल्स और सेटिंग्स'
      },
      settingsTitle: 'AI, सुरक्षा और स्थान सेटिंग्स',
      langLabel: 'डैशबोर्ड और वॉइस AI भाषा (भारत)',
      applyBtn: 'लाइव सेटिंग्स लागू करें',
      labBtn: '⚡ एडवांस टेक लैब',
      labTitle: 'ResQFlow रियल-टेक लैब',
      xaiTitle: '1. XAI निर्णय और CO₂ टेलीमेट्री',
      co2Label: 'CO₂ बचत',
      fuelLabel: 'ईंधन बचत',
      xaiLabel: 'I11 XAI कारण विश्लेषण:',
      sirenTitle: '2. सायरन ध्वनि AI (Web Audio FFT)',
      micBtn: 'लाइव माइक चालू करें',
      sweepBtn: 'सायरन टेस्ट चलाएं',
      osrmTitle: '3. असली OSRM सड़क रूटिंग',
      osrmDesc: 'लाइव OpenStreetMap/OSRM अस्पताल मार्ग (नवी मुंबई):',
      osrmBtn: 'असली एम्बुलेंस रूट देखें',
      cvTitle: '4. लाइव कैमरा AI (COCO-SSD)',
      camBtn: '📷 वेबकैम AI शुरू करें',
      vidBtn: '🎞️ ट्रैफिक वीडियो चुनें',
      voiceBtn: '🔊 हिंदी अलर्ट सुनें',
      speechLang: 'hi-IN',
      alertMsg: 'आपातकालीन एम्बुलेंस ग्रीन वे सक्रिय है। आगे का मार्ग साफ किया गया है।'
    },
    mr: {
      nav: {
        twin: 'लाइव्ह ट्विन', map: 'मल्टी-मॅप', dispatch: 'डिस्पॅच', sumo: 'SUMO आणि नेटवर्क',
        analytics: 'विश्लेषण', ablation: 'अ‍ॅब्लेशन', safety: 'सुरक्षा', audit: 'SQLite ऑडिट', settings: 'टूल्स आणि सेटिंग्ज'
      },
      settingsTitle: 'AI, सुरक्षा आणि स्थान सेटिंग्ज',
      langLabel: 'डॅशबोर्ड आणि व्हॉइस AI भाषा (भारत)',
      applyBtn: 'लाइव्ह सेटिंग्ज लागू करा',
      labBtn: '⚡ प्रगत टेक लॅब',
      labTitle: 'ResQFlow रिअल-टेक लॅब',
      xaiTitle: '1. XAI निर्णय आणि CO₂ बचत',
      co2Label: 'CO₂ बचत',
      fuelLabel: 'इंधन बचत',
      xaiLabel: 'I11 XAI निर्णय घटक:',
      sirenTitle: '2. सायरन ध्वनी AI (Web Audio FFT)',
      micBtn: 'लाइव्ह माइक सुरू करा',
      sweepBtn: 'सायरन चाचणी घ्या',
      osrmTitle: '3. प्रत्यक्ष OSRM रस्ता मार्ग',
      osrmDesc: 'लाइव्ह OpenStreetMap/OSRM रुग्णालय मार्ग (नवी मुंबई):',
      osrmBtn: 'प्रत्यक्ष रुग्णवाहिका मार्ग पहा',
      cvTitle: '4. लाइव्ह कॅमेरा AI (COCO-SSD)',
      camBtn: '📷 वेबकॅम AI सुरू करा',
      vidBtn: '🎞️ ट्रॅफिक व्हिडिओ निवडा',
      voiceBtn: '🔊 मराठी सूचना ऐका',
      speechLang: 'mr-IN',
      alertMsg: 'आपत्कालीन रुग्णवाहिका ग्रीन वे सुरू आहे. पुढील मार्ग रिकामा केला आहे.'
    },
    ta: {
      nav: {
        twin: 'நேரலை ட்வின்', map: 'வரைபடம்', dispatch: 'அனுப்புதல்', sumo: 'SUMO & நெட்வொர்க்',
        analytics: 'பகுப்பாய்வு', ablation: 'ஒப்பீடு', safety: 'பாதுகாப்பு', audit: 'SQLite தணிக்கை', settings: 'அமைப்புகள்'
      },
      settingsTitle: 'AI, பாதுகாப்பு & இட அமைப்புகள்',
      langLabel: 'டாஷ்போர்டு & குரல் AI மொழி (இந்தியா)',
      applyBtn: 'அமைப்புகளைப் பயன்படுத்து',
      labBtn: '⚡ மேம்பட்ட டெக் ஆய்வகம்',
      labTitle: 'ResQFlow ரியல்-டெக் ஆய்வகம்',
      xaiTitle: '1. XAI முடிவு & CO₂ சேமிப்பு',
      co2Label: 'CO₂ சேமிப்பு',
      fuelLabel: 'எரிபொருள் சேமிப்பு',
      xaiLabel: 'I11 XAI காரணங்கள்:',
      sirenTitle: '2. சைரன் ஒலி AI (Web Audio FFT)',
      micBtn: 'நேரலை மைக் இயக்கு',
      sweepBtn: 'சைரன் சோதனை',
      osrmTitle: '3. நேரடி OSRM சாலை வழித்தடம்',
      osrmDesc: 'நேரடி OpenStreetMap/OSRM மருத்துவமனை வழி:',
      osrmBtn: 'ஆம்புலன்ஸ் வழி காண்க',
      cvTitle: '4. நேரலை கேமரா AI (COCO-SSD)',
      camBtn: '📷 வெப்கேம் AI',
      vidBtn: '🎞️ வீடியோ தேர்வு',
      voiceBtn: '🔊 தமிழ் எச்சரிக்கை',
      speechLang: 'ta-IN',
      alertMsg: 'அவசர ஆம்புலன்ஸ் பசுமை வழித்தடம் செயல்படுகிறது.'
    },
    te: {
      nav: {
        twin: 'లైవ్ ట్విన్', map: 'మల్టీ-మ్యాప్', dispatch: 'డిస్పాచ్', sumo: 'SUMO & నెట్‌వర్క్',
        analytics: 'అనలిటిక్స్', ablation: 'అబ్లేషన్', safety: 'భద్రత', audit: 'SQLite ఆడిట్', settings: 'సెట్టింగ్‌లు'
      },
      settingsTitle: 'AI, భద్రత & స్థాన సెట్టింగ్‌లు',
      langLabel: 'డ్యాష్‌బోర్డ్ & వాయిస్ AI భాష (భారతదేశం)',
      applyBtn: 'లైవ్ సెట్టింగ్‌లను వర్తింపజేయండి',
      labBtn: '⚡ అడ్వాన్స్‌డ్ టెక్ ల్యాబ్',
      labTitle: 'ResQFlow రియల్-టెక్ ల్యాబ్',
      xaiTitle: '1. XAI నిర్ణయం & CO₂ ఆదా',
      co2Label: 'CO₂ ఆదా',
      fuelLabel: 'ఇంధన ఆదా',
      xaiLabel: 'I11 XAI కారణాలు:',
      sirenTitle: '2. సైరన్ సౌండ్ AI (Web Audio FFT)',
      micBtn: 'లైవ్ మైక్ ఆన్ చేయండి',
      sweepBtn: 'సైరన్ టెస్ట్ చేయండి',
      osrmTitle: '3. రియల్ OSRM రోడ్ రూటింగ్',
      osrmDesc: 'లైవ్ OpenStreetMap/OSRM ఆసుపత్రి మార్గం:',
      osrmBtn: 'అంబులెన్స్ రూట్ చూడండి',
      cvTitle: '4. లైవ్ కెమెరా AI (COCO-SSD)',
      camBtn: '📷 వెబ్‌క్యామ్ AI',
      vidBtn: '🎞️ వీడియో ఎంచుకోండి',
      voiceBtn: '🔊 తెలుగు అలర్ట్',
      speechLang: 'te-IN',
      alertMsg: 'అత్యవసర అంబులెన్స్ గ్రీన్ వే యాక్టివ్‌గా ఉంది.'
    },
    bn: {
      nav: {
        twin: 'লাইভ টুইন', map: 'মাল্টি-ম্যাপ', dispatch: 'ডিসপ্যাচ', sumo: 'SUMO ও নেটওয়ার্ক',
        analytics: 'অ্যানালিটিক্স', ablation: 'অ্যাবলেশন', safety: 'নিরাপত্তা', audit: 'SQLite অডিট', settings: 'সেটিংস'
      },
      settingsTitle: 'AI, নিরাপত্তা ও অবস্থান সেটিংস',
      langLabel: 'ড্যাশবোর্ড ও ভয়েস AI ভাষা (ভারত)',
      applyBtn: 'লাইভ সেটিংস প্রয়োগ করুন',
      labBtn: '⚡ অ্যাডভান্সড টেক ল্যাব',
      labTitle: 'ResQFlow রিয়েল-টেক ল্যাব',
      xaiTitle: '1. XAI সিদ্ধান্ত ও CO₂ সাশ্রয়',
      co2Label: 'CO₂ সাশ্রয়',
      fuelLabel: 'জ্বালানি সাশ্রয়',
      xaiLabel: 'I11 XAI বিশ্লেষণ:',
      sirenTitle: '2. সাইরেন সাউন্ড AI (Web Audio FFT)',
      micBtn: 'লাইভ মাইক চালু করুন',
      sweepBtn: 'সাইরেন টেস্ট করুন',
      osrmTitle: '3. রিয়েল OSRM রোড রাউটিং',
      osrmDesc: 'লাইভ OpenStreetMap/OSRM হাসপাতাল রুট:',
      osrmBtn: 'অ্যাম্বুলেন্স রুট দেখুন',
      cvTitle: '4. লাইভ ক্যামেরা AI (COCO-SSD)',
      camBtn: '📷 ওয়েবক্যাম AI',
      vidBtn: '🎞️ ভিডিও লোড করুন',
      voiceBtn: '🔊 বাংলা সতর্কতা',
      speechLang: 'bn-IN',
      alertMsg: 'জরুরি অ্যাম্বুলেন্স গ্রিন ওয়ে চালু হয়েছে। সামনের রাস্তা পরিষ্কার।'
    }
  };

  let curLang = localStorage.getItem('resqflow_lang') || 'en';
  if (!I18N[curLang]) curLang = 'en';

  const style = document.createElement('style');
  style.textContent = `
    

    /* PRO_NOC_UI */
    body { background: radial-gradient(circle at top right, #0f172a 0%, #050914 65%) !important; }
    #appShell { max-width: 1540px; margin: 0 auto; padding: 16px 22px 80px !important; gap: 18px !important; }
    #appShell > header {
      background: rgba(15, 23, 42, 0.9) !important;
      backdrop-filter: blur(10px);
      padding: 12px 18px !important; gap: 14px !important;
      border: 1px solid rgba(56, 189, 248, 0.22) !important;
      box-shadow: 0 12px 32px rgba(2, 6, 23, 0.55);
    }
    #appShell nav { flex-wrap: nowrap !important; overflow-x: auto; scrollbar-width: none; gap: 4px !important; padding: 4px !important; }
    #appShell nav .nav-tab { white-space: nowrap; padding: 7px 12px !important; border-radius: 7px !important; letter-spacing: 0.01em; }
    #appShell section.grid > div, #tab-live > section, #tab-live > aside > div, .tab-panel > div {
      background: rgba(15, 23, 42, 0.86) !important;
      border: 1px solid rgba(148, 163, 184, 0.16) !important;
      box-shadow: 0 8px 24px rgba(2, 6, 23, 0.4);
      transition: border-color 0.2s ease, transform 0.2s ease;
    }
    #appShell section.grid > div:hover { border-color: rgba(56, 189, 248, 0.35) !important; }
    #appShell section.grid span.font-mono { font-variant-numeric: tabular-nums; }
    #tab-live { gap: 18px !important; }
    #twinCanvas { border-radius: 10px; border: 1px solid rgba(51, 65, 85, 0.6); }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 999px; }

    #rqAdvBtn {
      position: fixed; right: 18px; bottom: 18px; z-index: 9998;
      background: linear-gradient(135deg, #06b6d4, #2563eb);
      color: #fff; border: none; border-radius: 999px;
      padding: 10px 18px; font: 600 13px/1.2 Inter, system-ui, sans-serif;
      box-shadow: 0 10px 25px rgba(6,182,212,0.35); cursor: pointer;
    }
    #rqAdvPanel {
      position: fixed; right: 18px; bottom: 68px; z-index: 9999;
      width: 430px; max-width: calc(100vw - 36px); max-height: 82vh; overflow-y: auto;
      background: #0b1224; color: #e2e8f0; border: 1px solid #1e293b;
      border-radius: 14px; padding: 16px; box-shadow: 0 20px 50px rgba(0,0,0,0.6);
      font: 13px/1.45 Inter, system-ui, sans-serif; display: none;
    }
    #rqAdvPanel.open { display: block; }
    .rq-card { background: #111b33; border: 1px solid #1e293b; border-radius: 10px; padding: 12px; margin-bottom: 10px; }
    .rq-title { font-weight: 700; color: #38bdf8; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
    .rq-btn { background: #1d4ed8; color: #fff; border: none; border-radius: 7px; padding: 6px 11px; font-size: 12px; font-weight: 600; cursor: pointer; text-decoration: none; display: inline-block; }
    .rq-btn.alt { background: #0f766e; }
    .rq-btn.warn { background: #b45309; }
    .rq-btn.voice { background: #7c3aed; }
    .rq-bar-wrap { background: #0f172a; border-radius: 6px; height: 8px; overflow: hidden; margin: 4px 0 8px; }
    .rq-bar { height: 100%; background: #22d3ee; transition: width 0.3s ease; }
    .rq-badge { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: #1e293b; color: #94a3b8; }
    .rq-badge.live { background: rgba(16,185,129,0.2); color: #34d399; }
  `;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.id = 'rqAdvBtn';
  btn.textContent = I18N.en.labBtn;
  document.body.appendChild(btn);

  const panel = document.createElement('div');
  panel.id = 'rqAdvPanel';
    panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
      <strong id="rqLabTitle" style="font-size:15px;color:#fff;">ResQFlow Real-Tech Lab</strong>
      <span id="rqWsBadge" class="rq-badge">WS: Connecting</span>
    </div>
    <div style="margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
      <a href="/api/report/csv" class="rq-btn alt">📄 CSV Report</a>
      <a href="/api/report/html" target="_blank" class="rq-btn">🖨️ PDF Report</a>
      <button id="rqSpeakBtn" class="rq-btn voice">🔊 Speak Alert</button>
    </div>
    <div class="rq-card">
      <div class="rq-title"><span id="rqXaiTitle">1. XAI Decision & CO₂ Telemetry</span><span id="rqStepBadge" class="rq-badge">Step 0</span></div>
      <div style="display:flex;gap:10px;margin-bottom:8px;">
        <div style="flex:1;background:#0b1224;padding:8px;border-radius:8px;">
          <div id="rqCo2Label" style="font-size:11px;color:#94a3b8;">CO₂ Saved</div>
          <div id="rqCo2Val" style="font-size:16px;font-weight:700;color:#34d399;">0.000 kg</div>
        </div>
        <div style="flex:1;background:#0b1224;padding:8px;border-radius:8px;">
          <div id="rqFuelLabel" style="font-size:11px;color:#94a3b8;">Idle Fuel Saved</div>
          <div id="rqFuelVal" style="font-size:16px;font-weight:700;color:#38bdf8;">0.000 L</div>
        </div>
      </div>
      <div id="rqXaiLabel" style="font-size:11px;color:#94a3b8;">I11 XAI Attribution:</div>
      <div id="rqXaiBars" style="font-size:11px;margin-top:4px;">Waiting for live step...</div>
    </div>
    <div class="rq-card">
      <div class="rq-title"><span id="rqSirenTitle">2. Acoustic Siren AI (Web Audio FFT)</span><span id="rqSirenBadge" class="rq-badge">Idle</span></div>
      <canvas id="rqFftCanvas" width="370" height="56" style="width:100%;background:#070d1c;border-radius:6px;margin-bottom:8px;"></canvas>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button id="rqMicBtn" class="rq-btn">Start Live Mic</button>
        <button id="rqStopMicBtn" class="rq-btn" style="background:#dc2626;">🔇 Stop Mic</button>
        <button id="rqTestSirenBtn" class="rq-btn warn">Simulate Siren Sweep</button>
      </div>
    </div>
    <div class="rq-card">
      <div class="rq-title"><span id="rqOsrmTitle">3. Real OSRM City Street Routing</span><span id="rqOsrmBadge" class="rq-badge">OSM Ready</span></div>
      <div id="rqOsrmDesc" style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Queries live OpenStreetMap/OSRM street route:</div>
      <button id="rqOsrmBtn" class="rq-btn alt">Fetch Real Ambulance Route</button>
      <div id="rqOsrmOut" style="font-size:11px;color:#cbd5e1;margin-top:6px;"></div>
    </div>
    <div class="rq-card">
      <div class="rq-title"><span id="rqCvTitle">4. Live Camera AI (COCO-SSD)</span><span id="rqCvBadge" class="rq-badge">Ready</span></div>
      <div style="position:relative;width:100%;background:#070d1c;border-radius:6px;overflow:hidden;margin-bottom:8px;">
        <video id="rqCvVideo" playsinline muted style="width:100%;display:none;"></video>
        <canvas id="rqCvCanvas" width="370" height="190" style="width:100%;display:block;"></canvas>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button id="rqRealCamBtn" class="rq-btn">📷 Live Camera</button>
        <button id="rqCamBtn" class="rq-btn" style="background:#0284c7;">📹 CCTV Demo</button>
        <label for="rqVidInput" id="rqVidBtn" class="rq-btn alt" style="cursor:pointer;">🎞️ Load Traffic Video</label>
        <button id="rqStopCctvBtn" class="rq-btn" style="background:#dc2626;">⏹ Stop Camera</button>
        <input id="rqVidInput" type="file" accept="video/*" style="display:none;" />
      </div>
    </div>
  `;
  document.body.appendChild(panel);

  let dashLangSelect = null;
  let applySettingsBtn = null;

  function mountSettingsLanguage() {
    applySettingsBtn = document.getElementById('btnApplySettings');
    dashLangSelect = document.getElementById('settingsLangSelect');
    if (applySettingsBtn && !dashLangSelect) {
      const langBox = document.createElement('div');
      langBox.style.marginBottom = '12px';
      langBox.innerHTML = `
        <label id="rqSettingsLangLabel" for="settingsLangSelect" class="block text-slate-300 font-medium mb-1">Dashboard & Voice AI Language (India)</label>
        <select id="settingsLangSelect" class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white">
          <option value="en">English (Default)</option>
          <option value="hi">हिन्दी (Hindi)</option>
          <option value="mr">मराठी (Marathi)</option>
          <option value="ta">தமிழ் (Tamil)</option>
          <option value="te">తెలుగు (Telugu)</option>
          <option value="bn">বাংলা (Bengali)</option>
        </select>
      `;
      applySettingsBtn.parentElement.insertBefore(langBox, applySettingsBtn);
      dashLangSelect = document.getElementById('settingsLangSelect');
    }
    if (dashLangSelect && !dashLangSelect.dataset.bound) {
      dashLangSelect.dataset.bound = '1';
      dashLangSelect.value = curLang;
      dashLangSelect.addEventListener('change', (e) => applyLang(e.target.value));
    }
    if (applySettingsBtn && !applySettingsBtn.dataset.langBound) {
      applySettingsBtn.dataset.langBound = '1';
      applySettingsBtn.addEventListener('click', () => {
        if (dashLangSelect) applyLang(dashLangSelect.value);
      });
    }
  }

  function applyLang(lang) {
    curLang = I18N[lang] ? lang : 'en';
    localStorage.setItem('resqflow_lang', curLang);
    const t = I18N[curLang];

    document.querySelectorAll('.nav-tab[data-tab]').forEach((el) => {
      const key = el.getAttribute('data-tab');
      if (t.nav[key]) el.textContent = t.nav[key];
    });

    const settingsH2 = document.querySelector('#tab-settings h2');
    if (settingsH2) settingsH2.textContent = t.settingsTitle;
    const settingsLbl = document.getElementById('rqSettingsLangLabel');
    if (settingsLbl) settingsLbl.textContent = t.langLabel;
    if (applySettingsBtn) applySettingsBtn.textContent = t.applyBtn;
    if (dashLangSelect) dashLangSelect.value = curLang;

    btn.textContent = t.labBtn;
    document.getElementById('rqLabTitle').textContent = t.labTitle;
    document.getElementById('rqXaiTitle').textContent = t.xaiTitle;
    document.getElementById('rqCo2Label').textContent = t.co2Label;
    document.getElementById('rqFuelLabel').textContent = t.fuelLabel;
    document.getElementById('rqXaiLabel').textContent = t.xaiLabel;
    document.getElementById('rqSirenTitle').textContent = t.sirenTitle;
    document.getElementById('rqMicBtn').textContent = t.micBtn;
    document.getElementById('rqTestSirenBtn').textContent = t.sweepBtn;
    document.getElementById('rqOsrmTitle').textContent = t.osrmTitle;
    document.getElementById('rqOsrmDesc').textContent = t.osrmDesc;
    document.getElementById('rqOsrmBtn').textContent = t.osrmBtn;
    document.getElementById('rqCvTitle').textContent = t.cvTitle;
    document.getElementById('rqCamBtn').textContent = t.camBtn;
    document.getElementById('rqVidBtn').textContent = t.vidBtn;
    document.getElementById('rqSpeakBtn').textContent = t.voiceBtn;
  }

  mountSettingsLanguage();
  applyLang(curLang);
  document.addEventListener('DOMContentLoaded', () => {
    mountSettingsLanguage();
    applyLang(curLang);
  });

  document.getElementById('rqSpeakBtn').addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    const t = I18N[curLang];
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(t.alertMsg);
    utter.lang = t.speechLang;
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  });

  btn.addEventListener('click', () => panel.classList.toggle('open'));

  const wsBadge = document.getElementById('rqWsBadge');
  function applyTelemetry(data) {
    if (!data || !data.decisions) return;
    document.getElementById('rqStepBadge').textContent = 'Step ' + data.step;
    document.getElementById('rqCo2Val').textContent = (data.co2_saved_kg || 0).toFixed(3) + ' kg';
    document.getElementById('rqFuelVal').textContent = (data.fuel_saved_l || 0).toFixed(3) + ' L';
    const d0 = data.decisions[0];
    if (d0 && d0.xai) {
      const x = d0.xai;
      document.getElementById('rqXaiBars').innerHTML = Object.entries(x).map(([k, v]) => {
        const pct = Math.min(100, Math.abs(v) * 2);
        const col = v >= 0 ? '#22d3ee' : '#f59e0b';
        return `<div>${k}: <strong>${v > 0 ? '+' : ''}${v}%</strong></div><div class="rq-bar-wrap"><div class="rq-bar" style="width:${pct}%;background:${col};"></div></div>`;
      }).join('');
    }
  }

  function connectWS() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    try {
      const ws = new WebSocket(`${proto}//${location.host}/ws/twin`);
      ws.onopen = () => { wsBadge.textContent = 'WS: Live'; wsBadge.className = 'rq-badge live'; };
      ws.onmessage = (ev) => applyTelemetry(JSON.parse(ev.data));
      ws.onerror = () => { wsBadge.textContent = 'HTTP Poll'; wsBadge.className = 'rq-badge'; };
    } catch (_) {
      wsBadge.textContent = 'Offline';
    }
  }
  if (location.protocol.startsWith('http')) connectWS();

  let audioCtx, analyser, animId;
  const fftCanvas = document.getElementById('rqFftCanvas');
  const fctx = fftCanvas.getContext('2d');
  const sirenBadge = document.getElementById('rqSirenBadge');

  function monitorFFT() {
    const buf = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(buf);
    fctx.fillStyle = '#070d1c';
    fctx.fillRect(0, 0, fftCanvas.width, fftCanvas.height);

    const nyquist = audioCtx.sampleRate / 2;
    let peakVal = 0, peakHz = 0;
    const bars = 48;
    for (let i = 0; i < bars; i++) {
      const v = buf[i] || 0;
      const hz = (i * nyquist) / buf.length;
      if (hz >= 550 && hz <= 1600 && v > peakVal) { peakVal = v; peakHz = hz; }
      const h = (v / 255) * fftCanvas.height;
      fctx.fillStyle = (hz >= 550 && hz <= 1600) ? '#38bdf8' : '#334155';
      fctx.fillRect(i * (fftCanvas.width / bars), fftCanvas.height - h, 6, h);
    }
    const conf = Math.min(1, peakVal / 200);
    const detected = conf > 0.55;
    sirenBadge.textContent = detected ? `SIREN ${Math.round(peakHz)}Hz` : 'Listening';
    sirenBadge.className = detected ? 'rq-badge live' : 'rq-badge';
    if (detected && location.protocol.startsWith('http')) {
      fetch('/api/acoustic/siren', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ detected: true, confidence: conf, peak_hz: Math.round(peakHz) })
      }).catch(() => {});
    }
    animId = requestAnimationFrame(monitorFFT);
  }

  document.getElementById('rqMicBtn').addEventListener('click', async () => {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); window.__rqMicStream = stream;
      const src = audioCtx.createMediaStreamSource(stream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      src.connect(analyser);
      if (animId) cancelAnimationFrame(animId);
      monitorFFT();
    } catch (e) {
      sirenBadge.textContent = 'Mic Denied';
    }
  });

  document.getElementById('rqTestSirenBtn').addEventListener('click', () => {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    analyser = analyser || audioCtx.createAnalyser();
    analyser.fftSize = 512;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    gain.gain.value = 0.08;
    osc.type = 'sine';
    const now = audioCtx.currentTime;
    osc.frequency.setValueAtTime(650, now);
    osc.frequency.linearRampToValueAtTime(1350, now + 1.0);
    osc.frequency.linearRampToValueAtTime(650, now + 2.0);
    osc.connect(gain);
    gain.connect(analyser);
    analyser.connect(audioCtx.destination);
    osc.start();
    osc.stop(now + 2.1);
    if (!animId) monitorFFT();
  });

  document.getElementById('rqOsrmBtn').addEventListener('click', async () => {
    const out = document.getElementById('rqOsrmOut');
    const badge = document.getElementById('rqOsrmBadge');
    out.textContent = 'Querying live OSRM street network...';
    try {
      const url = 'https://router.project-osrm.org/route/v1/driving/72.9986,19.0771;73.0297,19.0222?overview=false&steps=true';
      const res = await fetch(url);
      const data = await res.json();
      const route = data.routes && data.routes[0];
      if (!route) throw new Error('No route');
      const km = (route.distance / 1000).toFixed(2);
      const mins = (route.duration / 60).toFixed(1);
      badge.textContent = 'OSRM Live'; badge.className = 'rq-badge live';
      out.innerHTML = `<strong>Real Street Route:</strong> ${km} km | Est. ${mins} min (${route.legs[0].steps.length} turns)`;
    } catch (err) {
      out.textContent = 'OSRM unreachable (check internet): ' + err.message;
    }
  });
})();


// === CLEAN MODULES: SIREN ALERT + MIC + CAMERA + CCTV + VIDEO ===
(function () {
  const b = document.getElementById('rqAdvBtn');
  const p = document.getElementById('rqAdvPanel');
  if (b && p) b.onclick = () => p.classList.toggle('open');

  // 1. Siren Alert Banner + Auto-Dispatch
  window.__rqLastSirenTs = 0;
  window.__rqTriggerSirenAlert = (hz) => {
    const now = Date.now();
    if (now - window.__rqLastSirenTs < 6000) return;
    window.__rqLastSirenTs = now;
    let banner = document.getElementById('rqSirenBanner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'rqSirenBanner';
      banner.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:99999;background:#e11d48;color:#fff;padding:10px 20px;border-radius:12px;font:700 13px Inter,sans-serif;box-shadow:0 10px 30px rgba(225,29,72,0.55);border:2px solid #fecdd3;display:none;';
      document.body.appendChild(banner);
    }
    banner.textContent = `🚨 SIREN DETECTED (${hz} Hz) — GREEN WAVE ACTIVATED & AMBULANCE DISPATCHED`;
    banner.style.display = 'block';
    setTimeout(() => { banner.style.display = 'none'; }, 4500);
    document.getElementById('btnDispatchAmb')?.click();
  };

  // 2. Start / Stop Mic
  const _oldMic = document.getElementById('rqMicBtn');
  const micBtn = _oldMic ? _oldMic.cloneNode(true) : null;
  if (_oldMic && micBtn) _oldMic.parentNode.replaceChild(micBtn, _oldMic);
  const stopMicBtn = document.getElementById('rqStopMicBtn');
  const sBadge = document.getElementById('rqSirenBadge');
  const fCvs = document.getElementById('rqFftCanvas');
  let mAnim = null, mStream = null, mCtx = null;

  const stopMic = () => {
    if (mAnim) { cancelAnimationFrame(mAnim); mAnim = null; }
    if (mStream) { mStream.getTracks().forEach(t => t.stop()); mStream = null; }
    if (mCtx && mCtx.state !== 'closed') { mCtx.close().catch(() => {}); mCtx = null; }
    if (fCvs) { const x = fCvs.getContext('2d'); x.fillStyle = '#070d1c'; x.fillRect(0,0,fCvs.width,fCvs.height); }
    if (sBadge) { sBadge.textContent = 'Idle'; sBadge.className = 'rq-badge'; }
  };
  if (stopMicBtn) stopMicBtn.onclick = stopMic;
  if (micBtn) micBtn.onclick = async () => {
    stopMic();
    try {
      mCtx = new (window.AudioContext || window.webkitAudioContext)();
      mStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const src = mCtx.createMediaStreamSource(mStream);
      const an = mCtx.createAnalyser(); an.fftSize = 512; src.connect(an);
      const x = fCvs.getContext('2d');
      const loop = () => {
        if (!mStream) return;
        const buf = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(buf);
        x.fillStyle = '#070d1c'; x.fillRect(0,0,fCvs.width,fCvs.height);
        let pk = 0, hz = 0, nyq = mCtx.sampleRate / 2;
        for (let i = 0; i < 48; i++) {
          const v = buf[i] || 0, f = (i * nyq) / buf.length;
          if (f >= 550 && f <= 1600 && v > pk) { pk = v; hz = f; }
          x.fillStyle = (f >= 550 && f <= 1600) ? '#38bdf8' : '#334155';
          x.fillRect(i * (fCvs.width / 48), fCvs.height - (v/255)*fCvs.height, 6, (v/255)*fCvs.height);
        }
        const det = Math.min(1, pk / 200) > 0.55;
        sBadge.textContent = det ? `SIREN ${Math.round(hz)}Hz` : 'Listening';
        sBadge.className = det ? 'rq-badge live' : 'rq-badge';
        if (det) window.__rqTriggerSirenAlert(Math.round(hz));
        mAnim = requestAnimationFrame(loop);
      };
      loop();
    } catch (_) { if (sBadge) sBadge.textContent = 'Mic Denied'; }
  };

  // 3. Live Camera + CCTV Demo + Video + Stop Camera
  const realBtn = document.getElementById('rqRealCamBtn');
  const cctvBtn = document.getElementById('rqCamBtn');
  const stopCamBtn = document.getElementById('rqStopCctvBtn');
  const vidIn = document.getElementById('rqVidInput');
  const vid = document.getElementById('rqCvVideo');
  const cvs = document.getElementById('rqCvCanvas');
  const cBadge = document.getElementById('rqCvBadge');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  let camOn = false, cctvT = null, camStr = null, model = null;

  const loadLib = (u) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = u; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  const wipe = () => { ctx.fillStyle = '#070d1c'; ctx.fillRect(0,0,cvs.width,cvs.height); };
  const stopCam = () => {
    camOn = false;
    if (cctvT) { clearInterval(cctvT); cctvT = null; }
    if (camStr) { camStr.getTracks().forEach(t => t.stop()); camStr = null; }
    if (vid) { if (vid.srcObject) { vid.srcObject.getTracks().forEach(t => t.stop()); vid.srcObject = null; } vid.pause(); vid.removeAttribute('src'); }
    wipe(); setTimeout(wipe, 150);
    if (cBadge) { cBadge.textContent = 'Ready'; cBadge.className = 'rq-badge'; }
  };
  if (stopCamBtn) stopCamBtn.onclick = stopCam;

  if (cctvBtn) cctvBtn.onclick = () => {
    stopCam(); camOn = true;
    const cars = [
      { x: 20, y: 50, w: 46, h: 22, sp: 2.4, lbl: 'car 94%', col: '#38bdf8' },
      { x: 140, y: 88, w: 62, h: 26, sp: 1.8, lbl: 'bus 91%', col: '#f59e0b' },
      { x: 260, y: 54, w: 34, h: 18, sp: 2.9, lbl: 'auto 89%', col: '#facc15' },
      { x: 80, y: 128, w: 54, h: 24, sp: 3.2, lbl: 'ambulance 98%', col: '#f43f5e' }
    ];
    cctvT = setInterval(() => {
      if (!camOn) return;
      ctx.fillStyle = '#0f172a'; ctx.fillRect(0,0,cvs.width,cvs.height);
      ctx.fillStyle = '#1e293b'; ctx.fillRect(0,40,cvs.width,128);
      ctx.strokeStyle = '#64748b'; ctx.setLineDash([12,10]); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0,82); ctx.lineTo(cvs.width,82); ctx.moveTo(0,124); ctx.lineTo(cvs.width,124); ctx.stroke(); ctx.setLineDash([]);
      cars.forEach(o => {
        o.x = (o.x + o.sp) % (cvs.width + 60); const dx = o.x - 50;
        ctx.fillStyle = o.col; ctx.fillRect(dx,o.y,o.w,o.h);
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 1.5; ctx.strokeRect(dx-3,o.y-3,o.w+6,o.h+6);
        ctx.fillStyle = '#10b981'; ctx.font = 'bold 10px monospace'; ctx.fillText(o.lbl, dx-2, o.y-6);
      });
      ctx.fillStyle = 'rgba(2,6,23,0.85)'; ctx.fillRect(6,6,225,18);
      ctx.fillStyle = '#34d399'; ctx.font = 'bold 10px monospace'; ctx.fillText('CAM-04 CCTV FEED • ' + new Date().toLocaleTimeString(), 12, 18);
      if (cBadge) { cBadge.textContent = 'CCTV: 4 Vehicles'; cBadge.className = 'rq-badge live'; }
    }, 45);
  };

  const runCoco = async () => {
    const veh = new Set(['car','truck','bus','motorcycle','bicycle']);
    while (camOn) {
      if (vid && vid.readyState >= 2 && model) {
        ctx.drawImage(vid,0,0,cvs.width,cvs.height);
        const preds = await model.detect(vid);
        if (!camOn) break;
        const sx = cvs.width/(vid.videoWidth||cvs.width), sy = cvs.height/(vid.videoHeight||cvs.height);
        let cnt = 0;
        preds.forEach(pr => {
          if (pr.score < 0.45) return;
          const isV = veh.has(pr.class); if (isV) cnt++;
          const [x,y,w,h] = pr.bbox;
          ctx.strokeStyle = isV ? '#22d3ee' : '#34d399'; ctx.lineWidth = 2; ctx.strokeRect(x*sx,y*sy,w*sx,h*sy);
          ctx.fillStyle = isV ? '#22d3ee' : '#34d399'; ctx.font = '11px Inter,sans-serif';
          ctx.fillText(`${pr.class} ${Math.round(pr.score*100)}%`, x*sx+2, Math.max(12,y*sy-4));
        });
        if (cBadge) { cBadge.textContent = `${cnt} Vehicles / ${preds.length} Objects`; cBadge.className = 'rq-badge live'; }
      }
      await new Promise(r => setTimeout(r, 40));
    }
    wipe();
  };

  if (realBtn) realBtn.onclick = async () => {
    stopCam(); camOn = true;
    try {
      if (cBadge) cBadge.textContent = 'Loading AI...';
      if (!window.tf) await loadLib('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js');
      if (!window.cocoSsd) await loadLib('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');
      if (!model) model = await window.cocoSsd.load();
      if (!camOn) return;
      camStr = await navigator.mediaDevices.getUserMedia({ video: true });
      if (!camOn) { camStr.getTracks().forEach(t => t.stop()); return; }
      vid.srcObject = camStr; await vid.play(); runCoco();
    } catch (_) { if (cBadge) cBadge.textContent = 'Cam Error'; }
  };

  if (vidIn) vidIn.onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    stopCam(); camOn = true;
    try {
      if (cBadge) cBadge.textContent = 'Loading AI...';
      if (!window.tf) await loadLib('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js');
      if (!window.cocoSsd) await loadLib('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');
      if (!model) model = await window.cocoSsd.load();
      vid.src = URL.createObjectURL(f); vid.loop = true; await vid.play(); runCoco();
    } catch (_) { if (cBadge) cBadge.textContent = 'Video Error'; }
  };

  // Auto-open Camera & Siren when simulation ambulance spawns
  window.addEventListener('rq-sim-ambulance', () => {
    const now = Date.now();
    if (window.__rqLastAutoAmb && now - window.__rqLastAutoAmb < 4000) return;
    window.__rqLastAutoAmb = now;
    const pnl = document.getElementById('rqAdvPanel');
    if (pnl) pnl.classList.add('open');
    const cam = document.getElementById('rqCamBtn') || document.getElementById('rqRealCamBtn');
    if (cam && !window.__rqCamActive) cam.click();
    const sir = document.getElementById('rqTestSirenBtn');
    if (sir) sir.click();
  });

})();




;(function () {
  if (window.__rqHospLoaded) return;
  window.__rqHospLoaded = true;

  const CITY_HOSPITALS = {
    mumbai: [
      { name: 'KEM Hospital, Parel', lat: 19.0025, lng: 72.8419 },
      { name: 'Lilavati Hospital, Bandra', lat: 19.0510, lng: 72.8286 },
      { name: 'Kokilaben Hospital, Andheri', lat: 19.1313, lng: 72.8250 }
    ],
    navi_mumbai: [
      { name: 'MGM Hospital, Vashi', lat: 19.0760, lng: 72.9985 },
      { name: 'Fortis Hiranandani, Vashi', lat: 19.0706, lng: 72.9937 },
      { name: 'Apollo Hospitals, Belapur', lat: 19.0222, lng: 73.0297 }
    ],
    pune: [
      { name: 'Ruby Hall Clinic', lat: 18.5336, lng: 73.8774 },
      { name: 'Jehangir Hospital', lat: 18.5305, lng: 73.8760 },
      { name: 'Sahyadri Hospital, Deccan', lat: 18.5158, lng: 73.8415 }
    ],
    bengaluru: [
      { name: 'Manipal Hospital, HAL', lat: 12.9592, lng: 77.6480 },
      { name: "St. John's Medical College", lat: 12.9295, lng: 77.6203 },
      { name: 'Apollo Hospital, Bannerghatta', lat: 12.8959, lng: 77.5985 }
    ],
    delhi: [
      { name: 'AIIMS New Delhi', lat: 28.5672, lng: 77.2100 },
      { name: 'Safdarjung Hospital', lat: 28.5681, lng: 77.2061 },
      { name: 'Max Super Speciality, Saket', lat: 28.5275, lng: 77.2121 }
    ]
  };

  function getHospitals(locKey, center) {
    if (CITY_HOSPITALS[locKey]) return CITY_HOSPITALS[locKey];
    const [clat, clng] = center;
    return [
      { name: 'City Civil Hospital (2.1 km)', lat: clat + 0.015, lng: clng + 0.012 },
      { name: 'Apollo Multi-Speciality (3.6 km)', lat: clat - 0.022, lng: clng + 0.024 },
      { name: 'Apex Trauma Center (5.2 km)', lat: clat + 0.031, lng: clng - 0.028 }
    ];
  }

  function haversineKm(a, b) {
    const R = 6371, dLat = (b[0] - a[0]) * Math.PI / 180, dLon = (b[1] - a[1]) * Math.PI / 180;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  function smoothCoords(pts, count) {
    if (pts.length >= count) return pts;
    const out = [];
    for (let i = 0; i <= count; i++) {
      const t = (i / count) * (pts.length - 1);
      const idx = Math.min(pts.length - 2, Math.floor(t));
      const f = t - idx;
      out.push([pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * f, pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * f]);
    }
    return out;
  }

  const bar = document.createElement('div');
  bar.id = 'rqHospBar';
  bar.style.cssText = 'position:absolute;top:12px;right:12px;z-index:1000;pointer-events:auto;background:rgba(9,16,32,0.94);border:1px solid rgba(56,189,248,0.45);border-radius:12px;padding:8px 10px;color:#e2e8f0;font-family:Inter,sans-serif;font-size:12px;max-width:320px;box-shadow:0 8px 24px rgba(0,0,0,0.5);';
  bar.innerHTML = '<div style="display:flex;gap:6px;align-items:center;"><select id="rqHospSelect" style="flex:1;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 7px;font-size:11px;"></select><button type="button" id="rqHospRunBtn" style="background:#e11d48;color:#fff;border:none;border-radius:8px;padding:6px 10px;font-weight:700;font-size:11px;cursor:pointer;white-space:nowrap;">🚑 Run on Map</button></div><div id="rqHospHud" style="margin-top:6px;font-size:11px;color:#94a3b8;line-height:1.35;">Select a hospital and click Run on Map.</div>';
  ['mousedown', 'click', 'touchstart', 'dblclick'].forEach((ev) => bar.addEventListener(ev, (e) => e.stopPropagation()));

  function refreshHospitals() {
    const sel = document.getElementById('rqHospSelect');
    const loc = window.__rqGetLoc ? window.__rqGetLoc() : { center: [19.076, 72.8777] };
    const key = (document.getElementById('locationSelect') || {}).value || 'mumbai';
    if (!sel) return;
    const list = getHospitals(key, loc.center || [19.076, 72.8777]);
    sel.innerHTML = list.map((h, i) => `<option value="${i}">🏥 ${h.name}</option>`).join('');
  }

  function mountBar() {
    const gis = document.getElementById('gisMap');
    if (!gis) return;
    const host = gis.parentElement || gis;
    if (!document.getElementById('rqHospBar')) { host.appendChild(bar); refreshHospitals(); }
    bar.style.display = gis.classList.contains('hidden') ? 'none' : 'block';
  }

  let runTimer = null, layerGroup = null;
  async function runHospitalCorridor() {
    const hud = document.getElementById('rqHospHud');
    const map = window.__rqLeafletMap || (window.__rqLeaflet && window.__rqLeaflet()) || window._gisMap || null;
    if (!map || !window.L) {
      if (hud) hud.innerHTML = '<span style="color:#f59e0b;">Map still loading—click Google Maps tab once, then Run on Map.</span>';
      return;
    }
    if (runTimer) { clearInterval(runTimer); runTimer = null; }
    if (!layerGroup) layerGroup = L.layerGroup().addTo(map);
    layerGroup.clearLayers();

    const c = map.getCenter();
    const loc = window.__rqGetLoc ? window.__rqGetLoc() : { center: [c.lat, c.lng] };
    const key = (document.getElementById('locationSelect') || {}).value || 'mumbai';
    const list = getHospitals(key, loc.center || [c.lat, c.lng]);
    const idx = Number((document.getElementById('rqHospSelect') || {}).value || 0);
    const hosp = list[idx] || list[0];
    const start = [(loc.center ? loc.center[0] : c.lat) - 0.014, (loc.center ? loc.center[1] : c.lng) - 0.016];
    const end = [hosp.lat, hosp.lng];
    if (hud) hud.innerHTML = `<span style="color:#38bdf8;">Fetching road route to ${hosp.name}...</span>`;

    let coords = [start, [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2], end];
    try {
      const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`);
      const data = await res.json();
      if (data.routes && data.routes[0]) coords = data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng]);
    } catch (_) {}
    coords = smoothCoords(coords, 100);

    let totalKm = 0;
    for (let i = 1; i < coords.length; i++) totalKm += haversineKm(coords[i - 1], coords[i]);
    totalKm = Math.max(0.5, totalKm);

    L.polyline(coords, { color: '#10b981', weight: 6, opacity: 0.85 }).addTo(layerGroup);
    L.marker(end, { icon: L.divIcon({ html: '<div style="font-size:22px;">🏥</div>', className: '', iconSize: [26, 26] }) }).addTo(layerGroup).bindTooltip(hosp.name);

    const sigIdxs = [0.2, 0.4, 0.6, 0.8].map((p) => Math.floor(p * (coords.length - 1)));
    const sigMarkers = sigIdxs.map((si) => L.circleMarker(coords[si], { radius: 8, color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.95 }).addTo(layerGroup));
    const cars = [0.15, 0.28, 0.45, 0.62, 0.78].map((p) => {
      const ci = Math.floor(p * (coords.length - 1));
      return { idx: ci, base: coords[ci], cleared: false, marker: L.circleMarker(coords[ci], { radius: 5, color: '#38bdf8', fillColor: '#38bdf8', fillOpacity: 0.9 }).addTo(layerGroup) };
    });

    const amb = L.marker(coords[0], { icon: L.divIcon({ html: '<div style="font-size:26px;filter:drop-shadow(0 0 8px #f43f5e);">🚑</div>', className: '', iconSize: [30, 30] }) }).addTo(layerGroup);
    map.fitBounds(L.latLngBounds(coords), { padding: [40, 40] });

    let step = 0;
    const totalSteps = coords.length - 1;
    const inc = Math.max(1, Math.floor(totalSteps / 95));
    runTimer = setInterval(() => {
      step = Math.min(totalSteps, step + inc);
      amb.setLatLng(coords[step]);
      const remKm = (totalKm * (1 - step / totalSteps)).toFixed(2);
      let greenCount = 0;
      sigIdxs.forEach((si, k) => { if (step >= si - Math.floor(totalSteps * 0.14)) { sigMarkers[k].setStyle({ color: '#10b981', fillColor: '#10b981' }); greenCount++; } });
      cars.forEach((c) => {
        if (!c.cleared && step >= c.idx - Math.floor(totalSteps * 0.12)) {
          c.cleared = true;
          c.marker.setLatLng([c.base[0] + 0.00035, c.base[1] + 0.00035]);
          c.marker.setStyle({ color: '#94a3b8', fillColor: '#94a3b8', fillOpacity: 0.5 });
        }
      });
      if (hud) {
        hud.innerHTML = step >= totalSteps
          ? `<strong style="color:#34d399;">✅ Reached ${hosp.name}!</strong><br>${totalKm.toFixed(2)} km cleared • ${greenCount}/4 signals Green-Waved`
          : `<strong style="color:#fb7185;">🚑 Running → ${hosp.name}</strong><br>Left: <strong>${remKm} km</strong> / ${totalKm.toFixed(2)} km • Signals Green: <strong>${greenCount}/4</strong> • Traffic Clearing`;
      }
      if (step >= totalSteps) { clearInterval(runTimer); runTimer = null; }
    }, 90);
  }

  bar.addEventListener('click', (e) => { if (e.target && e.target.id === 'rqHospRunBtn') runHospitalCorridor(); });
  document.addEventListener('change', (e) => { if (e.target && e.target.id === 'locationSelect') setTimeout(refreshHospitals, 100); });
  window.addEventListener('rq-sim-ambulance', () => {
    const gis = document.getElementById('gisMap');
    if (gis && !gis.classList.contains('hidden')) runHospitalCorridor();
  });
  setInterval(mountBar, 600);
})();
