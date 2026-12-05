# Research and references

Every number in the mockup, the landing page and the pitch deck comes from a source below. All sources were opened on 5 December 2026. Links point to the open-access version where one exists.

Back to the [README](../README.md).

## 1. Clinical guidelines behind the demo results

The three demo results are scripted, but each one follows a published WHO rule. A clinician will review every rule before any pilot.

| Demo case | Rule used | Guideline |
|---|---|---|
| Rahima, 30 weeks pregnant: **Refer now** | BP of 160/110 or higher in pregnancy is severe hypertension; with severe headache, visual disturbance or upper abdominal pain it points to severe pre-eclampsia, which needs urgent referral (magnesium sulfate, antihypertensive, planned delivery) | WHO recommendations for prevention and treatment of pre-eclampsia and eclampsia. Geneva: WHO, 2011 |
| Rahima: danger signs | Severe headache and blurred vision are pregnancy danger signs that need urgent care | WHO. Pregnancy, Childbirth, Postpartum and Newborn Care: a guide for essential practice (PCPNC), 3rd edition. Geneva: WHO, 2015 |
| Karim, 58: **Clinic visit** | BP above 160/100 on two readings with no danger signs (no chest pain, one-sided weakness or sudden severe headache): not an emergency, but start treatment and see a doctor within 7 days; smoking adds risk | WHO HEARTS technical package for cardiovascular disease management in primary health care (2016); WHO Package of Essential Noncommunicable (PEN) Disease Interventions for primary health care (2020) |
| Shapla, 3: **Home care** | In a child aged 12 months to 5 years, fast breathing is 40 breaths a minute or more. Cough or cold with no fast breathing, no chest indrawing and no general danger signs is managed at home with no antibiotic. In a malaria-endemic area such as Sunamganj, fever needs a rapid malaria test | WHO Integrated Management of Childhood Illness (IMCI) chart booklet, 2014 |

## 2. Key studies

1. **Tan R, Kavishe G, Luwanda LB, et al.** A digital health algorithm to guide antibiotic prescription in pediatric outpatient care: a cluster randomized controlled trial. *Nat Med* 2024;30:76–85. [nature.com/articles/s41591-023-02633-9](https://www.nature.com/articles/s41591-023-02633-9)
   40 Tanzanian primary care facilities, 28,243 children (DYNAMIC trial of ePOCT+). Antibiotic prescribing at the first visit fell from 70.1% to 23.2%, and clinical failure stayed level (3.7% vs 3.8%).
2. **Keitel K, Kagoro F, Samaka J, et al.** A novel electronic algorithm using host biomarker point-of-care tests for the management of febrile illnesses in Tanzanian children (e-POCT): a randomized, controlled non-inferiority trial. *PLoS Med* 2017;14(10):e1002411. [PMC5653205](https://pmc.ncbi.nlm.nih.gov/articles/PMC5653205/)
   3,192 febrile children. Clinical failure 2.3% vs 4.1%; antibiotics prescribed 11.5% vs 29.7%.
3. **Shao AF, Rambaud-Althaus C, Samaka J, et al.** New algorithm for managing childhood illness using mobile technology (ALMANACH): a controlled non-inferiority study on clinical outcome and antibiotic use in Tanzania. *PLoS One* 2015;10(7):e0132316.
   1,465 children. Antibiotic prescription 15.4% vs 84.3%; cure 97.3% vs 92.0%.
4. **Jafar TH, Gandhi M, de Silva HA, et al.** A community-based intervention for managing hypertension in rural South Asia (COBRA-BPS). *N Engl J Med* 2020;382:717–26. [PubMed 32074419](https://pubmed.ncbi.nlm.nih.gov/32074419/)
   2,645 adults in 30 rural communities in Bangladesh, Pakistan and Sri Lanka. Home BP monitoring and referral by community health workers lowered systolic BP 5.2 mmHg more than usual care over 2 years.
5. **Kabir S, Nahar N, Saha S, Rashid M.** Automatic speech recognition for biomedical data in Bengali language. arXiv:2406.12931, 2024. [arxiv.org/abs/2406.12931](https://arxiv.org/abs/2406.12931)
   Whisper-small fine-tuned on a 57.6-hour Bangla and Sylheti medical speech corpus reached 9.05% word error rate, and 20.21% on noisy audio. This is the starting point for our on-phone speech model.
6. **Billah SM, Hoque DME, Rahman M, et al.** Feasibility of engaging "village doctors" in the Community-based Integrated Management of Childhood Illness (C-IMCI): experience from rural Bangladesh. *J Glob Health* 2018;8(2):020413. [PMC6125986](https://pmc.ncbi.nlm.nih.gov/articles/PMC6125986/)
   About 185,000 village doctors; more than 65% of people get first-line care mainly from them; 80% of those surveyed were trained by drug companies.
7. **Ferdous TE, Jaman MJ, Siddique AB, et al.** Feasibility of employing mHealth in delivering preventive nutrition interventions in rural Bangladesh. *Nutrients* 2024;16(20):3429. [PubMed 39458424](https://pubmed.ncbi.nlm.nih.gov/39458424/)
   Community health workers found the tablet app easy to use; charging during power cuts and unstable internet were the main barriers. This is why GramSeba is offline first.
8. **Islam MR, Angell B, Naher N, et al.** Who is absent and why? Factors affecting doctor absenteeism in Bangladesh. *PLOS Glob Public Health* 2024;4(4):e0003040. [PMC10994372](https://pmc.ncbi.nlm.nih.gov/articles/PMC10994372/)
   Ministry estimates put average doctor absence at 58.7%; 26% of 308 surveyed doctors did not complete their rural posting without a break.
9. **Agarwal S, Glenton C, Tamrat T, et al.** Decision-support tools via mobile devices to improve quality of care in primary healthcare settings. *Cochrane Database Syst Rev* 2021;7:CD012944.
   Evidence across 8 trials is rated uncertain, so the pilot measures outcomes from day one.
10. **Wallace W, Chan C, Chidambaram S, et al.** The diagnostic and triage accuracy of digital and online symptom checker tools: a systematic review. *NPJ Digit Med* 2022;5:118.
    Patient-facing symptom checkers triaged correctly only 49% to 90% of the time, which is why GramSeba supports a trained worker with vitals and rules instead of a patient chatbot.

## 3. The problem in Bangladesh

| Fact | Source |
|---|---|
| 68.3% of the population (about 116 million people) is rural | BBS Population and Housing Census 2022, via [The Business Standard](https://www.tbsnews.net/node/613834) |
| 30,311 doctors serve in government hospitals, against 88,909 needed | [The Business Standard, September 2026](https://www.tbsnews.net/bangladesh/only-30311-doctors-serving-govt-hospitals-against-88909-needed-health-minister-1535716) |
| Unmet healthcare need 68% rural vs 59% urban; 79% of health spending is out of pocket | [BIDS study, The Financial Express, May 2026](https://thefinancialexpress.com.bd/national/unmet-healthcare-needs-persist-in-bangladesh-as-oop-spending-soars-to-79pc-bids-study) |
| 35% of rural mothers vs 57% of urban mothers had 4 or more antenatal visits | Bangladesh Demographic and Health Survey 2022, key indicators report, section 5.1 ([PDF](https://www.dhsprogram.com/pubs/pdf/PR148/PR148.pdf)) |
| 14,000+ community clinics, each run by a community health care provider | [WHO Bangladesh: strengthening community-based health services](https://www.who.int/bangladesh/activities/strengthening-community-based-health-services) |
| About 13,000 CHCPs, 37,000 health and family welfare assistants and about 50,000 BRAC Shasthya Shebikas | [Exemplars in Global Health: community health workers in Bangladesh](https://www.exemplars.health/topics/community-health-workers/bangladesh/what-did-bangladesh-do) |
| Non-communicable diseases are now the main burden, and high blood pressure is often untreated | [World Economic Forum, September 2026](https://www.weforum.org/stories/health-and-healthcare-systems/how-bangladesh-shifting-health-care-approach-noncommunicable-diseases/) |

## 4. Existing alternatives

| Product | Source |
|---|---|
| Shasthya Batayan 16263 (government health hotline) | [Prothom Alo, January 2026](https://en.prothomalo.com/bangladesh/gdmucoatn3) |
| BRAC mPower / OpenSRP | [Google Open Health Stack case study](https://developers.google.com/open-health-stack/stories/mpower) |
| CMED Health (SuSastho) | [MIT Solve](https://solve.mit.edu/solutions/86959) |
| Jeeon | [The Daily Star](https://tds-images.thedailystar.net/backpage/striving-better-rural-healthcare-1464208) |
| Maya | [TechCrunch, February 2021](https://techcrunch.com/2021/02/08/bangladesh-based-maya-a-startup-focused-on-accessible-healthcare-raises-2-2-million-seed-round) |

## 5. Pitch deck reference list (33 sources)

The pitch deck cites these by number.

1. BBS Population and Housing Census 2022 (68.3% rural), via The Business Standard, tbsnews.net/node/613834.
2. The Business Standard, September 2026: 30,311 doctors in government hospitals vs 88,909 needed (health minister).
3. Islam MR, Angell B, Naher N, et al. Who is absent and why? Factors affecting doctor absenteeism in Bangladesh. PLOS Glob Public Health 2024;4(4):e0003040.
4. Billah SM, Hoque DME, Rahman M, et al. Feasibility of engaging "village doctors" in C-IMCI: experience from rural Bangladesh. J Glob Health 2018;8(2):020413.
5. BIDS study on unmet healthcare need and out-of-pocket spending, The Financial Express, May 2026.
6. Khan S, Siddique AB, Jabeen S, et al. Preeclampsia and eclampsia-specific maternal mortality in Bangladesh. J Glob Health 2023;13:07003.
7. Shimul MMH, Haque FA, Khandker S. Inappropriate dispensing of antibiotics in urban and rural pharmacies in Dhaka. Aten Primaria 2026;58(1):103342.
8. World Economic Forum, September 2026: How Bangladesh is shifting its approach to non-communicable diseases (WHO and national survey data).
9. WHO Bangladesh. Strengthening community-based health services (14,000+ community clinics).
10. Exemplars in Global Health. Community health workers in Bangladesh: what did Bangladesh do?
11. Kabir S, Nahar N, Saha S, et al. Automatic speech recognition for biomedical data in Bengali language. arXiv:2406.12931, 2024.
12. Ahmed M, Kashem MA, Rahman M, Khatun S. Risk factors of maternal health in remote areas using IoT. LNEE vol 632, Springer 2020; UCI dataset 863, Maternal Health Risk.
13. WHO CVD Risk Chart Working Group. WHO cardiovascular disease risk charts: revised models for 21 global regions. Lancet Glob Health 2019;7(10):e1332–45.
14. WHO. IMCI chart booklet (2014); Pregnancy, Childbirth, Postpartum and Newborn Care (PCPNC, 2015); HEARTS technical package (2016).
15. Medhi I, Patnaik S, Brunskill E, et al. Designing mobile interfaces for novice and low-literacy users. ACM TOCHI 2011;18(1):2.
16. Sherwani J, Palijo S, Mirza S, et al. Speech vs. touch-tone: telephony interfaces for information access by low literate users. Proc ICTD 2009:447–57.
17. Ramjee P, Chhokar M, Sachdeva B, et al. ASHABot: an LLM-powered chatbot to support the informational needs of community health workers. CHI 2025; arXiv:2409.10913.
18. Ferdous TE, Jaman MJ, Siddique AB, et al. Feasibility of employing mHealth in delivering preventive nutrition interventions in rural Bangladesh. Nutrients 2024;16(20):3429.
19. Odendaal WA, Anstey Watkins J, Leon N, et al. Health workers' perceptions and experiences of using mHealth technologies. Cochrane Database Syst Rev 2020;3:CD011942.
20. Wallace W, Chan C, Chidambaram S, et al. The diagnostic and triage accuracy of digital and online symptom checker tools: a systematic review. NPJ Digit Med 2022;5:118.
21. MIT Solve. CMED Health: Digital GP model (SuSastho).
22. Google Open Health Stack. mPower and OpenSRP FHIR app for BRAC CHWs.
23. The Daily Star. Striving for better rural healthcare (Jeeon).
24. Prothom Alo, January 2026. Shasthya Batayan 16263 in crisis.
25. TechCrunch, February 2021. Bangladesh-based Maya raises $2.2M seed round.
26. WHO India, 2022. India's 1 million ASHA workers win Global Health Leaders Award.
27. WHO UHC Partnership. Bangladesh UHC flyer 2024 (service coverage index 52 in 2023).
28. Shao AF, Rambaud-Althaus C, Samaka J, et al. New algorithm for managing childhood illness using mobile technology (ALMANACH). PLoS One 2015;10(7):e0132316.
29. Tan R, Kavishe G, Luwanda LB, et al. A digital health algorithm to guide antibiotic prescription in pediatric outpatient care: a cluster RCT. Nat Med 2024;30:76–85.
30. Keitel K, Kagoro F, Samaka J, et al. A novel electronic algorithm using host biomarker point-of-care tests (e-POCT). PLoS Med 2017;14(10):e1002411.
31. Korom R, et al. AI-based clinical decision support for primary care: a real-world study. arXiv:2507.16947, 2025 (preprint).
32. Agarwal S, Glenton C, Tamrat T, et al. Decision-support tools via mobile devices to improve quality of care in primary healthcare settings. Cochrane Database Syst Rev 2021;7:CD012944.
33. Braun R, Catalani C, Wimbush J, Israelski D. Community health workers and mobile technology: a systematic review of the literature. PLoS One 2013;8(6):e65772.

## How we used these sources

Research search, reading and fact-checking were done with help from Claude (Anthropic). Each figure above was checked against the source it cites. Where a source gave two different numbers (for example the speech corpus size in the arXiv abstract and in its Table 1), we used the number from the paper's results table.
