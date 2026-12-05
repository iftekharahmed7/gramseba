/* GramSeba health worker app: static, simulated click-through.
   Every screen is rendered from the fictional demo cases in assets/js/data.js.
   There is no microphone access, speech recognition, triage engine, model, network call or storage of patient data here. */
(function () {
  var GS = window.GS;
  var ic = window.gsIcon;
  var T = GS.t, S = GS.s, N = GS.num, E = GS.esc;

  GS.addStrings({
    topWorker: { bn: 'স্বাস্থ্যকর্মীর অ্যাপ · মকআপ', en: 'Health worker app · mockup' },
    navOverview: { bn: 'প্রকল্প পরিচিতি', en: 'Overview' },
    navDoctor: { bn: 'ডাক্তারের ড্যাশবোর্ড', en: 'Doctor dashboard' },
    guideLabel: { bn: 'ডেমো গাইড', en: 'Demo guide' },
    guideTitle: { bn: 'একটি কেস শুরু থেকে শেষ পর্যন্ত দেখুন', en: 'Follow one case from first word to referral' },
    guideNote: { bn: 'স্ট্যাটিক মকআপ: সব নাম ও তথ্য কাল্পনিক, প্রতিটি ধাপ সিমুলেটেড। কোনো ব্যাকএন্ড, ডেটাবেস, API বা AI কোড নেই (Aethermind নিয়ম ৫.৩)।', en: 'Static mockup: every name and value is fictional and every step is simulated. No backend, database, API or AI code (Aethermind rule 5.3).' },
    deviceCaption: { bn: 'যেকোনো কম দামের অ্যান্ড্রয়েড ফোনের জন্য তৈরি। মোবাইলে খুললে পুরো স্ক্রিনে দেখাবে।', en: 'Designed for low-cost Android phones. Open on a phone to see it full screen.' },
    evening: { bn: 'শুভ সন্ধ্যা', en: 'Good evening' },
    offline: { bn: 'অফলাইন', en: 'Offline' },
    online: { bn: 'অনলাইন', en: 'Online' },
    pending: { bn: '{n}টি কেস সিঙ্কের অপেক্ষায়', en: '{n} cases waiting to sync' },
    syncing: { bn: 'সিঙ্ক হচ্ছে…', en: 'Syncing…' },
    synced: { bn: 'সব কেস সিঙ্ক হয়েছে', en: 'All cases synced' },
    syncBtn: { bn: 'সিঙ্ক', en: 'Sync' },
    offBtn: { bn: 'অফলাইন', en: 'Go offline' },
    newPatient: { bn: 'নতুন রোগী দেখুন', en: 'See a new patient' },
    newPatientSub: { bn: 'কথা বলে শুরু করুন, ইন্টারনেট লাগবে না', en: 'Start by speaking. No internet needed.' },
    seenToday: { bn: 'আজ দেখেছেন', en: 'Seen today' },
    referred: { bn: 'রেফার', en: 'Referred' },
    followups: { bn: 'ফলো-আপ বাকি', en: 'Follow-ups due' },
    waiting: { bn: 'অপেক্ষমাণ রোগী', en: 'Waiting patients' },
    todayFu: { bn: 'আজকের ফলো-আপ', en: "Today's follow-ups" },
    minAgo: { bn: '{n} মিনিট', en: '{n} min' },
    fu1: { bn: 'আমেনা খাতুন · রক্তচাপ আবার মাপা', en: 'Amena Khatun · BP recheck' },
    fu2: { bn: 'রফিক (২ বছর) · নিউমোনিয়া, ৩য় দিনের চেক', en: 'Rafiq (2 yrs) · pneumonia, day-3 check' },
    smsSent: { bn: 'SMS গেছে', en: 'SMS sent' },
    due: { bn: 'আজ', en: 'Today' },
    demoData: { bn: 'ডেমো · সব তথ্য কাল্পনিক', en: 'Demo · all data is fictional' },
    navHome: { bn: 'হোম', en: 'Home' }, navPatients: { bn: 'রোগী', en: 'Patients' }, navFollow: { bn: 'ফলো-আপ', en: 'Follow-ups' }, navMe: { bn: 'আমি', en: 'Me' },
    notInMockup: { bn: 'এই অংশটি মকআপে নেই', en: 'Not part of this mockup' },
    patientDetails: { bn: 'রোগীর তথ্য', en: 'Patient details' },
    newCase: { bn: 'নতুন কেস', en: 'New case' },
    name: { bn: 'নাম', en: 'Name' }, age: { bn: 'বয়স', en: 'Age' }, sex: { bn: 'লিঙ্গ', en: 'Sex' },
    female: { bn: 'নারী', en: 'Female' }, male: { bn: 'পুরুষ', en: 'Male' },
    years: { bn: 'বছর', en: 'years' },
    pregnant: { bn: 'গর্ভবতী?', en: 'Pregnant?' }, weeks: { bn: 'সপ্তাহ', en: 'weeks' },
    yes: { bn: 'হ্যাঁ', en: 'Yes' }, no: { bn: 'না', en: 'No' }, na: { bn: 'প্রযোজ্য নয়', en: 'Not applicable' },
    mobile: { bn: 'মোবাইল (SMS-এর জন্য)', en: 'Mobile (for SMS)' }, village: { bn: 'গ্রাম', en: 'Village' }, note: { bn: 'তথ্য', en: 'Note' },
    consent: { bn: 'রোগী (বা অভিভাবক) তথ্য সংরক্ষণ ও ডাক্তারকে পাঠাতে সম্মতি দিয়েছেন', en: 'Patient (or guardian) agreed to saving this data and sharing it with a doctor' },
    nextSpeak: { bn: 'পরবর্তী: লক্ষণ বলুন', en: 'Next: speak the symptoms' },
    voiceTitle: { bn: 'লক্ষণ বলুন', en: 'Speak the symptoms' },
    voiceHint: { bn: 'মাইকে চাপ দিয়ে বাংলায় রোগীর সমস্যা বলুন', en: 'Tap the mic and describe the problem in Bangla' },
    listening: { bn: 'শুনছি… থামাতে আবার চাপ দিন', en: 'Listening… tap again to stop' },
    processing: { bn: 'লক্ষণ বোঝা হচ্ছে… ফোনেই, ইন্টারনেট ছাড়া', en: 'Understanding the symptoms… on the phone, no internet' },
    heard: { bn: 'যা শোনা গেছে', en: 'What was heard' },
    found: { bn: 'পাওয়া লক্ষণ', en: 'Symptoms found' },
    editHint: { bn: 'ভুল হলে চিপে চাপ দিয়ে ঠিক করুন', en: 'Tap a chip to correct it' },
    typeInstead: { bn: 'টাইপ করে লিখুন', en: 'Type instead' },
    demoVoice: { bn: 'ডেমো: আগে থেকে লেখা উদাহরণ, মাইক্রোফোন ব্যবহার হয় না', en: 'Demo: a scripted example. The microphone is not used.' },
    nextDanger: { bn: 'পরবর্তী: বিপদচিহ্ন যাচাই', en: 'Next: check danger signs' },
    dangerTitle: { bn: 'বিপদচিহ্ন যাচাই', en: 'Check danger signs' },
    fromVoice: { bn: 'কণ্ঠ থেকে পাওয়া', en: 'From the voice note' },
    askThese: { bn: 'এই প্রশ্নগুলো জিজ্ঞেস করুন', en: 'Ask these questions' },
    onlyNeeded: { bn: 'প্রটোকল অনুযায়ী শুধু যেগুলোর উত্তর এখনও পাওয়া যায়নি', en: 'Only the protocol questions the voice note did not answer' },
    riskTag: { bn: 'ঝুঁকি', en: 'Risk' },
    nextVitals: { bn: 'পরবর্তী: শারীরিক মাপ', en: 'Next: vital signs' },
    vitalsTitle: { bn: 'শারীরিক মাপ', en: 'Vital signs' },
    v_bp: { bn: 'রক্তচাপ', en: 'Blood pressure' }, v_pulse: { bn: 'নাড়ি', en: 'Pulse' }, v_temp: { bn: 'তাপমাত্রা', en: 'Temperature' },
    v_spo2: { bn: 'অক্সিজেন (SpO₂)', en: 'Oxygen (SpO₂)' }, v_rr: { bn: 'শ্বাসের হার', en: 'Breathing rate' }, v_weight: { bn: 'ওজন', en: 'Weight' },
    v_muac: { bn: 'বাহুর মাপ (MUAC)', en: 'Arm circumference (MUAC)' }, v_urine: { bn: 'প্রস্রাবে প্রোটিন', en: 'Urine protein' }, v_rdt: { bn: 'ম্যালেরিয়া পরীক্ষা (RDT)', en: 'Malaria test (RDT)' },
    second: { bn: '৫ মিনিট পর আবার: {v}', en: 'Repeat after 5 min: {v}' },
    breathTimer: { bn: '৬০ সেকেন্ড গোনা', en: '60-second count' },
    breathToast: { bn: 'ডেমো: ৬০ সেকেন্ডের শ্বাস-গণনা টাইমার', en: 'Demo: 60-second breath counting timer' },
    f_veryHigh: { bn: 'খুব বেশি', en: 'Very high' }, f_high: { bn: 'বেশি', en: 'High' }, f_normal: { bn: 'স্বাভাবিক', en: 'Normal' }, f_mildFever: { bn: 'হালকা জ্বর', en: 'Mild fever' },
    anyDevice: { bn: 'যেকোনো সাধারণ বিপি মেশিন, থার্মোমিটার ও পালস অক্সিমিটার দিয়ে মাপা যায়। বিশেষ কিট লাগে না।', en: 'Works with any standard BP cuff, thermometer and pulse oximeter. No special kit.' },
    seeResult: { bn: 'ফলাফল দেখুন', en: 'See the result' },
    resultTitle: { bn: 'ফলাফল', en: 'Result' },
    why: { bn: 'কেন এই সিদ্ধান্ত', en: 'Why this result' },
    doNow: { bn: 'এখন যা করবেন', en: 'What to do now' },
    notDiagnosis: { bn: 'এটি সিদ্ধান্তে সহায়তা, রোগনির্ণয় নয়। চূড়ান্ত সিদ্ধান্ত স্বাস্থ্যকর্মী ও ডাক্তারের।', en: 'This is decision support, not a diagnosis. The health worker and the doctor make the final decision.' },
    actTele: { bn: 'ডাক্তারকে জানান (১ ট্যাপ)', en: 'Alert the doctor (1 tap)' },
    actBook: { bn: 'ক্লিনিকে সময় নিন', en: 'Book a clinic visit' },
    actAdvice: { bn: 'পরামর্শ SMS-এ পাঠান', en: 'Send advice by SMS' },
    slip: { bn: 'রেফারেল স্লিপ', en: 'Referral slip' },
    adviceSheet: { bn: 'পরামর্শপত্র', en: 'Advice sheet' },
    slipToast: { bn: 'ডেমো: স্লিপ ছাপা বা শেয়ার করা যাবে', en: 'Demo: the slip can be printed or shared' },
    teleTitle: { bn: 'ডাক্তারের পরামর্শ', en: 'Doctor teleconsult' },
    st1: { bn: 'কেস প্যাক করা হয়েছে (২ KB)', en: 'Case packed (2 KB)' },
    st2: { bn: 'ইন্টারনেট নেই, ২টি SMS-এ পাঠানো হচ্ছে', en: 'No internet, sending as 2 SMS' },
    st3: { bn: 'ডাক্তারের কাছে পৌঁছেছে', en: 'Delivered to the doctor' },
    st4: { bn: 'ডাক্তার কেসটি দেখছেন', en: 'The doctor is reviewing the case' },
    st5: { bn: 'ডাক্তার গ্রহণ করেছেন: রোগীকে এখনই পাঠান', en: 'Doctor accepted: send the patient now' },
    caseSummary: { bn: 'কেস সারসংক্ষেপ (ডাক্তার যা দেখছেন)', en: 'Case summary (what the doctor sees)' },
    patient: { bn: 'রোগী', en: 'Patient' }, result: { bn: 'ফলাফল', en: 'Result' }, dangerSigns: { bn: 'বিপদচিহ্ন', en: 'Danger signs' }, caseNo: { bn: 'কেস নম্বর', en: 'Case no.' },
    docMsgLabel: { bn: 'ডা. নুসরাত জাহানের বার্তা', en: 'Message from Dr Nusrat Jahan' },
    docMsg: { bn: 'রোগীকে এখনই পাঠান, পথে বাম কাতে শুইয়ে রাখুন। আমরা লেবার ওয়ার্ড প্রস্তুত রাখছি।', en: 'Send her now and keep her on her left side on the way. We are getting the labour ward ready.' },
    openDoctor: { bn: 'ডাক্তারের স্ক্রিন দেখুন', en: "Open the doctor's view" },
    nextSms: { bn: 'পরবর্তী: রোগীর SMS', en: 'Next: patient SMS' },
    bookTitle: { bn: 'ক্লিনিকে সময়', en: 'Clinic booking' },
    booked: { bn: 'সময় নেওয়া হয়েছে', en: 'Visit booked' },
    b1: { bn: 'আগের দিন রোগীকে SMS রিমাইন্ডার', en: 'SMS reminder to the patient the day before' },
    b2: { bn: 'ডাক্তার কেস সারসংক্ষেপ আগেই পাবেন', en: 'The doctor gets the case summary in advance' },
    b3: { bn: '৪ সপ্তাহ পর রক্তচাপ আবার মাপার ফলো-আপ', en: 'Follow-up BP check in 4 weeks' },
    smsTitle: { bn: 'রোগীর SMS', en: 'Patient SMS' },
    smsSub: { bn: 'যেকোনো বাটন ফোনে বাংলা SMS যায়। যারা পড়তে পারেন না, তারা স্বয়ংক্রিয় ভয়েস কল পান।', en: 'A Bangla SMS reaches any button phone. Patients who cannot read get an automated voice call.' },
    smsDone: { bn: 'SMS পাঠানো হয়েছে', en: 'SMS sent' },
    voiceCall: { bn: 'ভয়েস কলে পাঠান', en: 'Send as a voice call' },
    voiceToast: { bn: 'ডেমো: একই বার্তা বাংলায় স্বয়ংক্রিয় ভয়েস কলে যাবে', en: 'Demo: the same message goes out as an automated Bangla voice call' },
    translation: { bn: 'অনুবাদ', en: 'Translation' },
    finish: { bn: 'কেস শেষ করুন', en: 'Finish the case' },
    doneTitle: { bn: 'কেস সংরক্ষিত', en: 'Case saved' },
    doneHead: { bn: 'কেস সংরক্ষিত হয়েছে', en: 'The case is saved' },
    doneSub: { bn: 'ফোনে সংরক্ষিত। নেটওয়ার্ক পেলে উপজেলা ড্যাশবোর্ডে সিঙ্ক হবে।', en: 'Saved on the phone. It syncs to the Upazila dashboard when there is network.' },
    feeds: { bn: 'যে সূচকে যুক্ত হলো', en: 'Indicators this case updates' },
    k1: { bn: 'যাচাই করা রোগী', en: 'Patients triaged' }, k2: { bn: '২৪ ঘণ্টায় রেফার সম্পন্ন', en: 'Referrals completed in 24 h' }, k3: { bn: 'ফলো-আপ সম্পন্ন', en: 'Follow-ups completed' }, k4: { bn: 'এড়ানো অ্যান্টিবায়োটিক', en: 'Antibiotics avoided' },
    nextPatient: { bn: 'পরবর্তী রোগী: {name}', en: 'Next patient: {name}' },
    backHome: { bn: 'হোমে ফিরুন', en: 'Back to home' },
    stepWord: { bn: 'ধাপ', en: 'Step' }
  });

  var STEP_LABEL = {
    home: { bn: 'হোম', en: 'Home' }, patient: { bn: 'রোগী', en: 'Patient' }, voice: { bn: 'কণ্ঠ', en: 'Voice' },
    danger: { bn: 'বিপদচিহ্ন', en: 'Danger signs' }, vitals: { bn: 'মাপ', en: 'Vitals' }, result: { bn: 'ফলাফল', en: 'Result' },
    teleconsult: { bn: 'ডাক্তার', en: 'Doctor' }, book: { bn: 'সময়', en: 'Booking' }, sms: { bn: 'SMS', en: 'SMS' }, done: { bn: 'শেষ', en: 'Done' }
  };

  var GUIDE = {
    home: {
      t: { bn: 'একা ক্লিনিক চালানো স্বাস্থ্যকর্মীর জন্য তৈরি', en: 'Built for one health worker running a clinic alone' },
      b: { bn: 'শিরিন সুনামগঞ্জের একটি কমিউনিটি ক্লিনিকের সিএইচসিপি। গ্রামসেবা পুরোপুরি অফলাইনে চলে: কেস ফোনে থাকে, নেটওয়ার্ক পেলে সিঙ্ক হয়। সংযোগ বারে চাপ দিয়ে সিঙ্ক দেখুন, তারপর একজন রোগী বেছে নিন।', en: 'Shirin is a CHCP at a community clinic in Sunamganj. GramSeba works fully offline: cases stay on the phone and sync when the network returns. Tap the connection bar to simulate a sync, then pick a patient.' },
      e: { bn: 'গ্রামীণ বাংলাদেশে স্বাস্থ্যকর্মীরা ট্যাবলেট অ্যাপ সহজ পেয়েছেন, কিন্তু বিদ্যুৎ বিভ্রাট ও দুর্বল ইন্টারনেটই ছিল প্রধান সমস্যা।', en: 'In rural Bangladesh, health workers found a tablet app easy to use, but power cuts and patchy internet were the main problems.' },
      src: 'Nutrients 2024', href: 'https://pubmed.ncbi.nlm.nih.gov/39458424/'
    },
    patient: {
      t: { bn: 'কয়েক সেকেন্ডে রোগী নিবন্ধন', en: 'Register the patient in seconds' },
      b: { bn: 'ঝুঁকি যাচাইয়ে যা লাগে শুধু তা-ই: বয়স, লিঙ্গ, গর্ভাবস্থা আর ফলো-আপের জন্য মোবাইল নম্বর। কিছু সংরক্ষণের আগে সম্মতি নেওয়া হয়।', en: 'Only what triage needs: age, sex, pregnancy and a mobile number for follow-up. Consent is recorded before anything is saved.' },
      e: { bn: 'বাংলাদেশে ১৪,০০০-এর বেশি কমিউনিটি ক্লিনিক, প্রতিটি প্রায় ৭,০০০ থেকে ১২,০০০ গ্রামীণ মানুষকে সেবা দেয়।', en: 'Bangladesh has 14,000+ community clinics, each serving about 7,000 to 12,000 rural people.' },
      src: 'WHO Bangladesh', href: 'https://www.who.int/bangladesh/activities/strengthening-community-based-health-services'
    },
    voice: {
      t: { bn: 'বাংলায় লক্ষণ বলুন', en: 'Speak the symptoms in Bangla' },
      b: { bn: 'টাইপ বা ফর্ম লাগে না। পরিকল্পিত অন-ডিভাইস মডেল বাংলা কথা থেকে লক্ষণ বের করবে। এই মকআপে রেকর্ডিং ও লেখা আগে থেকে সাজানো। মাইকে চাপ দিন।', en: 'No typing, no forms. The planned on-device model will turn Bangla speech into structured symptoms. In this mockup the recording and transcript are scripted. Tap the mic.' },
      e: { bn: '৫৭.৬ ঘণ্টার বাংলা ও সিলেটি লক্ষণ-বর্ণনায় প্রশিক্ষিত একটি Whisper মডেলের শব্দ-ভুলের হার ছিল ৯%।', en: 'A Whisper model fine-tuned on 57.6 hours of Bangla and Sylheti symptom speech reached a 9% word error rate.' },
      src: 'arXiv 2024', href: 'https://arxiv.org/abs/2406.12931'
    },
    danger: {
      t: { bn: 'শুধু জরুরি প্রশ্নগুলো', en: 'Ask only the questions that matter' },
      b: { bn: 'গ্রামসেবা সঠিক WHO প্রটোকল (গর্ভাবস্থা, ৫ বছরের কম শিশু, প্রাপ্তবয়স্কের রক্তচাপ) বেছে নেয় এবং কণ্ঠ-নোটে যে বিপদচিহ্নের উত্তর নেই, শুধু সেগুলো জিজ্ঞেস করে।', en: 'GramSeba picks the right WHO protocol (pregnancy, child under 5, adult blood pressure) and asks only the danger-sign questions the voice note left open.' },
      e: { bn: 'গ্রাম্য চিকিৎসকদের দেওয়া নিউমোনিয়া ও ডায়রিয়ার ওষুধ WHO নির্দেশিকার সাথে মিলেছে মাত্র ৪০% ও ১৫% ক্ষেত্রে।', en: "Village doctors' pneumonia and diarrhoea drugs matched WHO guidelines only 40% and 15% of the time." },
      src: 'J Glob Health 2018', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6125986/'
    },
    vitals: {
      t: { bn: 'যেকোনো সাধারণ যন্ত্রে মাপ', en: 'Vitals from any standard device' },
      b: { bn: 'সাধারণ বিপি মেশিন, থার্মোমিটার ও পালস অক্সিমিটার। বিশেষ কিট লাগে না, তাই যেকোনো ক্লিনিক বা ওষুধের দোকান সহজে শুরু করতে পারে।', en: 'A normal BP cuff, thermometer and pulse oximeter. No proprietary kit, so any clinic or drug shop can start quickly.' },
      e: { bn: 'বাংলাদেশে উচ্চ রক্তচাপে আক্রান্ত প্রায় অর্ধেক মানুষ জানেনই না যে তাদের এই রোগ আছে।', en: 'About half of adults with high blood pressure in Bangladesh do not know they have it.' },
      src: 'WEF 2026', href: 'https://www.weforum.org/stories/health-and-healthcare-systems/how-bangladesh-shifting-health-care-approach-noncommunicable-diseases/'
    },
    result: {
      t: { bn: 'পরিষ্কার সিদ্ধান্ত, কারণসহ', en: 'A clear decision, with the reasons' },
      b: { bn: 'এখনই রেফার, ক্লিনিকে দেখান বা বাড়িতে যত্ন, প্রতিটি বিপদচিহ্ন ও নির্দেশিকাসহ। এটি স্বাস্থ্যকর্মীর সিদ্ধান্তে সহায়তা করে, রোগনির্ণয় করে না।', en: "Refer now, Clinic visit or Home care, with each danger sign and the guideline behind it. It supports the health worker's decision; it does not diagnose." },
      e: { bn: 'তানজানিয়ায় ২৮,২৪৩ শিশুর ট্রায়ালে ePOCT+ সিদ্ধান্ত-সহায়ক টুল অ্যান্টিবায়োটিক দেওয়া ৭০.১% থেকে ২৩.২%-এ নামিয়েছে, চিকিৎসা ব্যর্থতা বাড়েনি।', en: 'In a trial of 28,243 Tanzanian children, the ePOCT+ decision-support tool cut antibiotic prescribing from 70.1% to 23.2% with no rise in clinical failure.' },
      src: 'Nature Medicine 2024', href: 'https://www.nature.com/articles/s41591-023-02633-9'
    },
    teleconsult: {
      t: { bn: 'এক ট্যাপে ডাক্তার', en: 'One tap to reach a doctor' },
      b: { bn: 'রোগী পৌঁছানোর আগেই ডাক্তার গোছানো কেস সারসংক্ষেপ পান। ইন্টারনেট না থাকলে কেস যায় ২টি SMS-এ। অন্য পাশটি দেখতে ডাক্তারের স্ক্রিন খুলুন।', en: "The doctor gets a structured case summary before the patient arrives. With no data network, the case travels as 2 SMS. Open the doctor's view to see the other side." },
      e: { bn: 'সরকারি হাসপাতালে ডাক্তার আছেন ৩০,৩১১ জন, অথচ WHO-র ন্যূনতম মানে দরকার ৮৮,৯০৯ জন।', en: 'Government hospitals have 30,311 doctors against 88,909 needed for the WHO minimum.' },
      src: 'TBS, Sep 2026', href: 'https://www.tbsnews.net/bangladesh/only-30311-doctors-serving-govt-hospitals-against-88909-needed-health-minister-1535716'
    },
    book: {
      t: { bn: 'সঠিক স্তরে চিকিৎসা', en: 'The right level of care' },
      b: { bn: 'সব কেসে হাসপাতাল লাগে না। করিমের জন্য উপজেলার এনসিডি কর্নারে সময় নেওয়া হলো; ডাক্তার আগেই সারসংক্ষেপ দেখবেন।', en: 'Not every case needs a hospital. Karim is booked at the Upazila NCD corner, and the doctor sees his summary in advance.' },
      e: { bn: 'বাংলাদেশ, পাকিস্তান ও শ্রীলঙ্কার গ্রামে COBRA-BPS ট্রায়ালে স্বাস্থ্যকর্মীর বাড়িতে রক্তচাপ মাপা ও রেফারের ফলে সিস্টোলিক রক্তচাপ সাধারণ সেবার চেয়ে ৫.২ mmHg বেশি কমেছে।', en: 'In the COBRA-BPS trial in rural Bangladesh, Pakistan and Sri Lanka, home BP monitoring and referral by health workers lowered systolic BP 5.2 mmHg more than usual care.' },
      src: 'NEJM 2020', href: 'https://pubmed.ncbi.nlm.nih.gov/32074419/'
    },
    sms: {
      t: { bn: 'যেকোনো ফোনে ফলো-আপ', en: 'Follow-up that reaches any phone' },
      b: { bn: 'বাটন ফোনে বাংলা SMS, আর যারা পড়তে পারেন না তাদের জন্য স্বয়ংক্রিয় ভয়েস কল।', en: 'A Bangla SMS for button phones, or an automated voice call for patients who cannot read.' },
      e: { bn: 'গ্রামের মাত্র ৩৫% মা প্রস্তাবিত ৪ বা তার বেশি গর্ভকালীন চেকআপ পান, শহরে পান ৫৭%।', en: 'Only 35% of rural mothers get the recommended 4+ antenatal visits, against 57% in cities.' },
      src: 'BDHS 2022', href: 'https://www.dhsprogram.com/pubs/pdf/PR148/PR148.pdf'
    },
    done: {
      t: { bn: 'প্রতিটি কেস উপজেলা ড্যাশবোর্ডে', en: 'Every case feeds the Upazila dashboard' },
      b: { bn: 'অফলাইনে সংরক্ষণ, পরে সিঙ্ক। প্রতিটি কেস উপজেলা স্বাস্থ্য অফিসের SDG ৩.৮ সূচক হালনাগাদ করে: কতজন যাচাই হলো, ২৪ ঘণ্টায় কত রেফার সম্পন্ন হলো, কত ফলো-আপ হলো।', en: 'Saved offline, synced later. Each case updates SDG 3.8 indicators for the Upazila health office: patients triaged, referrals completed within 24 hours and follow-ups done.' },
      e: { bn: 'গ্রামে স্বাস্থ্যসেবার অপূরণীয় চাহিদা ৬৮%, শহরে ৫৯%।', en: 'Unmet healthcare need is 68% in rural areas against 59% in cities.' },
      src: 'BIDS 2026', href: 'https://thefinancialexpress.com.bd/national/unmet-healthcare-needs-persist-in-bangladesh-as-oop-spending-soars-to-79pc-bids-study'
    }
  };

  /* Words to highlight in the scripted transcript (simulated symptom extraction) */
  var HL = {
    rahima: ['মাথাব্যথা,', 'ঝাপসা', 'ফুলে', 'পেটের', 'উপরের', 'ব্যথা।', 'গর্ভবতী।'],
    karim: ['মাথাব্যথা', 'ঘাড়ে', 'ব্যথা,', 'মাথা', 'ঘোরে।', 'ব্যথার', 'ওষুধ'],
    shapla: ['কাশি', 'সর্দি,', 'জ্বর।', 'অ্যান্টিবায়োটিক']
  };

  var VITAL_ICON = { bp: 'heart-pulse', pulse: 'activity', temp: 'thermometer', spo2: 'droplet', rr: 'wind', weight: 'scale', muac: 'baby', urine: 'droplets', rdt: 'scan-text' };
  var UNIT_BN = { '/min': '/মিনিট', kg: 'কেজি', cm: 'সেমি' };

  var state = { sc: 'rahima', screen: 'home', conn: 'off', pending: 3, seen: 14, ref: 2, voice: 'idle', words: 0, secs: 0, tele: 0, smsVoice: false, completed: {} };
  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function every(fn, ms) { timers.push(setInterval(fn, ms)); }
  function clearTimers() { timers.forEach(function (id) { clearTimeout(id); clearInterval(id); }); timers = []; }

  function sc() { return GS.scenarios[state.sc]; }
  function lv() { return GS.levelInfo[sc().level]; }
  function flow() {
    var f = ['home', 'patient', 'voice', 'danger', 'vitals', 'result'];
    if (sc().primary === 'teleconsult') f.push('teleconsult');
    if (sc().primary === 'book') f.push('book');
    return f.concat(['sms', 'done']);
  }
  function unit(u) { return GS.lang === 'bn' && UNIT_BN[u] ? UNIT_BN[u] : u; }
  function ageText(s) { return N(s.age) + ' ' + S('years'); }

  function go(screen, opts) {
    clearTimers();
    state.screen = screen;
    if (screen === 'voice' && !(opts && opts.keep)) { state.voice = 'idle'; state.words = 0; state.secs = 0; }
    if (screen === 'teleconsult' && !(opts && opts.keep)) state.tele = 0;
    if (screen === 'sms') state.smsVoice = false;
    render();
    var host = document.getElementById('screen');
    var c = host.querySelector('.content'); if (c) c.scrollTop = 0;
    if (!(opts && opts.keep)) syncUrl();
  }
  function next() { var f = flow(); go(f[Math.min(f.indexOf(state.screen) + 1, f.length - 1)]); }
  function back() { var f = flow(); go(f[Math.max(f.indexOf(state.screen) - 1, 0)]); }
  function syncUrl() {
    try { history.replaceState(null, '', '#' + state.sc + '/' + state.screen); } catch (e) {}
  }

  /* ---------- Pieces ---------- */
  function appbar(title, sub, noBack) {
    return '<header class="appbar">' +
      (noBack ? '' : '<button class="iconbtn" data-act="back" aria-label="Back">' + ic('arrow-left') + '</button>') +
      '<h2>' + title + (sub ? '<span class="sub">' + sub + '</span>' : '') + '</h2>' +
      '<span class="pill pill-gray" style="background:rgba(255,255,255,.14);color:#fff">' + ic('cloud-off') + S('offline') + '</span>' +
      '</header>';
  }
  function footer(inner) { return '<div class="footer">' + inner + '</div>'; }
  function btn(label, act, cls, icon, extra) {
    return '<button class="btn ' + (cls || 'btn-primary') + ' btn-block" data-act="' + act + '"' + (extra || '') + '>' + (icon ? ic(icon) : '') + '<span>' + label + '</span></button>';
  }
  function patientIconCls(s) { return s.age < 12 ? 'child' : (s.sex === 'f' ? 'f' : ''); }
  function patientIcon(s) { return s.age < 12 ? 'baby' : 'user'; }

  /* ---------- Screens ---------- */
  var SCREENS = {};

  SCREENS.home = function () {
    var c = state.conn;
    var connIcon = c === 'off' ? ic('cloud-off') : c === 'sync' ? ic('refresh-cw', 'spin') : ic('wifi');
    var connText = c === 'off' ? '<b>' + S('offline') + '</b>' + S('pending', { n: state.pending })
      : c === 'sync' ? '<b>' + S('online') + '</b>' + S('syncing') : '<b>' + S('online') + '</b>' + S('synced');
    var rows = GS.order.map(function (id) {
      var s = GS.scenarios[id];
      var done = state.completed[id];
      return '<button class="prow" data-act="start" data-id="' + id + '">' +
        '<span class="pa ' + patientIconCls(s) + '">' + ic(patientIcon(s)) + '</span>' +
        '<span class="pm"><b>' + T(s.name) + ' · ' + ageText(s) + (s.pregnantWeeks ? ' · ' + N(s.pregnantWeeks) + ' ' + S('weeks') : '') + '</b>' +
        '<span>' + T(s.complaint) + '</span></span>' +
        '<span class="pw">' + (done ? '<span class="pill pill-' + GS.levelInfo[s.level].cls + '">' + T(GS.levelInfo[s.level].short) + '</span>' : S('minAgo', { n: s.wait })) + ic('chevron-right') + '</span>' +
        '</button>';
    }).join('');
    return '<div class="home-head">' +
      '<div class="row"><div class="avatar">' + (GS.lang === 'bn' ? 'শি' : 'SA') + '</div><div><h2>' + S('evening') + ', ' + T(GS.worker.first) + '</h2>' +
      '<div class="who">' + T(GS.worker.role) + ' · ' + T(GS.worker.clinic) + '</div></div></div>' +
      '<button class="conn' + (c === 'on' ? ' online' : '') + '" data-act="conn">' + connIcon + '<span>' + connText + '</span><span class="go">' + (c === 'on' ? S('offBtn') : S('syncBtn')) + '</span></button>' +
      '</div>' +
      '<div class="content">' +
      '<button class="cta-new" data-act="start" data-id="' + nextOpen() + '"><span class="mic">' + ic('mic') + '</span><span><b>' + S('newPatient') + '</b><span>' + S('newPatientSub') + '</span></span></button>' +
      '<div class="stats"><div class="stat"><b>' + N(state.seen) + '</b><span>' + S('seenToday') + '</span></div><div class="stat"><b>' + N(state.ref) + '</b><span>' + S('referred') + '</span></div><div class="stat"><b>' + N(5) + '</b><span>' + S('followups') + '</span></div></div>' +
      '<div class="sec-title"><span>' + S('waiting') + '</span><span class="pill pill-gray">' + N(GS.order.length) + '</span></div>' +
      '<div class="plist">' + rows + '</div>' +
      '<div class="sec-title"><span>' + S('todayFu') + '</span></div>' +
      '<div class="card"><div class="fu">' + ic('message-square-text') + '<span>' + S('fu1') + '</span><span class="pill pill-brand">' + S('smsSent') + '</span></div>' +
      '<div class="fu">' + ic('phone-call') + '<span>' + S('fu2') + '</span><span class="pill pill-gold">' + S('due') + '</span></div></div>' +
      '<p class="demo-flag">' + ic('info') + S('demoData') + '</p>' +
      '</div>' +
      '<nav class="bottomnav">' +
      '<button class="on">' + ic('house') + S('navHome') + '</button>' +
      '<button data-act="nim">' + ic('users') + S('navPatients') + '</button>' +
      '<button data-act="nim">' + ic('calendar') + S('navFollow') + '</button>' +
      '<button data-act="nim">' + ic('user') + S('navMe') + '</button>' +
      '</nav>';
  };

  function nextOpen() {
    for (var i = 0; i < GS.order.length; i++) if (!state.completed[GS.order[i]]) return GS.order[i];
    return GS.order[0];
  }

  SCREENS.patient = function () {
    var s = sc();
    var preg = s.pregnantWeeks;
    return appbar(S('patientDetails'), S('newCase') + ' · ' + s.caseId) +
      '<div class="content">' +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px">' +
      '<div class="field"><label>' + S('name') + '</label><input value="' + E(T(s.name)) + '" readonly></div>' +
      '<div class="grid2"><div class="field"><label>' + S('age') + '</label><input value="' + E(ageText(s)) + '" readonly></div>' +
      '<div class="field"><label>' + S('sex') + '</label><div class="seg"><button class="' + (s.sex === 'f' ? 'on' : '') + '" tabindex="-1">' + S('female') + '</button><button class="' + (s.sex === 'm' ? 'on' : '') + '" tabindex="-1">' + S('male') + '</button></div></div></div>' +
      (s.sex === 'f' && s.age >= 12 ? '<div class="grid2"><div class="field"><label>' + S('pregnant') + '</label><div class="seg"><button class="' + (preg ? 'on' : '') + '" tabindex="-1">' + S('yes') + '</button><button class="' + (preg ? '' : 'on') + '" tabindex="-1">' + S('no') + '</button></div></div>' +
        '<div class="field"><label>' + S('weeks') + '</label><input value="' + (preg ? N(preg) : '') + '" readonly></div></div>' : '') +
      '<div class="grid2"><div class="field"><label>' + S('village') + '</label><input value="' + E(T(s.village)) + '" readonly></div>' +
      '<div class="field"><label>' + S('note') + '</label><input value="' + E(T(s.extra)) + '" readonly></div></div>' +
      '<div class="field"><label>' + S('mobile') + '</label><input value="' + E(N(s.phone)) + '" readonly></div>' +
      '</div>' +
      '<div class="check"><span class="box">' + ic('check') + '</span><span>' + S('consent') + '</span></div>' +
      '<p class="demo-flag">' + ic('info') + S('demoData') + '</p>' +
      '</div>' +
      footer(btn(S('nextSpeak'), 'next', 'btn-primary', 'mic'));
  };

  SCREENS.voice = function () {
    var s = sc(), v = state.voice;
    var words = s.transcript.bn.split(' ');
    var hl = HL[s.id] || [];
    var tx = words.map(function (w, i) {
      var on = v === 'done' || v === 'proc' || i < state.words;
      var h = on && hl.indexOf(w) > -1;
      return '<span class="w' + (on ? ' on' : '') + (h ? ' hl' : '') + '">' + w + '</span>';
    }).join(' ');
    var bars = '';
    for (var i = 0; i < 26; i++) bars += '<i style="--h:' + (8 + Math.round(Math.abs(Math.sin(i * 1.7)) * 30)) + 'px;animation-delay:' + (i % 7) * 0.09 + 's"></i>';
    var chips = '';
    if (v === 'done') {
      chips = s.symptoms.map(function (x, i) {
        return '<span class="chip pop' + (x.danger ? ' danger' : '') + '" style="animation-delay:' + i * 0.08 + 's">' + (x.danger ? ic('triangle-alert') : ic('check')) + T(x) + '</span>';
      }).join('') + s.negatives.map(function (x, i) {
        return '<span class="chip neg pop" style="animation-delay:' + (s.symptoms.length + i) * 0.08 + 's">' + ic('x') + T(x) + '</span>';
      }).join('');
    }
    var mm = Math.floor(state.secs / 60), ss = state.secs % 60;
    return appbar(S('voiceTitle'), T(s.name)) +
      '<div class="content">' +
      '<div class="voice-stage">' +
      '<p class="voice-hint">' + (v === 'rec' ? S('listening') : S('voiceHint')) + '</p>' +
      '<button class="micbtn' + (v === 'rec' ? ' rec' : '') + '" data-act="mic" aria-label="Microphone">' + (v === 'rec' ? ic('square') : ic('mic')) + '</button>' +
      '<div class="timer">' + N(mm + ':' + (ss < 10 ? '0' : '') + ss) + '</div>' +
      '<div class="wave' + (v === 'rec' ? ' on' : '') + '">' + bars + '</div>' +
      '</div>' +
      (v !== 'idle' ? '<div class="card"><div class="sec-title" style="margin-bottom:6px"><span>' + S('heard') + '</span><span class="pill pill-brand">' + ic('languages') + 'বাংলা</span></div>' +
        '<p class="transcript">' + tx + (v === 'done' && GS.lang === 'en' ? '<span class="en">' + E(s.transcript.en) + '</span>' : '') + '</p></div>' : '') +
      (v === 'proc' ? '<div class="processing">' + ic('refresh-cw', 'spin') + S('processing') + '</div>' : '') +
      (v === 'done' ? '<div class="card"><div class="sec-title" style="margin-bottom:10px"><span>' + S('found') + '</span><span class="pill pill-gold">' + ic('sparkles') + 'AI</span></div><div class="chips">' + chips + '</div><p class="muted" style="margin-top:10px">' + S('editHint') + '</p></div>' : '') +
      (v === 'idle' ? '<div style="text-align:center"><button class="linkbtn" data-act="nim">' + ic('keyboard') + S('typeInstead') + '</button></div>' : '') +
      '<p class="demo-flag">' + ic('info') + S('demoVoice') + '</p>' +
      '</div>' +
      footer(btn(S('nextDanger'), 'next', 'btn-primary', 'arrow-right', v === 'done' ? '' : ' disabled style="opacity:.45;pointer-events:none"'));
  };

  function startRec() {
    var s = sc();
    var total = s.transcript.bn.split(' ').length;
    state.voice = 'rec'; state.words = 0; state.secs = 0;
    render();
    every(function () {
      state.words++;
      var host = document.getElementById('screen');
      var ws = host.querySelectorAll('.transcript .w');
      var hl = HL[s.id] || [];
      if (ws[state.words - 1]) {
        ws[state.words - 1].classList.add('on');
        if (hl.indexOf(ws[state.words - 1].textContent) > -1) ws[state.words - 1].classList.add('hl');
      }
      if (state.words >= total) stopRec();
    }, 190);
    every(function () {
      state.secs++;
      var t = document.querySelector('#screen .timer');
      if (t) t.textContent = N('0:' + (state.secs < 10 ? '0' : '') + state.secs);
    }, 1000);
  }
  function stopRec() {
    clearTimers();
    state.voice = 'proc';
    render();
    later(function () { state.voice = 'done'; render(); }, 1500);
  }

  SCREENS.danger = function () {
    var s = sc();
    var chips = s.symptoms.map(function (x) {
      return '<span class="chip' + (x.danger ? ' danger' : '') + '">' + (x.danger ? ic('triangle-alert') : ic('check')) + T(x) + '</span>';
    }).join('') + s.negatives.map(function (x) { return '<span class="chip neg">' + ic('x') + T(x) + '</span>'; }).join('');
    var qs = s.questions.map(function (q, i) {
      return '<div class="q"><p>' + T(q.q) + (q.risk ? '<span class="tag">' + S('riskTag') + '</span>' : '') + '</p>' +
        '<div class="seg"><button class="yes' + (q.a === 'yes' ? ' on' : '') + '" data-act="ans" data-i="' + i + '" data-v="yes">' + S('yes') + '</button>' +
        '<button class="' + (q.a === 'no' ? 'on' : '') + '" data-act="ans" data-i="' + i + '" data-v="no">' + S('no') + '</button></div></div>';
    }).join('');
    return appbar(S('dangerTitle'), T(s.name)) +
      '<div class="content">' +
      '<div><span class="pill pill-brand">' + ic('list-checks') + T(s.protocol) + '</span></div>' +
      '<div class="card"><div class="sec-title" style="margin-bottom:10px"><span>' + S('fromVoice') + '</span></div><div class="chips">' + chips + '</div></div>' +
      '<div class="card"><div class="sec-title" style="margin-bottom:2px"><span>' + S('askThese') + '</span></div><p class="muted">' + S('onlyNeeded') + '</p><div class="qlist" style="margin-top:6px">' + qs + '</div></div>' +
      '</div>' +
      footer(btn(S('nextVitals'), 'next', 'btn-primary', 'arrow-right'));
  };

  SCREENS.vitals = function () {
    var s = sc();
    var tiles = s.vitals.map(function (v) {
      var val = typeof v.v === 'object' ? T(v.v) : N(v.v);
      var flag = v.f && v.f !== 'none' ? '<span class="pill pill-' + ({ veryHigh: 'red', high: 'amber', mildFever: 'amber', normal: 'green' }[v.f]) + '">' + S('f_' + v.f) + '</span>' : '';
      var extra = v.second ? '<span class="vn">' + S('second', { v: v.second }) + '</span>' : '';
      if (v.note) extra += '<span class="vn">' + T(v.note) + '</span>';
      if (v.k === 'rr' && s.age < 12) extra += '<button class="linkbtn" style="align-self:flex-start;padding:2px 0" data-act="breath">' + ic('timer') + S('breathTimer') + '</button>';
      return '<div class="vt f-' + v.f + (v.k === 'bp' ? ' wide' : '') + '">' +
        '<div class="row"><span class="vl">' + ic(VITAL_ICON[v.k]) + S('v_' + v.k) + '</span>' + flag + '</div>' +
        '<div class="vv">' + val + (v.u ? '<small>' + unit(v.u) + '</small>' : '') + '</div>' + extra + '</div>';
    }).join('');
    return appbar(S('vitalsTitle'), T(s.name)) +
      '<div class="content">' +
      '<div class="vgrid">' + tiles + '</div>' +
      '<div class="devnote">' + ic('stethoscope') + '<span>' + S('anyDevice') + '</span></div>' +
      '</div>' +
      footer(btn(S('seeResult'), 'next', 'btn-primary', 'clipboard-list'));
  };

  SCREENS.result = function () {
    var s = sc(), L = lv(), r = s.result;
    var meterOn = { green: 1, yellow: 2, red: 3 }[s.level];
    var meter = '<div class="meter" aria-hidden="true">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= meterOn ? 'on' : '') + '"></i>'; }).join('') + '</div>';
    var reasons = r.reasons.map(function (x) {
      return '<div class="reason ' + L.cls + '">' + ic(s.level === 'green' ? 'circle-check' : 'triangle-alert') + '<div>' + T(x.t) + '<br><span class="src">' + x.src + '</span></div></div>';
    }).join('');
    var todo = r.actions.map(function (a) { return '<li>' + T(a) + '</li>'; }).join('');
    var p = s.primary;
    var primary = p === 'teleconsult' ? btn(S('actTele'), 'next', 'btn-red', 'phone-call')
      : p === 'book' ? btn(S('actBook'), 'next', 'btn-amber', 'calendar')
        : btn(S('actAdvice'), 'next', 'btn-green', 'message-square-text');
    return appbar(S('resultTitle'), T(s.name) + ' · ' + s.caseId) +
      '<div class="content">' +
      '<div class="risk ' + L.cls + '"><div class="lvl">' + ic(L.icon) + T(L.label) + '</div><h3>' + T(r.title) + '</h3><p>' + T(r.line) + '</p>' + meter + '</div>' +
      '<div class="card"><div class="sec-title" style="margin-bottom:10px"><span>' + S('why') + '</span></div><div class="reasons">' + reasons + '</div></div>' +
      '<div class="card"><div class="sec-title" style="margin-bottom:10px"><span>' + S('doNow') + '</span></div><ol class="todo">' + todo + '</ol></div>' +
      '<div class="engine">' + ic('sparkles') + '<span>' + T(r.engine) + '</span></div>' +
      '<p class="disclaimer">' + ic('shield-check') + '<span>' + S('notDiagnosis') + '</span></p>' +
      '</div>' +
      footer(primary + '<button class="btn btn-ghost btn-block" data-act="slip">' + ic('printer') + '<span>' + (p === 'advice' ? S('adviceSheet') : S('slip')) + '</span></button>');
  };

  SCREENS.teleconsult = function () {
    var s = sc(), k = state.tele;
    var steps = ['st1', 'st2', 'st3', 'st4', 'st5'].map(function (key, i) {
      var on = k > i, cur = k === i + 1 && k < 5;
      return '<li class="' + (on ? 'on' : '') + (cur ? ' cur' : '') + '"><span class="dot">' + (on && !cur ? ic('check') : cur ? ic('refresh-cw', 'spin') : '') + '</span><p>' + S(key) + '<small>' + N(['20:41', '20:42', '20:43', '20:44', '20:46'][i]) + '</small></p></li>';
    }).join('');
    var danger = s.symptoms.filter(function (x) { return x.danger; }).map(function (x) { return T(x); }).join(', ');
    var bp = s.vitals.filter(function (v) { return v.k === 'bp'; })[0];
    return appbar(S('teleTitle'), T(s.name) + ' · ' + s.caseId) +
      '<div class="content">' +
      '<div class="card doc"><div class="avatar">' + (GS.lang === 'bn' ? 'নু' : 'NJ') + '</div><div><b>' + T(GS.doctor.name) + '</b><span><span class="online-dot"></span>' + T(GS.doctor.role) + ' · ' + T(GS.doctor.place) + '</span></div></div>' +
      '<div class="card"><ol class="tl">' + steps + '</ol></div>' +
      (k >= 5 ? '<div class="bubble"><small>' + S('docMsgLabel') + '</small>' + S('docMsg') + '</div>' : '') +
      '<div class="card"><div class="sec-title" style="margin-bottom:8px"><span>' + S('caseSummary') + '</span></div>' +
      '<dl class="summary-mini"><dt>' + S('patient') + '</dt><dd>' + T(s.name) + ', ' + ageText(s) + (s.pregnantWeeks ? ', ' + N(s.pregnantWeeks) + ' ' + S('weeks') : '') + '</dd>' +
      '<dt>' + S('result') + '</dt><dd style="color:var(--red-ink)">' + T(lv().label) + '</dd>' +
      '<dt>' + S('v_bp') + '</dt><dd>' + N(bp.v) + ' mmHg</dd>' +
      '<dt>' + S('dangerSigns') + '</dt><dd>' + danger + '</dd>' +
      '<dt>' + S('caseNo') + '</dt><dd>' + s.caseId + '</dd></dl></div>' +
      '</div>' +
      footer('<a class="btn btn-ghost btn-block" href="../dashboard/index.html?case=' + s.id + '" target="_blank" rel="noopener">' + ic('monitor') + '<span>' + S('openDoctor') + '</span></a>' +
        btn(S('nextSms'), 'next', 'btn-primary', 'arrow-right'));
  };

  function runTele() {
    [400, 1500, 2700, 3800, 5000].forEach(function (ms, i) {
      later(function () { state.tele = i + 1; if (i === 4) state.tele = 5; render(); }, ms);
    });
  }

  SCREENS.book = function () {
    var s = sc(), b = s.booking;
    return appbar(S('bookTitle'), T(s.name) + ' · ' + s.caseId) +
      '<div class="content">' +
      '<div class="card"><div class="slot"><div class="cal"><span>' + (GS.lang === 'bn' ? 'ডিসে' : 'DEC') + '</span><b>' + N(7) + '</b></div>' +
      '<div><span class="pill pill-amber">' + ic('check') + S('booked') + '</span><p style="font-weight:700;margin-top:6px">' + T(b.when) + '</p><p class="muted">' + T(b.where) + '</p></div></div></div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:10px">' +
      '<div class="fu">' + ic('message-square-text') + '<span>' + S('b1') + '</span></div>' +
      '<div class="fu">' + ic('file-text') + '<span>' + S('b2') + '</span></div>' +
      '<div class="fu">' + ic('history') + '<span>' + S('b3') + '</span></div></div>' +
      '</div>' +
      footer(btn(S('nextSms'), 'next', 'btn-primary', 'arrow-right'));
  };

  SCREENS.sms = function () {
    var s = sc();
    return appbar(S('smsTitle'), T(s.name)) +
      '<div class="content">' +
      '<p class="muted" style="font-size:.9rem">' + S('smsSub') + '</p>' +
      '<div class="fphone" aria-label="Button phone showing the SMS"><div class="spk"></div><div class="lcd"><div class="from"><span>GramSeba</span><span>২০:৪৭</span></div><div class="msg">' + E(s.sms.bn) + '</div></div>' +
      '<div class="keys"><i class="wide"></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>' +
      '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><span class="pill pill-brand">' + ic('check') + S('smsDone') + '</span>' +
      '<button class="pill pill-gray" style="border:0" data-act="voicecall">' + ic('volume-2') + S('voiceCall') + '</button></div>' +
      (GS.lang === 'en' ? '<div class="card"><div class="sec-title" style="margin-bottom:6px"><span>' + S('translation') + '</span></div><p style="font-size:.88rem">' + E(s.sms.en) + '</p></div>' : '') +
      '</div>' +
      footer(btn(S('finish'), 'next', 'btn-primary', 'check'));
  };

  SCREENS.done = function () {
    var s = sc();
    var n = nextOpen();
    var nextName = n !== s.id ? T(GS.scenarios[n].name) : null;
    var k = [['k1', '+১', '+1']];
    if (s.level === 'red') k.push(['k2', '+১', '+1']);
    k.push(['k3', '+১', '+1']);
    if (s.level === 'green') k.push(['k4', '+১', '+1']);
    var kp = k.map(function (x) { return '<div class="fu">' + ic('trending-up') + '<span>' + S(x[0]) + '</span><span class="pill pill-brand">' + (GS.lang === 'bn' ? x[1] : x[2]) + '</span></div>'; }).join('');
    return appbar(S('doneTitle'), s.caseId, true) +
      '<div class="content">' +
      '<div class="done-hero"><div class="tick">' + ic('check') + '</div><h3>' + S('doneHead') + '</h3><p class="muted">' + s.caseId + ' · ' + T(s.name) + ' · <b style="color:var(--' + lv().cls + '-ink)">' + T(lv().label) + '</b></p><p class="muted">' + S('doneSub') + '</p></div>' +
      '<div class="card"><div class="sec-title" style="margin-bottom:8px"><span>' + S('feeds') + '</span><span class="pill pill-gold">SDG 3.8</span></div>' + kp + '</div>' +
      '</div>' +
      footer((nextName ? btn(S('nextPatient', { name: nextName }), 'start', 'btn-primary', 'user-plus', ' data-id="' + n + '"') : '') +
        '<button class="btn btn-ghost btn-block" data-act="home">' + ic('house') + '<span>' + S('backHome') + '</span></button>');
  };

  /* ---------- Guide rail ---------- */
  function renderGuide() {
    var sw = document.getElementById('caseSwitch');
    if (!sw) return;
    sw.innerHTML = GS.order.map(function (id) {
      var s = GS.scenarios[id], L = GS.levelInfo[s.level];
      return '<button class="case-tab ' + L.cls + '" role="tab" aria-selected="' + (id === state.sc) + '" data-act="start" data-id="' + id + '">' +
        '<span class="lv"><i></i>' + T(L.short) + '</span><b>' + T(s.name) + '</b><span>' + T(s.complaint) + '</span></button>';
    }).join('');
    var f = flow(), idx = f.indexOf(state.screen);
    document.getElementById('steps').innerHTML = f.map(function (k, i) {
      return '<li class="' + (i < idx ? 'done' : i === idx ? 'now' : '') + '"><button data-act="jump" data-k="' + k + '">' + N(i + 1) + '. ' + T(STEP_LABEL[k]) + '</button></li>';
    }).join('');
    var g = GUIDE[state.screen];
    document.getElementById('guideCard').innerHTML =
      '<div class="kicker">' + S('stepWord') + ' ' + N(idx + 1) + ' / ' + N(f.length) + '</div>' +
      '<h2>' + T(g.t) + '</h2><p>' + T(g.b) + '</p>' +
      '<div class="evidence">' + ic('book-open') + '<span>' + T(g.e) + ' <a href="' + g.href + '" target="_blank" rel="noopener">' + g.src + ' ↗</a></span></div>';
  }

  /* ---------- Render + events ---------- */
  function render() {
    var host = document.getElementById('screen');
    host.innerHTML = '<div class="scr">' + SCREENS[state.screen]() + '</div>';
    renderGuide();
  }

  function onAct(e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var a = el.getAttribute('data-act');
    if (a === 'next') return next();
    if (a === 'back') return back();
    if (a === 'home') return go('home');
    if (a === 'start') { state.sc = el.getAttribute('data-id'); return go(state.screen === 'home' || el.classList.contains('case-tab') ? 'patient' : 'patient'); }
    if (a === 'jump') { var k = el.getAttribute('data-k'); if (k === 'voice') { state.voice = 'done'; state.secs = 9; return go('voice', { keep: true }); } if (k === 'teleconsult') { state.tele = 5; go('teleconsult', { keep: true }); return; } return go(k); }
    if (a === 'nim') return GS.toast(S('notInMockup'));
    if (a === 'slip') return GS.toast(S('slipToast'));
    if (a === 'breath') return GS.toast(S('breathToast'));
    if (a === 'voicecall') return GS.toast(S('voiceToast'));
    if (a === 'ans') {
      var q = sc().questions[+el.getAttribute('data-i')];
      q.a = el.getAttribute('data-v');
      return render();
    }
    if (a === 'mic') {
      if (state.voice === 'idle' || state.voice === 'done') return startRec();
      if (state.voice === 'rec') return stopRec();
      return;
    }
    if (a === 'conn') {
      if (state.conn === 'off') {
        state.conn = 'sync'; render();
        later(function () { state.conn = 'on'; state.pending = 0; render(); }, 1600);
      } else if (state.conn === 'on') { state.conn = 'off'; state.pending = 0; render(); }
      return;
    }
  }

  /* Hooks that start simulations after a screen renders */
  var _go = go;
  go = function (screen, opts) {
    _go(screen, opts);
    if (screen === 'teleconsult' && state.tele < 5) runTele();
    if (screen === 'done') {
      if (!state.completed[state.sc]) { state.completed[state.sc] = true; state.seen++; if (sc().level === 'red') state.ref++; }
    }
  };

  function tickClock() {
    var el = document.getElementById('clock');
    if (el) el.textContent = N('20:41');
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.body.addEventListener('click', onAct);
    var h = (location.hash || '').replace('#', '').split('/');
    if (h[0] && GS.scenarios[h[0]]) state.sc = h[0];
    var start = h[1] && SCREENS[h[1]] ? h[1] : 'home';
    if (start === 'voice') { state.voice = 'done'; state.secs = 9; }
    if (start === 'teleconsult') state.tele = 5;
    if (start === 'done') { state.completed[state.sc] = true; }
    if (flow().indexOf(start) < 0) start = 'home';
    _go(start, { keep: true });
    tickClock();
  });
  document.addEventListener('gs:lang', function () { render(); tickClock(); });
})();
