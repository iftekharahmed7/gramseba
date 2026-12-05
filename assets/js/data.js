/* GramSeba Round 1 mockup: fictional demo data.
   Everything here is hard-coded sample content for a static, simulated flow.
   There is no triage engine, model, API or database in this repository (Aethermind 2026 rule 5.3). */
(function () {
  var GS = (window.GS = window.GS || {});

  GS.worker = {
    name: { bn: 'শিরিন আক্তার', en: 'Shirin Akter' },
    first: { bn: 'শিরিন', en: 'Shirin' },
    role: { bn: 'সিএইচসিপি', en: 'CHCP' },
    roleLong: { bn: 'কমিউনিটি হেলথ কেয়ার প্রোভাইডার', en: 'Community Health Care Provider' },
    clinic: { bn: 'গোপালপুর কমিউনিটি ক্লিনিক', en: 'Gopalpur Community Clinic' },
    area: { bn: 'ধর্মপাশা, সুনামগঞ্জ', en: 'Dharmapasha, Sunamganj' }
  };

  GS.doctor = {
    name: { bn: 'ডা. নুসরাত জাহান', en: 'Dr Nusrat Jahan' },
    role: { bn: 'মেডিকেল অফিসার', en: 'Medical Officer' },
    place: { bn: 'উপজেলা স্বাস্থ্য কমপ্লেক্স, ধর্মপাশা', en: 'Upazila Health Complex, Dharmapasha' }
  };

  GS.scenarios = {
    rahima: {
      id: 'rahima', level: 'red', caseId: 'GS-4821', wait: 6,
      name: { bn: 'রহিমা বেগম', en: 'Rahima Begum' },
      age: 34, ageUnit: 'y', sex: 'f', pregnantWeeks: 30,
      extra: { bn: 'তৃতীয় গর্ভ', en: 'Third pregnancy' },
      village: { bn: 'গোপালপুর', en: 'Gopalpur' },
      phone: '01712-•••482',
      complaint: { bn: 'তীব্র মাথাব্যথা, চোখে ঝাপসা', en: 'Severe headache, blurred vision' },
      transcript: {
        bn: 'রোগীর নাম রহিমা বেগম, বয়স চৌত্রিশ, সাত মাসের গর্ভবতী। গতকাল থেকে খুব মাথাব্যথা, চোখে ঝাপসা দেখছেন। হাত, মুখ আর পা ফুলে গেছে। পেটের উপরের দিকে ব্যথা। খিঁচুনি হয়নি, রক্তপাতও নেই।',
        en: 'Patient is Rahima Begum, 34, seven months pregnant. Since yesterday she has had a bad headache and blurred vision. Her hands, face and feet are swollen. Pain in the upper belly. No fits and no bleeding.'
      },
      symptoms: [
        { bn: 'তীব্র মাথাব্যথা', en: 'Severe headache', danger: true },
        { bn: 'চোখে ঝাপসা দেখা', en: 'Blurred vision', danger: true },
        { bn: 'হাত-মুখ ফোলা', en: 'Swollen hands and face', danger: true },
        { bn: 'পেটের উপরের অংশে ব্যথা', en: 'Upper abdominal pain', danger: true },
        { bn: 'গর্ভকাল ৩০ সপ্তাহ', en: '30 weeks pregnant' }
      ],
      negatives: [
        { bn: 'খিঁচুনি নেই', en: 'No fits' },
        { bn: 'রক্তপাত নেই', en: 'No bleeding' }
      ],
      protocol: { bn: 'গর্ভাবস্থার বিপদচিহ্ন · WHO ও স্বাস্থ্য অধিদপ্তর', en: 'Pregnancy danger signs · WHO and DGHS' },
      questions: [
        { q: { bn: 'যোনিপথে রক্তপাত হচ্ছে?', en: 'Any vaginal bleeding?' }, a: 'no' },
        { q: { bn: 'খিঁচুনি বা অজ্ঞান হয়েছে?', en: 'Any fits or fainting?' }, a: 'no' },
        { q: { bn: 'শ্বাস নিতে কষ্ট হচ্ছে?', en: 'Difficulty breathing?' }, a: 'no' },
        { q: { bn: 'জ্বর আছে?', en: 'Fever?' }, a: 'no' },
        { q: { bn: 'বাচ্চার নড়াচড়া কমে গেছে?', en: 'Is the baby moving less?' }, a: 'no' }
      ],
      vitals: [
        { k: 'bp', v: '164/112', u: 'mmHg', f: 'veryHigh', second: '162/110' },
        { k: 'pulse', v: '98', u: '/min', f: 'normal' },
        { k: 'temp', v: '37.1', u: '°C', f: 'normal' },
        { k: 'spo2', v: '97', u: '%', f: 'normal' },
        { k: 'rr', v: '20', u: '/min', f: 'normal' },
        { k: 'weight', v: '61', u: 'kg', f: 'none' },
        { k: 'urine', v: { bn: 'হয়নি', en: 'Not done' }, u: '', f: 'none', note: { bn: 'রেফারের জন্য লাগবে না', en: 'Not needed to refer' } }
      ],
      result: {
        title: { bn: 'সম্ভাব্য গুরুতর প্রি-এক্লাম্পসিয়া', en: 'Possible severe pre-eclampsia' },
        line: { bn: 'মা ও শিশু দুজনেই ঝুঁকিতে। এখনই হাসপাতালে নিতে হবে।', en: 'Mother and baby are both at risk. She needs a hospital now.' },
        reasons: [
          { t: { bn: 'গর্ভাবস্থায় রক্তচাপ ১৬৪/১১২, দুইবার মেপে ১৬০/১১০-এর বেশি', en: 'BP 164/112 in pregnancy, above 160/110 on two readings' }, src: 'WHO 2011' },
          { t: { bn: 'তীব্র মাথাব্যথা ও চোখে ঝাপসা দেখা গর্ভাবস্থার বিপদচিহ্ন', en: 'Severe headache with blurred vision is a pregnancy danger sign' }, src: 'WHO PCPNC 2015' },
          { t: { bn: 'পেটের উপরের অংশে ব্যথা ও ফোলা গুরুতর প্রি-এক্লাম্পসিয়ার লক্ষণ', en: 'Upper abdominal pain and swelling point to severe pre-eclampsia' }, src: 'WHO 2011' }
        ],
        actions: [
          { bn: 'এখনই উপজেলা স্বাস্থ্য কমপ্লেক্সে যাওয়ার যানবাহন ঠিক করুন। অপেক্ষা করবেন না।', en: 'Arrange transport to the Upazila Health Complex now. Do not wait.' },
          { bn: 'যাওয়ার পথে বাম কাতে শুইয়ে রাখুন, সাথে একজন আত্মীয় থাকবেন।', en: 'On the way, keep her lying on her left side with a relative beside her.' },
          { bn: 'রেফারেল স্লিপ ও গর্ভকালীন কার্ড সাথে দিন।', en: 'Give her the referral slip and her antenatal card.' }
        ],
        engine: { bn: 'বিপদচিহ্ন নিয়ম: ৪টি মিলেছে · ঝুঁকি মডেল: উচ্চ (ডেমো)', en: 'Danger-sign rules: 4 matched · Risk model: high (demo)' }
      },
      primary: 'teleconsult',
      sms: {
        bn: 'গ্রামসেবা: রহিমা বেগম, এখনই ধর্মপাশা উপজেলা স্বাস্থ্য কমপ্লেক্সে যান। ডা. নুসরাত জাহান আপনার অপেক্ষায় আছেন। কেস নম্বর GS-4821 দেখান। জরুরি প্রয়োজনে ৯৯৯-এ কল করুন।',
        en: 'GramSeba: Rahima Begum, go to Dharmapasha Upazila Health Complex now. Dr Nusrat Jahan is expecting you. Show case number GS-4821. In an emergency, call 999.'
      },
      doctor: {
        summary: {
          bn: '৩৪ বছরের নারী, তৃতীয় গর্ভ, ৩০ সপ্তাহ। গতকাল থেকে তীব্র মাথাব্যথা ও চোখে ঝাপসা, হাত-মুখ ফোলা, পেটের উপরের অংশে ব্যথা। রক্তচাপ ১৬৪/১১২, আবার মেপে ১৬২/১১০। খিঁচুনি, রক্তপাত বা শ্বাসকষ্ট নেই। বিপদচিহ্ন নিয়মে সম্ভাব্য গুরুতর প্রি-এক্লাম্পসিয়া। সিএইচসিপি এখনই রেফার করেছেন; রোগী প্রায় ৬০ মিনিট দূরে।',
          en: '34-year-old woman, third pregnancy, 30 weeks. Severe headache and blurred vision since yesterday, swollen hands and face, upper abdominal pain. BP 164/112, repeat 162/110. No fits, bleeding or breathlessness. Danger-sign rules flag possible severe pre-eclampsia. Referred now by the CHCP; patient is about 60 minutes away.'
        },
        protocol: {
          bn: 'গুরুতর প্রি-এক্লাম্পসিয়া প্রটোকল (জাতীয় নির্দেশিকা ও WHO): MgSO₄, রক্তচাপের ওষুধ, প্রসবের পরিকল্পনা। সিদ্ধান্ত ডাক্তারের।',
          en: 'Severe pre-eclampsia protocol (national guideline and WHO): MgSO₄, antihypertensive, plan delivery. The decision is the doctor\'s.'
        },
        timeline: [
          { t: '20:38', d: { bn: 'সিএইচসিপি কেস শুরু করেছেন (অফলাইন)', en: 'CHCP started the case (offline)' } },
          { t: '20:41', d: { bn: 'ফলাফল: এখনই রেফার', en: 'Result: Refer now' } },
          { t: '20:42', d: { bn: 'ইন্টারনেট নেই, কেস ২টি SMS-এ পাঠানো হয়েছে', en: 'No data network, case sent as 2 SMS' } },
          { t: '20:43', d: { bn: 'উপজেলা স্বাস্থ্য কমপ্লেক্সে পৌঁছেছে', en: 'Received at the Upazila Health Complex' } }
        ],
        distance: { bn: '১৪ কিমি · প্রায় ৬০ মিনিট', en: '14 km · about 60 min' },
        status: 'new'
      }
    },

    karim: {
      id: 'karim', level: 'yellow', caseId: 'GS-4822', wait: 14,
      name: { bn: 'করিম মিয়া', en: 'Karim Mia' },
      age: 58, ageUnit: 'y', sex: 'm', pregnantWeeks: null,
      extra: { bn: 'কৃষক', en: 'Farmer' },
      village: { bn: 'চানপুর', en: 'Chanpur' },
      phone: '01819-•••305',
      complaint: { bn: 'কয়েক মাস ধরে মাথাব্যথা', en: 'Headaches for months' },
      transcript: {
        bn: 'করিম মিয়া, বয়স আটান্ন, কৃষক। কয়েক মাস ধরে মাথাব্যথা আর ঘাড়ে ব্যথা, মাঝে মাঝে মাথা ঘোরে। বাজারের দোকান থেকে ব্যথার ওষুধ কিনে খান। বুকে ব্যথা নেই, শ্বাসকষ্টও নেই। আগে কখনো প্রেশার মাপেননি।',
        en: 'Karim Mia, 58, farmer. Headache and neck pain for a few months, sometimes dizzy. Buys painkillers from the bazaar shop. No chest pain and no breathlessness. Has never had his blood pressure checked.'
      },
      symptoms: [
        { bn: 'কয়েক মাস ধরে মাথাব্যথা', en: 'Headache for months' },
        { bn: 'ঘাড়ে ব্যথা', en: 'Neck pain' },
        { bn: 'মাথা ঘোরা', en: 'Dizziness' },
        { bn: 'নিজে ব্যথার ওষুধ খান', en: 'Takes painkillers without advice' }
      ],
      negatives: [
        { bn: 'বুকে ব্যথা নেই', en: 'No chest pain' },
        { bn: 'শ্বাসকষ্ট নেই', en: 'No breathlessness' }
      ],
      protocol: { bn: 'প্রাপ্তবয়স্কের উচ্চ রক্তচাপ · WHO HEARTS', en: 'Adult high blood pressure · WHO HEARTS' },
      questions: [
        { q: { bn: 'বুকে ব্যথা বা চাপ লাগছে?', en: 'Chest pain or pressure?' }, a: 'no' },
        { q: { bn: 'শরীরের এক পাশ অবশ বা কথা জড়িয়ে যাচ্ছে?', en: 'Weakness on one side or slurred speech?' }, a: 'no' },
        { q: { bn: 'হঠাৎ খুব তীব্র মাথাব্যথা বা চোখে ঝাপসা?', en: 'Sudden severe headache or blurred vision?' }, a: 'no' },
        { q: { bn: 'ধূমপান বা বিড়ি খান?', en: 'Smokes cigarettes or bidi?' }, a: 'yes', risk: true },
        { q: { bn: 'ডায়াবেটিস আছে বলে জানেন?', en: 'Known diabetes?' }, a: 'no' }
      ],
      vitals: [
        { k: 'bp', v: '168/102', u: 'mmHg', f: 'high', second: '166/100' },
        { k: 'pulse', v: '84', u: '/min', f: 'normal' },
        { k: 'temp', v: '36.8', u: '°C', f: 'normal' },
        { k: 'spo2', v: '98', u: '%', f: 'normal' },
        { k: 'rr', v: '16', u: '/min', f: 'normal' },
        { k: 'weight', v: '64', u: 'kg', f: 'none' }
      ],
      result: {
        title: { bn: 'উচ্চ রক্তচাপ (স্টেজ ২), চিকিৎসা শুরু করা দরকার', en: 'High blood pressure (stage 2), needs treatment' },
        line: { bn: 'জরুরি নয়, তবে ৭ দিনের মধ্যে ডাক্তার দেখাতে হবে।', en: 'Not an emergency, but he must see a doctor within 7 days.' },
        reasons: [
          { t: { bn: 'দুইবার মাপা রক্তচাপ ১৬০/১০০-এর বেশি', en: 'BP above 160/100 on two readings' }, src: 'WHO HEARTS' },
          { t: { bn: 'বুকে ব্যথা, এক পাশ অবশ বা হঠাৎ তীব্র মাথাব্যথা নেই, তাই জরুরি রেফার নয়', en: 'No chest pain, one-sided weakness or sudden severe headache, so no emergency referral' }, src: 'WHO HEARTS' },
          { t: { bn: 'ধূমপান ও নিজে ব্যথার ওষুধ খাওয়া ঝুঁকি বাড়ায়', en: 'Smoking and unadvised painkillers add risk' }, src: 'WHO PEN' }
        ],
        actions: [
          { bn: 'উপজেলা স্বাস্থ্য কমপ্লেক্সের এনসিডি কর্নারে সময় নিন।', en: 'Book a visit at the NCD corner of the Upazila Health Complex.' },
          { bn: 'লবণ কম খেতে, বিড়ি ছাড়তে ও দোকানের ব্যথার ওষুধ বন্ধ করতে বলুন।', en: 'Advise less salt, quitting bidi and stopping painkillers from the shop.' },
          { bn: 'বুকে ব্যথা বা শরীরের এক পাশ অবশ হলে সাথে সাথে হাসপাতালে যেতে বলুন।', en: 'If he gets chest pain or one-sided weakness, he must go to hospital at once.' }
        ],
        engine: { bn: 'বিপদচিহ্ন নিয়ম: নেই · রক্তচাপ নিয়ম: স্টেজ ২ · ঝুঁকি মডেল: মাঝারি (ডেমো)', en: 'Danger-sign rules: none · BP rule: stage 2 · Risk model: medium (demo)' }
      },
      primary: 'book',
      booking: {
        when: { bn: 'সোমবার, ৭ ডিসেম্বর · সকাল ৯:৩০', en: 'Monday 7 December · 9:30 AM' },
        where: { bn: 'এনসিডি কর্নার, উপজেলা স্বাস্থ্য কমপ্লেক্স, ধর্মপাশা', en: 'NCD corner, Upazila Health Complex, Dharmapasha' }
      },
      sms: {
        bn: 'গ্রামসেবা: করিম মিয়া, সোমবার ৭ ডিসেম্বর সকাল ৯:৩০-এ উপজেলা স্বাস্থ্য কমপ্লেক্সের এনসিডি কর্নারে প্রেশার দেখাবেন। লবণ কম খান, বিড়ি ছাড়ুন। বুকে ব্যথা বা শরীরের এক পাশ অবশ হলে সাথে সাথে হাসপাতালে যান।',
        en: 'GramSeba: Karim Mia, please get your blood pressure checked at the NCD corner of the Upazila Health Complex on Monday 7 December at 9:30 AM. Eat less salt and stop bidi. If you get chest pain or one side of your body goes numb, go to hospital at once.'
      },
      doctor: {
        summary: {
          bn: '৫৮ বছরের পুরুষ, কৃষক, বিড়ি খান। কয়েক মাস ধরে মাথাব্যথা, ঘাড়ে ব্যথা ও মাথা ঘোরা; দোকান থেকে ব্যথার ওষুধ খান। রক্তচাপ ১৬৮/১০২, আবার মেপে ১৬৬/১০০। কোনো বিপদচিহ্ন নেই। নতুন শনাক্ত স্টেজ ২ উচ্চ রক্তচাপ; এনসিডি কর্নারে সোমবার সময় নেওয়া হয়েছে।',
          en: '58-year-old male farmer who smokes bidi. Headache, neck pain and dizziness for months; buys painkillers from a shop. BP 168/102, repeat 166/100. No danger signs. Newly detected stage 2 hypertension; booked at the NCD corner on Monday.'
        },
        protocol: {
          bn: 'HEARTS প্রটোকল অনুযায়ী চিকিৎসা শুরু ও ৪ সপ্তাহ পর ফলো-আপ। সিদ্ধান্ত ডাক্তারের।',
          en: 'Start treatment per the HEARTS protocol and follow up in 4 weeks. The decision is the doctor\'s.'
        },
        timeline: [
          { t: '20:12', d: { bn: 'সিএইচসিপি কেস শুরু করেছেন', en: 'CHCP started the case' } },
          { t: '20:16', d: { bn: 'ফলাফল: ক্লিনিকে দেখান', en: 'Result: Clinic visit' } },
          { t: '20:17', d: { bn: 'এনসিডি কর্নারে সোমবার সময় নেওয়া', en: 'Booked at the NCD corner for Monday' } }
        ],
        distance: { bn: '১১ কিমি', en: '11 km' },
        status: 'booked'
      }
    },

    shapla: {
      id: 'shapla', level: 'green', caseId: 'GS-4823', wait: 3,
      name: { bn: 'শাপলা', en: 'Shapla' },
      age: 3, ageUnit: 'y', sex: 'f', pregnantWeeks: null,
      extra: { bn: 'মা: রোকসানা', en: 'Mother: Roksana' },
      village: { bn: 'গোপালপুর', en: 'Gopalpur' },
      phone: '01923-•••771',
      complaint: { bn: 'কাশি, সর্দি, হালকা জ্বর', en: 'Cough, runny nose, mild fever' },
      transcript: {
        bn: 'শাপলা, বয়স তিন বছর। দুই দিন ধরে কাশি আর সর্দি, সাথে হালকা জ্বর। খাওয়া-দাওয়া করছে, খেলাধুলাও করছে। বমি নেই। মা দোকান থেকে অ্যান্টিবায়োটিক সিরাপ আনতে চাইছেন।',
        en: 'Shapla, three years old. Cough and runny nose for two days, with a mild fever. She is eating and playing. No vomiting. Her mother wants to buy an antibiotic syrup from the shop.'
      },
      symptoms: [
        { bn: 'দুই দিন ধরে কাশি', en: 'Cough for 2 days' },
        { bn: 'সর্দি', en: 'Runny nose' },
        { bn: 'হালকা জ্বর', en: 'Mild fever' }
      ],
      negatives: [
        { bn: 'খাচ্ছে ও খেলছে', en: 'Eating and playing' },
        { bn: 'বমি নেই', en: 'No vomiting' }
      ],
      protocol: { bn: 'শিশু ২ মাস থেকে ৫ বছর · WHO IMCI', en: 'Child 2 months to 5 years · WHO IMCI' },
      questions: [
        { q: { bn: 'কিছু পান করতে পারছে না?', en: 'Unable to drink?' }, a: 'no' },
        { q: { bn: 'যা খায় সব বমি করে দেয়?', en: 'Vomits everything?' }, a: 'no' },
        { q: { bn: 'খিঁচুনি হয়েছে?', en: 'Has had convulsions?' }, a: 'no' },
        { q: { bn: 'নিস্তেজ বা অজ্ঞান?', en: 'Lethargic or unconscious?' }, a: 'no' },
        { q: { bn: 'শ্বাস নিলে বুকের নিচের অংশ দেবে যায়?', en: 'Chest indrawing?' }, a: 'no' }
      ],
      vitals: [
        { k: 'rr', v: '32', u: '/min', f: 'normal', note: { bn: '১ থেকে ৫ বছরে ৪০ বা বেশি হলে দ্রুত শ্বাস', en: 'Fast if 40 or more at 1 to 5 years' } },
        { k: 'temp', v: '37.9', u: '°C', f: 'mildFever' },
        { k: 'spo2', v: '97', u: '%', f: 'normal' },
        { k: 'pulse', v: '112', u: '/min', f: 'normal' },
        { k: 'weight', v: '13.2', u: 'kg', f: 'none' },
        { k: 'muac', v: '14.6', u: 'cm', f: 'normal' },
        { k: 'rdt', v: { bn: 'নেগেটিভ', en: 'Negative' }, u: '', f: 'normal', note: { bn: 'সুনামগঞ্জ ম্যালেরিয়া-প্রবণ জেলা', en: 'Sunamganj is a malaria-endemic district' } }
      ],
      result: {
        title: { bn: 'সাধারণ কাশি-সর্দি, নিউমোনিয়ার লক্ষণ নেই', en: 'Cough or cold, no signs of pneumonia' },
        line: { bn: 'অ্যান্টিবায়োটিক লাগবে না। বাড়িতে যত্ন নিলেই চলবে।', en: 'No antibiotic needed. Care at home is enough.' },
        reasons: [
          { t: { bn: 'কোনো সাধারণ বিপদচিহ্ন নেই', en: 'No general danger signs' }, src: 'WHO IMCI 2014' },
          { t: { bn: 'শ্বাসের হার ৩২/মিনিট; এই বয়সে দ্রুত শ্বাসের সীমা ৪০', en: 'Breathing 32/min; fast breathing at this age starts at 40' }, src: 'WHO IMCI 2014' },
          { t: { bn: 'বুক দেবে যাওয়া নেই, অক্সিজেন ৯৭%, ম্যালেরিয়া পরীক্ষা নেগেটিভ', en: 'No chest indrawing, oxygen 97%, malaria test negative' }, src: 'WHO IMCI 2014' }
        ],
        actions: [
          { bn: 'মাকে বুঝিয়ে বলুন কেন অ্যান্টিবায়োটিক লাগবে না।', en: 'Explain to the mother why no antibiotic is needed.' },
          { bn: 'বেশি করে পানি ও স্বাভাবিক খাবার দিতে বলুন; গলার আরামে কুসুম গরম পানি।', en: 'Give extra fluids and normal food; warm water to soothe the throat.' },
          { bn: 'শ্বাস দ্রুত হলে, পান করতে না পারলে বা অবস্থা খারাপ হলে সাথে সাথে আসবেন; ৫ দিনে না সারলে আবার দেখাবেন।', en: 'Come back at once if breathing gets fast, she cannot drink or gets worse; return in 5 days if not better.' }
        ],
        engine: { bn: 'বিপদচিহ্ন নিয়ম: নেই · IMCI: নিউমোনিয়া নয় · অ্যান্টিবায়োটিক এড়ানো গেল', en: 'Danger-sign rules: none · IMCI: no pneumonia · Antibiotic avoided' }
      },
      primary: 'advice',
      sms: {
        bn: 'গ্রামসেবা: শাপলার মা, শাপলার নিউমোনিয়ার লক্ষণ নেই, অ্যান্টিবায়োটিক লাগবে না। বেশি পানি ও খাবার দিন। শ্বাস দ্রুত হলে, পান করতে না পারলে বা অবস্থা খারাপ হলে সাথে সাথে ক্লিনিকে আসুন। ৫ দিনে না সারলে আবার আসুন।',
        en: 'GramSeba: Shapla\'s mother, Shapla has no signs of pneumonia and does not need an antibiotic. Give her extra fluids and food. Come to the clinic at once if her breathing gets fast, she cannot drink or she gets worse. Come back in 5 days if she is not better.'
      }
    }
  };

  GS.order = ['rahima', 'karim', 'shapla'];

  /* Extra sample referrals shown only on the doctor dashboard */
  GS.moreReferrals = [
    { id: 'jahanara', level: 'red', name: { bn: 'জাহানারা খাতুন', en: 'Jahanara Khatun' }, age: 67, sex: 'f',
      title: { bn: 'শ্বাসকষ্ট, SpO₂ ৮৯%', en: 'Breathless, SpO₂ 89%' }, clinic: { bn: 'নওগাঁও কমিউনিটি ক্লিনিক', en: 'Naogaon Community Clinic' },
      ago: 52, status: 'arriving' },
    { id: 'rafiq', level: 'yellow', name: { bn: 'রফিক', en: 'Rafiq' }, age: 2, sex: 'm',
      title: { bn: 'দ্রুত শ্বাস ৫২/মিনিট (নিউমোনিয়ার লক্ষণ)', en: 'Fast breathing 52/min (pneumonia signs)' }, clinic: { bn: 'চরপাড়া কমিউনিটি ক্লিনিক', en: 'Charpara Community Clinic' },
      ago: 118, status: 'advised' },
    { id: 'sumi', level: 'yellow', name: { bn: 'সুমি আক্তার', en: 'Sumi Akter' }, age: 22, sex: 'f',
      title: { bn: 'প্রসবের ৩ দিন পর জ্বর ৩৮.৪°C', en: 'Fever 38.4°C, 3 days after delivery' }, clinic: { bn: 'গোপালপুর কমিউনিটি ক্লিনিক', en: 'Gopalpur Community Clinic' },
      ago: 176, status: 'advised' }
  ];
})();
