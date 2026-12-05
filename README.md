<p align="center">
  <img src="assets/img/logo.svg" width="76" height="76" alt="GramSeba logo">
</p>

<h1 align="center">GramSeba · গ্রামসেবা</h1>

<p align="center">
  <b>Bangla voice triage for village health workers</b><br>
  বাংলায় বলুন · ঝুঁকি বুঝুন · সময়মতো রেফার করুন<br>
  <sub>Aethermind 2026 · Category 2.2 Medical &amp; Healthcare · SDG 3.8 Universal health coverage</sub>
</p>

<p align="center">
  <a href="https://cerulean-praline-403a34.netlify.app/"><b>Live mockup</b></a> ·
  <a href="https://cerulean-praline-403a34.netlify.app/app/">Health worker app</a> ·
  <a href="https://cerulean-praline-403a34.netlify.app/dashboard/?case=rahima">Doctor dashboard</a> ·
  <a href="https://cerulean-praline-403a34.netlify.app/dashboard/#overview">Upazila overview</a> ·
  <a href="docs/research.md">Research and references</a>
</p>

> [!IMPORTANT]
> **This is the Round 1 static mockup.** Every flow is simulated with scripted data, and every person, place and number in it is fictional. This repository contains **no backend, database, API or AI code**, as Aethermind rule 5.3 requires before **11 December 2026, 12:00 PM**. The AI pipeline described below is our plan for the build phase (11 to 20 December).

<p align="center">
  <img src="docs/screenshots/02-voice-bn.png" width="230" alt="Bangla voice note turned into symptoms">
  &nbsp;
  <img src="docs/screenshots/05-result-refer-now.png" width="230" alt="Red result: Refer now, possible severe pre-eclampsia, with reasons">
  &nbsp;
  <img src="docs/screenshots/06-teleconsult.png" width="230" alt="One-tap teleconsult sent as 2 SMS when there is no internet">
</p>

## The problem

Two in three Bangladeshis live in villages. The first person they see is usually a community clinic worker, an NGO health worker or an informal village doctor, and none of them has help deciding who is in danger. Serious cases are spotted late, and simple ones cost families a trip, a fee and often an unneeded antibiotic.

| Fact | Source |
|---|---|
| **68.3%** of Bangladeshis (about 116 million people) live in rural areas | BBS Census 2022, via [The Business Standard](https://www.tbsnews.net/node/613834) |
| **30,311** doctors serve in government hospitals, against **88,909** needed | [The Business Standard, Sep 2026](https://www.tbsnews.net/bangladesh/only-30311-doctors-serving-govt-hospitals-against-88909-needed-health-minister-1535716) |
| **65%+** of people get first-line care mainly from about **185,000** informal village doctors | [Billah et al., J Glob Health 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6125986/) |
| Only **40%** of pneumonia drugs and **15%** of diarrhoea drugs given by village doctors matched guidelines in a rural study | [Billah et al., J Glob Health 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6125986/) |
| Unmet healthcare need is **68%** in rural areas against **59%** in cities; **79%** of health spending is out of pocket | [BIDS study, The Financial Express, May 2026](https://thefinancialexpress.com.bd/national/unmet-healthcare-needs-persist-in-bangladesh-as-oop-spending-soars-to-79pc-bids-study) |
| **35%** of rural mothers get the recommended 4+ antenatal visits, against **57%** in cities | [BDHS 2022 key indicators](https://www.dhsprogram.com/pubs/pdf/PR148/PR148.pdf) |
| Posted doctors are often absent: Ministry estimates put average absence at **58.7%** | [Islam et al., PLOS Glob Public Health 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10994372/) |

## What GramSeba does

GramSeba is a tool for the **health worker**, not a symptom checker for the patient. It adds the missing decision step to networks that already exist: about 13,000 community health care providers (CHCPs) at 14,000+ community clinics, 37,000 government health and family welfare assistants, about 50,000 BRAC Shasthya Shebikas and about 185,000 village doctors and drug sellers.

1. **Speak in Bangla.** The worker describes the patient in everyday Bangla. Danger words are highlighted and turned into structured symptoms.
2. **Check danger signs.** The right WHO protocol asks only the questions the voice note left open.
3. **Measure vitals.** BP, temperature, pulse, SpO₂, breathing rate and weight from any standard device. No special hardware.
4. **Get a decision.** **Refer now** (red), **Clinic visit** (yellow) or **Home care** (green), with each reason and the guideline behind it. Works offline.
5. **Refer and follow up.** One tap sends the Upazila doctor a one-screen case summary, as 2 SMS if there is no data. The patient gets a Bangla SMS or an automated voice call on any phone.

GramSeba is decision support for trained health workers. It does not diagnose, and every red case is reviewed by a doctor.

## Try the mockup

The health worker app runs in any phone browser. On a laptop it opens in a phone frame next to a demo guide that explains each step and the research behind it. Switch between **বাংলা** and **English** at the top.

| Demo case | What the worker records | Result | Guideline | Open |
|---|---|---|---|---|
| **Rahima Begum**, 34, 30 weeks pregnant | Severe headache and blurred vision, swollen hands and face, upper abdominal pain, BP 164/112 (repeat 162/110) | **Refer now** (red): possible severe pre-eclampsia. One-tap teleconsult to the Upazila doctor | WHO pre-eclampsia recommendations 2011, WHO PCPNC 2015 | [Start](<https://cerulean-praline-403a34.netlify.app/app/#rahima/home>) |
| **Karim Mia**, 58, farmer, smokes bidi | Months of headache and dizziness, BP 168/102 (repeat 166/100), no danger signs | **Clinic visit** (yellow): stage 2 high blood pressure. Booked at the Upazila NCD corner within 7 days | WHO HEARTS, WHO PEN | [Start](<https://cerulean-praline-403a34.netlify.app/app/#karim/home>) |
| **Shapla**, 3 | Cough and cold for 2 days, temperature 37.9 °C, breathing 32/min (below the cut-off of 40), malaria test negative | **Home care** (green): no signs of pneumonia, **no antibiotic** | WHO IMCI 2014 | [Start](<https://cerulean-praline-403a34.netlify.app/app/#shapla/home>) |

Direct links to each step of the red case: [voice note](<https://cerulean-praline-403a34.netlify.app/app/#rahima/voice>) · [danger signs](<https://cerulean-praline-403a34.netlify.app/app/#rahima/danger>) · [vitals](<https://cerulean-praline-403a34.netlify.app/app/#rahima/vitals>) · [result](<https://cerulean-praline-403a34.netlify.app/app/#rahima/result>) · [teleconsult](<https://cerulean-praline-403a34.netlify.app/app/#rahima/teleconsult>) · [patient SMS](<https://cerulean-praline-403a34.netlify.app/app/#rahima/sms>) · [doctor's view](<https://cerulean-praline-403a34.netlify.app/dashboard/?case=rahima>)

A 3-minute click path for the demo video is in [docs/demo-script.md](docs/demo-script.md).

## Screens

| Bangla voice note | Danger signs | Vitals | Refer now |
|---|---|---|---|
| ![Voice note in Bangla](docs/screenshots/02-voice-bn.png) | ![Danger-sign questions](docs/screenshots/03-danger-signs.png) | ![Vitals entry](docs/screenshots/04-vitals.png) | ![Red result with reasons](docs/screenshots/05-result-refer-now.png) |
| **Teleconsult over SMS** | **Patient SMS** | **Clinic visit** | **Home care** |
| ![Teleconsult status](docs/screenshots/06-teleconsult.png) | ![Bangla SMS on a button phone](docs/screenshots/07-patient-sms.png) | ![Yellow result](docs/screenshots/08-result-clinic-visit.png) | ![Green result, no antibiotic](docs/screenshots/09-result-home-care.png) |

**Doctor dashboard:** red cases first, with vitals, a case summary, why the case was flagged and a protocol reminder.

![Doctor dashboard with the referral queue](docs/screenshots/10-doctor-dashboard.png)

**Upazila overview:** SDG 3.8 indicators the Upazila health office can track (sample data).

![Upazila overview with weekly triage chart and clinic table](docs/screenshots/11-upazila-overview.png)

## How this mockup is built

- Plain **HTML, CSS and JavaScript**. No framework, no build step, no package install.
- **No network calls.** Fonts and icons are self-hosted, and there is no analytics, tracker or CDN.
- **No microphone, no speech recognition and no triage logic.** The transcript, symptoms and results are scripted for each demo case in [`assets/js/data.js`](assets/js/data.js), and the voice recording, teleconsult and SMS steps are animations.
- **Bangla first.** Every screen is written in Bangla and English, with Bangla digits in Bangla mode. The only thing saved in the browser is the language choice (`localStorage`), never patient data.
- **Built for cheap phones.** Large tap targets, high-contrast colour plus icon plus label for every risk level, and a layout that works on a 360 px wide screen.

```
index.html          Landing page for judges: problem, flow, screens, evidence, plan, business
app/                Health worker app (phone UI), 3 demo cases, Bangla and English
dashboard/          Doctor referral queue and Upazila overview
assets/js/data.js   All fictional demo data (patients, vitals, results, referrals)
assets/js/common.js Language switch, Bangla digits, shared helpers
assets/js/icons.js  Lucide icons bundled as SVG paths
assets/fonts/       Noto Sans Bengali, self-hosted (SIL OFL 1.1)
docs/               References, demo script and screenshots
```

### Run it locally

```bash
git clone https://github.com/iftekharahmed7/gramseba.git
cd gramseba
python3 -m http.server 8000
# open http://localhost:8000
```

Any static file server works.

## Plan for the build phase (11 to 20 December)

Nothing in this section exists in the repository yet. It is the plan the team will build and commit during the official build window.

```mermaid
flowchart LR
  subgraph Phone["Health worker's Android phone, works offline"]
    A["Bangla voice and vitals"] --> B["Speech to text: Whisper fine-tuned on Bangla medical speech, on the phone"]
    B --> C["Symptom extraction: Bangla lexicon, synonyms and negation"]
    C --> D["Triage engine: WHO rules plus a risk model that can raise a level but never lower a danger sign"]
    D --> E["Result, reasons and next steps in Bangla"]
  end
  E -- "sync when online, 2 SMS when not" --> F["Server: FastAPI and PostgreSQL, case store and audit log"]
  F --> G["Doctor dashboard: red cases first, AI case summary"]
  F --> H["SMS and voice gateway: follow-up on the patient's basic phone"]
  F --> I["Upazila dashboard: SDG 3.8 indicators, FHIR and DHIS2 export"]
```

| Part | In this Round 1 mockup | Built from 11 December |
|---|---|---|
| Bangla voice input | Scripted transcript, microphone never used | On-phone speech recognition (open-source Whisper, fine-tuned) |
| Symptom extraction | Pre-written symptom chips | Bangla symptom extraction with negation ("no fits", "no bleeding") |
| Triage result | Fixed result for each demo case | WHO rules engine plus risk model, tested on clinician-written cases |
| Offline and sync | Simulated status bar | Encrypted local store (IndexedDB) and sync queue |
| Teleconsult over SMS | Animated status steps | SMS gateway and compressed case packet |
| Doctor and Upazila dashboards | Static sample data | Live referral queue, replies and indicators |

Planned stack: React PWA with IndexedDB, FastAPI, PostgreSQL, ONNX Runtime for the on-phone model, and open-source Whisper. Safety rule: the model can raise a risk level but never lower a WHO danger sign, and every rule is tested on clinician-written cases before any pilot.

## Clinical basis

Each demo result follows a published WHO guideline:

- **Pregnancy:** WHO recommendations for prevention and treatment of pre-eclampsia and eclampsia (2011); BP of 160/110 or higher counts as severe hypertension. Danger signs (severe headache, blurred vision) from WHO *Pregnancy, Childbirth, Postpartum and Newborn Care* (PCPNC, 3rd edition, 2015).
- **Children:** WHO *Integrated Management of Childhood Illness* (IMCI) chart booklet (2014). In a child aged 1 to 5 years, 40 breaths a minute or more is fast breathing. Sunamganj is malaria-endemic, so fever gets a rapid malaria test.
- **Blood pressure:** WHO HEARTS technical package and WHO PEN protocols.

A clinician will review every rule before any pilot. All three cases in the demo are illustrative composites, not real patients.

## Research behind the design

| Finding | Why it matters for GramSeba | Source |
|---|---|---|
| A guideline-based digital algorithm cut antibiotic prescribing from **70.1% to 23.2%** in 40 Tanzanian clinics (28,243 children), with clinical failure unchanged (3.7% vs 3.8%) | Digital triage can make care safer and cut needless antibiotics at scale | Tan R et al. *Nat Med* 2024;30:76–85 ([link](https://www.nature.com/articles/s41591-023-02633-9)) |
| An electronic algorithm for febrile children: clinical failure **2.3% vs 4.1%**, antibiotics **11.5% vs 29.7%** | Same effect in a randomised trial | Keitel K et al. *PLoS Med* 2017;14(10):e1002411 ([link](https://pmc.ncbi.nlm.nih.gov/articles/PMC5653205/)) |
| Health-worker home BP monitoring and referral in rural Bangladesh, Pakistan and Sri Lanka lowered systolic BP **5.2 mmHg** more than usual care | The yellow blood-pressure pathway works in our setting | Jafar TH et al. *N Engl J Med* 2020;382:717–26 ([link](https://pubmed.ncbi.nlm.nih.gov/32074419/)) |
| Whisper-small fine-tuned on 57.6 hours of Bangla and Sylheti medical speech reached **9.05%** word error (20.2% on noisy audio) | Bangla medical speech recognition is now usable | Kabir S et al. arXiv:2406.12931, 2024 ([link](https://arxiv.org/abs/2406.12931)) |
| Village doctors are the first contact for most rural people, and **80%** of those surveyed were trained by drug companies | They need guidance and a referral path that keeps them in the loop | Billah SM et al. *J Glob Health* 2018;8(2):020413 ([link](https://pmc.ncbi.nlm.nih.gov/articles/PMC6125986/)) |
| Health workers in rural Bangladesh found a tablet app easy to use; power cuts and unstable internet were the main barriers | GramSeba is offline first, with SMS as the fallback | Ferdous TE et al. *Nutrients* 2024;16(20):3429 ([link](https://pubmed.ncbi.nlm.nih.gov/39458424/)) |
| Text interfaces were unusable for first-time low-literacy users, and speech worked better than keypads for low-literacy health workers | Voice, not forms | Medhi I et al. *ACM TOCHI* 2011; Sherwani J et al. *ICTD* 2009 |
| Patient-facing symptom checkers triage correctly only **49% to 90%** of the time | A trained worker plus vitals plus rules, not a chatbot for patients | Wallace W et al. *NPJ Digit Med* 2022;5:118 |
| A Cochrane review of 8 trials rates the evidence for mobile decision support as uncertain | We will measure outcomes from day one of the pilot | Agarwal S et al. *Cochrane Database Syst Rev* 2021;7:CD012944 |

The full list of 33+ sources, with links, is in [docs/research.md](docs/research.md).

## Why it is different

| What a village health worker needs | 16263 hotline | BRAC mPower / OpenSRP | CMED Health | Jeeon | Maya | **GramSeba (planned)** |
|---|---|---|---|---|---|---|
| Used by the health worker, not the patient | No | Yes | Yes | Yes | No | **Yes** |
| Bangla voice input | Phone call | No | No | No | Text chat | **Yes** |
| Works offline | Needs a call | Yes | Not stated | No | No | **Yes** |
| Risk level from symptoms and vitals | No | No | Screening only | No | Basic Q&A | **Yes, WHO rules plus a risk model** |
| Structured case summary for a doctor | No | No | Yes | Photos and notes | No | **Yes** |
| Follow-up on basic phones | SMS prescription | No | Not stated | No | No | **Yes, SMS or voice call** |
| No special hardware | Yes | Yes | No (IoT kits) | Yes | Yes | **Yes, any BP cuff** |

From public sources opened on 5 December 2026: 16263 ([Prothom Alo](https://en.prothomalo.com/bangladesh/gdmucoatn3)), mPower/OpenSRP ([Google Open Health Stack](https://developers.google.com/open-health-stack/stories/mpower)), CMED ([MIT Solve](https://solve.mit.edu/solutions/86959)), Jeeon ([The Daily Star](https://tds-images.thedailystar.net/backpage/striving-better-rural-healthcare-1464208)), Maya ([TechCrunch](https://techcrunch.com/2021/02/08/bangladesh-based-maya-a-startup-focused-on-accessible-healthcare-raises-2-2-million-seed-round)). "Not stated" means the sources do not say.

## Business model and SDG 3.8

Health programmes pay; patients pay nothing.

- **Programme licence:** NGOs, Upazila and district health offices and clinic chains pay about **BDT 300 per active health worker per month**, roughly 1 taka per triage at about 15 patients a day.
- **Drug-shop tier:** village doctors and drug sellers pay about BDT 150 a month for guideline advice and a referral path that keeps them in the loop.
- **Teleconsult commission:** 10% of paid private consults booked through GramSeba. Referrals to public doctors stay free.

These prices are planning assumptions to test in a pilot (one Sunamganj upazila, 30 health workers, March to August 2027). The pitch deck has the unit economics.

| Pilot indicator (6 months) | SDG link | Target |
|---|---|---|
| Patients triaged by GramSeba workers | 3.8.1 | 10,000 |
| Red cases seen by a doctor within 24 hours | 3.1 · 3.8.1 | 80% or more |
| Follow-ups completed after an SMS reminder | 3.8.1 | 70% or more |
| Green cases leaving partner drug shops with an antibiotic | 3.d · 3.8.2 | below 10% |
| Red cases caught on clinician-written test cases | Safety | 95% or more |

## Tools and AI used

As Aethermind rule 7.2 asks, this is every AI tool, outside service and open-source tool we used.

| Tool | Kind | What we used it for | Shipped in the site? |
|---|---|---|---|
| [Claude](https://claude.ai) (Anthropic), including Claude Code | AI assistant | Research search and fact-checking, drafting the Bangla and English copy, writing the HTML, CSS and JavaScript of this mockup, and drafting this README | No. The site has no AI code and calls no AI API |
| [Noto Sans Bengali](https://fonts.google.com/noto/specimen/Noto+Sans+Bengali) | Open-source font, SIL OFL 1.1 | All Bangla and Latin text, self-hosted in `assets/fonts/` ([licence](assets/fonts/OFL.txt)) | Yes |
| [Lucide](https://lucide.dev) | Open-source icons, ISC licence | Interface icons, bundled as SVG paths in `assets/js/icons.js` | Yes |
| [Playwright](https://playwright.dev) with Google Chrome | Open-source browser automation, Apache 2.0 | Taking the screenshots and checking every page for console errors | No, development only |
| [Pillow](https://python-pillow.org) | Open-source imaging library | Resizing the screenshots | No, development only |
| [Netlify](https://www.netlify.com) | Hosting | Serving this static site (Netlify Drop) | Hosting only |

**Images and video:** there are no AI-generated photos, illustrations or video in this repository. The screenshots are captures of this mockup. The logo and favicon are simple SVG shapes that we wrote as code with help from Claude.

## Team

**Team GramSeba**, Aethermind 2026, BRAC University Computer Club.

## License

Code and content: [MIT](LICENSE). Noto Sans Bengali is under the [SIL Open Font License 1.1](assets/fonts/OFL.txt), and Lucide icons are under the [ISC licence](assets/js/LUCIDE-LICENSE.txt).

All people, places and numbers in the demo are fictional composites. GramSeba is decision support for trained health workers, not a diagnosis.
