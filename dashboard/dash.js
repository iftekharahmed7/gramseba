/* GramSeba doctor + Upazila dashboard: static mockup with fictional sample data.
   No backend, database, API or AI code: the "AI case summary" is pre-written text in assets/js/data.js. */
(function () {
  var GS = window.GS, ic = window.gsIcon, T = GS.t, S = GS.s, N = GS.num, E = GS.esc;

  GS.addStrings({
    forDoctors: { bn: 'ডাক্তার ও উপজেলা', en: 'Doctor and Upazila' },
    tabQueue: { bn: 'রেফারেল', en: 'Referrals' },
    tabOverview: { bn: 'উপজেলা সারচিত্র', en: 'Upazila overview' },
    tabCalls: { bn: 'টেলিকনসাল্ট', en: 'Teleconsults' },
    tabPatients: { bn: 'রোগী', en: 'Patients' },
    tabSettings: { bn: 'সেটিংস', en: 'Settings' },
    openWorker: { bn: 'স্বাস্থ্যকর্মীর অ্যাপ খুলুন', en: 'Open the health worker app' },
    nowLine: { bn: 'অনলাইন · শনিবার ৫ ডিসেম্বর, রাত ৮:৪৬', en: 'Online · Saturday 5 December, 8:46 PM' },
    mockPill: { bn: 'মকআপ · কাল্পনিক তথ্য', en: 'Mockup · fictional data' },
    titleQueue: { bn: 'রেফারেল ও টেলিকনসাল্ট', en: 'Referrals and teleconsults' },
    titleOverview: { bn: 'উপজেলা সারচিত্র · ধর্মপাশা পাইলট', en: 'Upazila overview · Dharmapasha pilot' },
    incoming: { bn: 'আসা কেস', en: 'Incoming cases' },
    sortedBy: { bn: 'ঝুঁকি, তারপর সময় অনুযায়ী', en: 'Sorted by risk, then time' },
    minAgo: { bn: '{n} মিনিট আগে', en: '{n} min ago' },
    hAgo: { bn: '{h} ঘণ্টা {m} মিনিট আগে', en: '{h} h {m} min ago' },
    st_new: { bn: 'নতুন', en: 'New' }, st_accepted: { bn: 'গ্রহণ করা হয়েছে', en: 'Accepted' }, st_arriving: { bn: 'রোগী আসছেন', en: 'Arriving' },
    st_booked: { bn: 'সময় নেওয়া', en: 'Booked' }, st_advised: { bn: 'পরামর্শ পাঠানো', en: 'Advice sent' },
    homeCare: { bn: 'আজ গ্রামেই সমাধান হওয়া কেস (বাড়িতে যত্ন): ৯', en: 'Cases handled in the village today (Home care): 9' },
    accept: { bn: 'গ্রহণ করুন ও ওয়ার্ডকে জানান', en: 'Accept and alert the ward' },
    accepted: { bn: 'গ্রহণ করা হয়েছে', en: 'Accepted' },
    callChcp: { bn: 'সিএইচসিপিকে কল', en: 'Call the CHCP' },
    acceptToast: { bn: 'ডেমো: সিএইচসিপি শিরিন আক্তার ও রোগীকে SMS-এ জানানো হয়েছে', en: 'Demo: CHCP Shirin Akter and the patient were told by SMS' },
    callToast: { bn: 'ডেমো: সিএইচসিপিকে সাধারণ ফোন কল', en: 'Demo: a normal phone call to the CHCP' },
    sentToast: { bn: 'ডেমো: পরামর্শ SMS-এ সিএইচসিপির কাছে গেছে', en: 'Demo: advice sent to the CHCP by SMS' },
    referredBy: { bn: 'রেফার করেছেন', en: 'Referred by' },
    caseNo: { bn: 'কেস', en: 'Case' },
    vitals: { bn: 'শারীরিক মাপ', en: 'Vital signs' },
    aiSummary: { bn: 'AI কেস সারসংক্ষেপ', en: 'AI case summary' },
    aiSrc: { bn: 'স্বাস্থ্যকর্মীর ফোনে কণ্ঠ-নোট ও মাপ থেকে তৈরি (এই মকআপে আগে থেকে লেখা)। ব্যবস্থা নেওয়ার আগে যাচাই করুন।', en: "Built on the health worker's phone from the voice note and vitals (pre-written in this mockup). Verify before acting." },
    dangerSigns: { bn: 'বিপদচিহ্ন ও উত্তর', en: 'Danger signs and answers' },
    whyFlag: { bn: 'কেন এই ঝুঁকি', en: 'Why it was flagged' },
    voiceNote: { bn: 'কণ্ঠ-নোট', en: 'Voice note' },
    protocol: { bn: 'প্রটোকল মনে করিয়ে দেওয়া', en: 'Protocol reminder' },
    timeline: { bn: 'সময়রেখা', en: 'Timeline' },
    reply: { bn: 'সিএইচসিপিকে উত্তর (SMS-এ যাবে)', en: 'Reply to the CHCP (goes by SMS)' },
    send: { bn: 'পাঠান', en: 'Send' },
    replyHint: { bn: 'ইন্টারনেট না থাকলেও সিএইচসিপির ফোনে পৌঁছাবে', en: "Reaches the CHCP's phone even without internet" },
    replyRahima: { bn: 'রোগীকে এখনই পাঠান, পথে বাম কাতে শুইয়ে রাখুন। আমরা লেবার ওয়ার্ড প্রস্তুত রাখছি।', en: 'Send her now and keep her on her left side on the way. We are getting the labour ward ready.' },
    replyKarim: { bn: 'সোমবার এনসিডি কর্নারে দেখব। ততদিন দোকানের ব্যথার ওষুধ বন্ধ রাখতে বলুন।', en: 'I will see him at the NCD corner on Monday. Until then, ask him to stop the painkillers from the shop.' },
    disc: { bn: 'গ্রামসেবা সিদ্ধান্তে সহায়তা দেয়, রোগনির্ণয় করে না। চিকিৎসার সিদ্ধান্ত ডাক্তারের।', en: 'GramSeba supports decisions; it does not diagnose. Treatment decisions stay with the doctor.' },
    sampleCase: { bn: 'নমুনা সারি। পুরো বিবরণ দেখতে রহিমা বা করিমের কেস খুলুন।', en: 'Sample row. Open Rahima or Karim for the full case view.' },
    k_triaged: { bn: 'যাচাই করা রোগী', en: 'Patients triaged' },
    k_triagedS: { bn: 'আগের ৪ সপ্তাহে {n}', en: '{n} in the 4 weeks before' },
    k_red: { bn: 'এখনই রেফার', en: 'Refer now' },
    k_redS: { bn: 'সব কেসের {p}%', en: '{p}% of all cases' },
    k_24: { bn: '২৪ ঘণ্টায় হাসপাতালে পৌঁছেছেন', en: 'Red cases at a facility within 24 h' },
    k_24S: { bn: '{a} জনের মধ্যে {b} জন · লক্ষ্য ৮০% বা বেশি', en: '{b} of {a} · target 80% or more' },
    k_fu: { bn: 'ফলো-আপ সম্পন্ন', en: 'Follow-ups completed' },
    k_fuS: { bn: 'SMS বা ভয়েস কলের পর', en: 'After SMS or voice-call reminders' },
    k_ab: { bn: 'অ্যান্টিবায়োটিকসহ বাড়ি ফেরা সবুজ কেস', en: 'Green cases sent home with an antibiotic' },
    k_abS: { bn: 'অংশীদার ওষুধের দোকানে · লক্ষ্য ১০%-এর কম', en: 'At partner drug shops · target below 10%' },
    k_rt: { bn: 'ডাক্তারের উত্তরের মধ্যমা সময়', en: 'Median doctor reply time' },
    k_rtS: { bn: 'লাল কেসে', en: 'For red cases' },
    last4: { bn: 'গত ৪ সপ্তাহ', en: 'Last 4 weeks' },
    chartTitle: { bn: 'সাপ্তাহিক যাচাই, ঝুঁকির স্তর অনুযায়ী', en: 'Patients triaged per week, by risk level' },
    chartSub: { bn: '৫টি কমিউনিটি ক্লিনিক ও ৪টি অংশীদার ওষুধের দোকান · নমুনা তথ্য', en: '5 community clinics and 4 partner drug shops · sample data' },
    tblTitle: { bn: 'ক্লিনিক অনুযায়ী (গত ৪ সপ্তাহ)', en: 'By clinic (last 4 weeks)' },
    th_site: { bn: 'স্থান', en: 'Site' }, th_tri: { bn: 'যাচাই', en: 'Triaged' }, th_red: { bn: 'লাল', en: 'Red' }, th_24: { bn: '২৪ ঘণ্টায়', en: 'In 24 h' }, th_fu: { bn: 'ফলো-আপ', en: 'Follow-up' },
    sdgTitle: { bn: 'SDG ৩.৮ এর সাথে সংযোগ', en: 'How this maps to SDG 3.8' },
    sdgLead: { bn: 'এই সূচকগুলো UHC সার্ভিস কভারেজ সূচকের (SDG ৩.৮.১) ট্রেসার সেবার সাথে মেলে:', en: 'These indicators line up with tracer services in the UHC service coverage index (SDG 3.8.1):' },
    sdg1: { bn: 'গর্ভকালীন সেবা: বিপদচিহ্নে রেফার ও চেকআপ রিমাইন্ডার', en: 'Antenatal care: danger-sign referrals and check-up reminders' },
    sdg2: { bn: 'শিশুর নিউমোনিয়ায় সেবা খোঁজা: IMCI শ্বাস-গণনা', en: 'Care-seeking for child pneumonia: IMCI breathing-rate checks' },
    sdg3: { bn: 'উচ্চ রক্তচাপের চিকিৎসা: স্ক্রিনিং ও এনসিডি কর্নারে রেফার', en: 'Treated high blood pressure: screening and NCD-corner referrals' },
    sdg4: { bn: 'স্বাস্থ্যকর্মীর নাগাল: প্রতি সিএইচসিপি সপ্তাহে কতজন', en: 'Health worker reach: patients per CHCP per week' },
    sampleNote: { bn: 'সব সংখ্যা মকআপের জন্য বানানো নমুনা, আসল তথ্য নয়।', en: 'Every number here is made-up sample data for the mockup, not real results.' },
    lv_green: { bn: 'বাড়িতে যত্ন', en: 'Home care' }, lv_yellow: { bn: 'ক্লিনিকে দেখান', en: 'Clinic visit' }, lv_red: { bn: 'এখনই রেফার', en: 'Refer now' },
    weekOf: { bn: '{d} থেকে সপ্তাহ', en: 'Week of {d}' },
    total: { bn: 'মোট', en: 'Total' },
    notInMockup: { bn: 'এই অংশটি মকআপে নেই', en: 'Not part of this mockup' }
  });

  var VITAL_ICON = { bp: 'heart-pulse', pulse: 'activity', temp: 'thermometer', spo2: 'droplet', rr: 'wind', weight: 'scale', muac: 'baby', urine: 'droplets', rdt: 'scan-text' };
  var VITAL_LABEL = {
    bp: { bn: 'রক্তচাপ', en: 'BP' }, pulse: { bn: 'নাড়ি', en: 'Pulse' }, temp: { bn: 'তাপমাত্রা', en: 'Temp' }, spo2: { bn: 'SpO₂', en: 'SpO₂' },
    rr: { bn: 'শ্বাস', en: 'Resp. rate' }, weight: { bn: 'ওজন', en: 'Weight' }, muac: { bn: 'MUAC', en: 'MUAC' }, urine: { bn: 'প্রস্রাবে প্রোটিন', en: 'Urine protein' }, rdt: { bn: 'ম্যালেরিয়া RDT', en: 'Malaria RDT' }
  };
  var UNIT_BN = { '/min': '/মিনিট', kg: 'কেজি', cm: 'সেমি' };

  var queue = [
    { id: 'rahima', ago: 3 },
    { id: 'jahanara' },
    { id: 'karim', ago: 30 },
    { id: 'rafiq' },
    { id: 'sumi' }
  ];
  var status = { rahima: 'new', karim: 'booked', jahanara: 'arriving', rafiq: 'advised', sumi: 'advised' };
  var sel = 'rahima';
  var tab = 'queue';

  function more(id) { return GS.moreReferrals.filter(function (r) { return r.id === id; })[0]; }
  function item(q) {
    var s = GS.scenarios[q.id];
    if (s) return { id: s.id, level: s.level, name: s.name, age: s.age, sex: s.sex, preg: s.pregnantWeeks, title: s.result.title, clinic: GS.worker.clinic, ago: q.ago, full: true };
    var m = more(q.id);
    return { id: m.id, level: m.level, name: m.name, age: m.age, sex: m.sex, title: m.title, clinic: m.clinic, ago: m.ago, full: false };
  }
  function cls(level) { return GS.levelInfo[level].cls; }
  function ago(min) { return min < 60 ? S('minAgo', { n: min }) : S('hAgo', { h: Math.floor(min / 60), m: min % 60 }); }
  function sexAge(it) { return N(it.age) + (GS.lang === 'bn' ? ' বছর, ' + (it.sex === 'f' ? 'নারী' : 'পুরুষ') : ' y, ' + (it.sex === 'f' ? 'F' : 'M')); }
  function stPill(id) {
    var st = status[id];
    var c = st === 'new' ? 'pill-red' : st === 'booked' ? 'pill-amber' : st === 'advised' ? 'pill-gray' : 'pill-brand';
    return '<span class="pill ' + c + '">' + S('st_' + st) + '</span>';
  }
  function unit(u) { return GS.lang === 'bn' && UNIT_BN[u] ? UNIT_BN[u] : u; }

  function renderQueue() {
    document.getElementById('queue').innerHTML = queue.map(function (q) {
      var it = item(q);
      return '<button class="qi ' + cls(it.level) + (it.id === sel ? ' sel' : '') + '" data-sel="' + it.id + '">' +
        '<span class="bar"></span><b>' + T(it.name) + (status[it.id] === 'new' ? '<span class="new-dot"></span>' : '') + '</b><span class="ago">' + ago(it.ago) + '</span>' +
        '<span class="t">' + sexAge(it) + (it.preg ? ' · ' + N(it.preg) + (GS.lang === 'bn' ? ' সপ্তাহ' : ' wk') : '') + ' · ' + T(it.title) + '</span>' +
        '<span class="c">' + T(it.clinic) + '</span>' + '<span class="st">' + stPill(it.id) + '</span></button>';
    }).join('') + '<div class="q-head" style="border-top:1px solid var(--line);border-bottom:0;font-weight:500;font-size:.82rem;color:var(--ink-2)"><span>' + ic('house') + '</span><span style="flex:1;margin-left:8px">' + S('homeCare') + '</span></div>';
    document.getElementById('badge').textContent = N(queue.length);
  }

  function renderDetail() {
    var host = document.getElementById('detail');
    var s = GS.scenarios[sel];
    if (!s) {
      var m = more(sel), it = item({ id: sel });
      host.innerHTML = '<div class="dcard"><div class="lvl-badge ' + cls(m.level) + '">' + ic(GS.levelInfo[m.level].icon) + T(GS.levelInfo[m.level].label) + '</div>' +
        '<div class="dhead"><div><h2>' + T(m.name) + '</h2><p class="meta">' + sexAge(it) + ' · ' + T(m.title) + '</p><p class="from"><span>' + ic('building-2') + T(m.clinic) + '</span><span>' + ic('clock') + ago(m.ago) + '</span></p></div>' + stPill(m.id) + '</div></div>' +
        '<p class="note">' + ic('info') + S('sampleCase') + '</p>';
      return;
    }
    var L = GS.levelInfo[s.level], d = s.doctor;
    var vit = s.vitals.map(function (v) {
      var val = typeof v.v === 'object' ? T(v.v) : N(v.v);
      return '<div class="vbox f-' + v.f + '"><div class="l">' + ic(VITAL_ICON[v.k]) + T(VITAL_LABEL[v.k]) + '</div><div class="v">' + val + (v.u ? '<small>' + unit(v.u) + '</small>' : '') + '</div>' +
        (v.second ? '<div class="s">' + (GS.lang === 'bn' ? 'আবার: ' : 'Repeat: ') + N(v.second) + '</div>' : '') + '</div>';
    }).join('');
    var chips = s.symptoms.map(function (x) { return '<span class="chip' + (x.danger ? ' danger' : '') + '">' + (x.danger ? ic('triangle-alert') : ic('check')) + T(x) + '</span>'; }).join('') +
      s.negatives.map(function (x) { return '<span class="chip neg">' + ic('x') + T(x) + '</span>'; }).join('') +
      s.questions.map(function (q) { return '<span class="chip neg">' + T(q.q) + ' ' + (q.a === 'yes' ? (GS.lang === 'bn' ? 'হ্যাঁ' : 'Yes') : (GS.lang === 'bn' ? 'না' : 'No')) + '</span>'; }).join('');
    var rules = s.result.reasons.map(function (r) { return '<li>' + ic(s.level === 'red' ? 'triangle-alert' : 'circle-alert') + '<span>' + T(r.t) + '<span class="src">' + r.src + '</span></span></li>'; }).join('');
    var bars = '';
    for (var i = 0; i < 64; i++) bars += '<i class="' + (i < 22 ? 'p' : '') + '" style="height:' + (18 + Math.round(Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)) * 82)) + '%"></i>';
    var tl = d.timeline.map(function (x) { return '<li><b>' + N(x.t) + '</b><span>' + T(x.d) + '</span></li>'; }).join('');
    var acceptBtn = status[sel] === 'new'
      ? '<button class="btn btn-red" data-act="accept">' + ic('circle-check') + '<span>' + S('accept') + '</span></button>'
      : '<span class="pill pill-brand" style="align-self:center">' + ic('check') + S('st_' + status[sel]) + '</span>';
    host.innerHTML =
      '<div class="dcard"><div class="dhead"><div>' +
      '<div class="lvl-badge ' + L.cls + '">' + ic(L.icon) + T(L.label) + '</div>' +
      '<h2>' + T(s.name) + '</h2><p class="meta">' + sexAge(item({ id: s.id, ago: 0 })) + (s.pregnantWeeks ? ' · ' + N(s.pregnantWeeks) + (GS.lang === 'bn' ? ' সপ্তাহ গর্ভবতী' : ' weeks pregnant') : '') + ' · ' + T(s.result.title) + '</p>' +
      '<p class="from"><span>' + ic('user') + S('referredBy') + ': ' + T(GS.worker.name) + ', ' + T(GS.worker.role) + '</span><span>' + ic('building-2') + T(GS.worker.clinic) + '</span><span>' + ic('route') + T(d.distance) + '</span><span>' + ic('file-text') + S('caseNo') + ' ' + s.caseId + '</span></p>' +
      '</div><div class="actions">' + acceptBtn + '<button class="btn btn-ghost" data-act="call">' + ic('phone') + '<span>' + S('callChcp') + '</span></button></div></div></div>' +

      '<div class="dcard"><h3>' + ic('heart-pulse') + S('vitals') + '</h3><div class="vrow">' + vit + '</div></div>' +

      '<div class="two">' +
      '<div class="dcard ai"><h3>' + ic('sparkles') + S('aiSummary') + '</h3><p class="sum">' + T(d.summary) + '</p><p class="src">' + ic('info') + S('aiSrc') + '</p></div>' +
      '<div class="dcard"><h3>' + ic('list-checks') + S('whyFlag') + '</h3><ul class="rules ' + (s.level === 'red' ? '' : 'amber') + '">' + rules + '</ul>' +
      '<div class="proto" style="margin-top:14px">' + ic('book-open') + '<span><b>' + S('protocol') + ':</b> ' + T(d.protocol) + '</span></div></div>' +
      '</div>' +

      '<div class="two">' +
      '<div class="dcard"><h3>' + ic('audio-waveform') + S('voiceNote') + '</h3>' +
      '<div class="audio"><button class="play" data-act="play" aria-label="Play">' + ic('play') + '</button><div class="bars">' + bars + '</div><span class="dur">' + N('0:09') + '</span></div>' +
      '<p class="tr-bn">' + E(s.transcript.bn) + '</p>' + (GS.lang === 'en' ? '<p class="tr-en">' + E(s.transcript.en) + '</p>' : '') + '</div>' +
      '<div class="dcard"><h3>' + ic('triangle-alert') + S('dangerSigns') + '</h3><div class="ds">' + chips + '</div>' +
      '<h3 style="margin-top:16px">' + ic('history') + S('timeline') + '</h3><ol class="tline">' + tl + '</ol></div>' +
      '</div>' +

      '<div class="dcard reply"><h3>' + ic('message-square-text') + S('reply') + '</h3>' +
      '<textarea aria-label="Reply">' + E(sel === 'rahima' ? S('replyRahima') : S('replyKarim')) + '</textarea>' +
      '<div class="row"><span class="muted">' + S('replyHint') + '</span><button class="btn btn-primary btn-sm" data-act="send">' + ic('send') + '<span>' + S('send') + '</span></button></div></div>' +

      '<p class="disc">' + ic('shield-check') + '<span>' + S('disc') + '</span></p>';
  }

  /* ---------- Overview ---------- */
  var WEEKS = [
    { d: { bn: '১২ অক্টো', en: '12 Oct' }, g: 98, y: 41, r: 7 },
    { d: { bn: '১৯ অক্টো', en: '19 Oct' }, g: 121, y: 48, r: 9 },
    { d: { bn: '২৬ অক্টো', en: '26 Oct' }, g: 140, y: 55, r: 8 },
    { d: { bn: '২ নভে', en: '2 Nov' }, g: 162, y: 61, r: 11 },
    { d: { bn: '৯ নভে', en: '9 Nov' }, g: 181, y: 66, r: 10 },
    { d: { bn: '১৬ নভে', en: '16 Nov' }, g: 196, y: 72, r: 12 },
    { d: { bn: '২৩ নভে', en: '23 Nov' }, g: 214, y: 78, r: 13 },
    { d: { bn: '৩০ নভে', en: '30 Nov' }, g: 229, y: 81, r: 14 }
  ];
  var SITES = [
    { n: { bn: 'গোপালপুর সিসি', en: 'Gopalpur CC' }, t: 248, r: 11, ok: 10, fu: 81 },
    { n: { bn: 'নওগাঁও সিসি', en: 'Naogaon CC' }, t: 231, r: 9, ok: 8, fu: 77 },
    { n: { bn: 'চরপাড়া সিসি', en: 'Charpara CC' }, t: 204, r: 8, ok: 7, fu: 72 },
    { n: { bn: 'চানপুর সিসি', en: 'Chanpur CC' }, t: 187, r: 7, ok: 6, fu: 74 },
    { n: { bn: 'উত্তরপাড়া সিসি', en: 'Uttarpara CC' }, t: 159, r: 7, ok: 6, fu: 70 },
    { n: { bn: 'অংশীদার ওষুধের দোকান (৪টি)', en: 'Partner drug shops (4)' }, t: 137, r: 7, ok: 6, fu: 69 }
  ];

  function fmt(n) { return N(n.toLocaleString('en-US')); }

  function renderOverview() {
    var last = WEEKS.slice(4), prev = WEEKS.slice(0, 4);
    var sum = function (arr, f) { return arr.reduce(function (a, w) { return a + f(w); }, 0); };
    var tri = sum(last, function (w) { return w.g + w.y + w.r; });
    var triPrev = sum(prev, function (w) { return w.g + w.y + w.r; });
    var red = sum(last, function (w) { return w.r; });
    var ok = SITES.reduce(function (a, s) { return a + s.ok; }, 0);
    var siteT = SITES.reduce(function (a, s) { return a + s.t; }, 0);
    var fuW = Math.round(SITES.reduce(function (a, s) { return a + s.t * s.fu; }, 0) / siteT);
    var pct = function (a, b) { return Math.round(a / b * 1000) / 10; };

    var kpi = function (l, v, s, sdg) { return '<div class="kpi"><div class="l">' + l + '</div><div class="v">' + v + '</div><div class="s">' + s + '</div>' + (sdg ? '<span class="sdg">' + sdg + '</span>' : '') + '</div>'; };
    var html = '<div class="kpis">' +
      kpi(S('k_triaged') + ' · ' + S('last4'), fmt(tri), S('k_triagedS', { n: fmt(triPrev) }), 'SDG 3.8') +
      kpi(S('k_red'), fmt(red), S('k_redS', { p: pct(red, tri) })) +
      kpi(S('k_24'), N(Math.round(ok / red * 100)) + '%', S('k_24S', { a: red, b: ok }), 'SDG 3.1 · 3.8') +
      kpi(S('k_fu'), N(fuW) + '%', S('k_fuS'), 'SDG 3.8') +
      kpi(S('k_ab'), N(6) + '%', S('k_abS'), 'SDG 3.d') +
      kpi(S('k_rt'), N(6) + (GS.lang === 'bn' ? ' মিনিট' : ' min'), S('k_rtS')) +
      '</div>';

    var rows = SITES.map(function (s) {
      return '<tr><td>' + T(s.n) + '</td><td class="n">' + fmt(s.t) + '</td><td class="n">' + N(s.r) + '</td><td class="n">' + N(s.ok) + '/' + N(s.r) + '</td><td class="n">' + N(s.fu) + '%</td></tr>';
    }).join('');
    rows += '<tr style="font-weight:700"><td>' + S('total') + '</td><td class="n">' + fmt(siteT) + '</td><td class="n">' + N(red) + '</td><td class="n">' + N(ok) + '/' + N(red) + '</td><td class="n">' + N(fuW) + '%</td></tr>';

    html += '<div class="ov-grid">' +
      '<div class="dcard chart-card"><h3>' + S('chartTitle') + '</h3><p class="chart-sub">' + S('chartSub') + '</p>' +
      '<div class="legend"><span><i style="background:var(--green)"></i>' + ic('circle-check') + S('lv_green') + '</span><span><i style="background:var(--amber)"></i>' + ic('triangle-alert') + S('lv_yellow') + '</span><span><i style="background:var(--red)"></i>' + ic('octagon-alert') + S('lv_red') + '</span></div>' +
      '<div class="chart" id="chart"></div></div>' +
      '<div class="dcard tbl-card"><h3>' + S('tblTitle') + '</h3><table class="tbl"><thead><tr><th>' + S('th_site') + '</th><th class="n">' + S('th_tri') + '</th><th class="n">' + S('th_red') + '</th><th class="n">' + S('th_24') + '</th><th class="n">' + S('th_fu') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '</div>' +
      '<div class="dcard sdg-map"><h3>' + ic('target') + S('sdgTitle') + '</h3><p style="margin-bottom:10px">' + S('sdgLead') + '</p><ul><li>' + S('sdg1') + '</li><li>' + S('sdg2') + '</li><li>' + S('sdg3') + '</li><li>' + S('sdg4') + '</li></ul></div>' +
      '<p class="note">' + ic('info') + S('sampleNote') + '</p>';
    document.getElementById('view-overview').innerHTML = html;
    drawChart();
  }

  function drawChart() {
    var host = document.getElementById('chart');
    if (!host) return;
    var W = 640, H = 300, P = { l: 40, r: 12, t: 12, b: 30 };
    var max = 350, iw = W - P.l - P.r, ih = H - P.t - P.b;
    var band = iw / WEEKS.length, bw = Math.min(24, band * 0.5), gap = 2;
    var y = function (v) { return P.t + ih - v / max * ih; };
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + E(S('chartTitle')) + '">';
    [0, 100, 200, 300].forEach(function (v) {
      svg += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e8e2d6" stroke-width="1"/>' +
        '<text x="' + (P.l - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11" fill="#6f7b77">' + N(v) + '</text>';
    });
    WEEKS.forEach(function (w, i) {
      var x = P.l + band * i + (band - bw) / 2;
      var segs = [['g', w.g, '#2a8a48'], ['y', w.y, '#d98e04'], ['r', w.r, '#c0352b']];
      var base = 0;
      segs.forEach(function (sg, j) {
        var y0 = y(base), y1 = y(base + sg[1]);
        var top = y1 + (j > 0 ? 0 : 0), h = y0 - y1 - (j < segs.length - 1 ? 0 : 0);
        var hh = Math.max(0, h - (j > 0 ? gap : 0));
        var yy = top;
        if (j === segs.length - 1) {
          var r = Math.min(4, hh / 2);
          svg += '<path d="M' + x + ',' + (yy + hh) + ' V' + (yy + r) + ' Q' + x + ',' + yy + ' ' + (x + r) + ',' + yy + ' H' + (x + bw - r) + ' Q' + (x + bw) + ',' + yy + ' ' + (x + bw) + ',' + (yy + r) + ' V' + (yy + hh) + ' Z" fill="' + sg[2] + '"/>';
        } else {
          svg += '<rect x="' + x + '" y="' + yy + '" width="' + bw + '" height="' + hh + '" fill="' + sg[2] + '"/>';
        }
        base += sg[1];
      });
      var tot = w.g + w.y + w.r;
      if (i === WEEKS.length - 1) svg += '<text x="' + (x + bw / 2) + '" y="' + (y(tot) - 7) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15211e">' + fmt(tot) + '</text>';
      svg += '<text x="' + (x + bw / 2) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#6f7b77">' + T(w.d) + '</text>';
      svg += '<rect class="hit" data-i="' + i + '" x="' + (P.l + band * i) + '" y="' + P.t + '" width="' + band + '" height="' + ih + '" fill="transparent"/>';
    });
    svg += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(0) + '" y2="' + y(0) + '" stroke="#d6cdbd" stroke-width="1"/></svg><div class="tip" id="tip"></div>';
    host.innerHTML = svg;
    var tip = document.getElementById('tip');
    host.querySelectorAll('.hit').forEach(function (h) {
      h.addEventListener('mousemove', function (e) {
        var w = WEEKS[+h.getAttribute('data-i')];
        tip.innerHTML = '<b>' + S('weekOf', { d: T(w.d) }) + '</b><br>' + S('lv_green') + ': ' + fmt(w.g) + '<br>' + S('lv_yellow') + ': ' + fmt(w.y) + '<br>' + S('lv_red') + ': ' + fmt(w.r) + '<br>' + S('total') + ': ' + fmt(w.g + w.y + w.r);
        tip.style.left = (e.clientX + 14) + 'px'; tip.style.top = (e.clientY - 10) + 'px'; tip.style.opacity = 1;
      });
      h.addEventListener('mouseleave', function () { tip.style.opacity = 0; });
    });
  }

  /* ---------- Shell ---------- */
  function setTab(t) {
    tab = t;
    document.querySelectorAll('.side-nav [data-tab]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === t); });
    document.getElementById('view-queue').hidden = t !== 'queue';
    document.getElementById('view-overview').hidden = t !== 'overview';
    document.getElementById('pageTitle').textContent = t === 'queue' ? S('titleQueue') : S('titleOverview');
    if (t === 'overview') renderOverview();
    try { history.replaceState(null, '', t === 'overview' ? '#overview' : location.pathname + location.search); } catch (e) {}
  }

  function renderAll() {
    document.getElementById('docName').textContent = T(GS.doctor.name);
    document.getElementById('docPlace').textContent = T(GS.doctor.role) + ' · ' + T(GS.doctor.place);
    renderQueue(); renderDetail();
    setTab(tab);
  }

  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-sel]');
    if (q) { sel = q.getAttribute('data-sel'); renderQueue(); renderDetail(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    var t = e.target.closest('[data-tab]');
    if (t) return setTab(t.getAttribute('data-tab'));
    var a = e.target.closest('[data-act]');
    if (!a) return;
    var act = a.getAttribute('data-act');
    if (act === 'accept') { status[sel] = 'accepted'; renderQueue(); renderDetail(); GS.toast(S('acceptToast')); }
    if (act === 'call') GS.toast(S('callToast'));
    if (act === 'send') GS.toast(S('sentToast'));
    if (act === 'play' || act === 'nim') GS.toast(act === 'play' ? (GS.lang === 'bn' ? 'ডেমো: অডিও নেই' : 'Demo: no audio in the mockup') : S('notInMockup'));
  });

  document.addEventListener('DOMContentLoaded', function () {
    var c = new URLSearchParams(location.search).get('case');
    if (c && queue.some(function (q) { return q.id === c; })) sel = c;
    if (location.hash === '#overview') tab = 'overview';
    renderAll();
  });
  document.addEventListener('gs:lang', renderAll);
})();
