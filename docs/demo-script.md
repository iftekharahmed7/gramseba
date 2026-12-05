# Demo click path (about 3 minutes)

A click path for recording the Round 1 video. It follows the screen numbers used in the pitch deck and the video script (01 to 07 for the red case, then 09, 08 and 10).

**Before you record**

- Use a laptop browser window about 1440 x 900 or larger. The app opens in a phone frame with a demo guide beside it.
- Pick the language at the top right. Bangla shows the product as health workers would use it; English is easier for judges to follow.
- Reload the page before each take so the timers start fresh.
- Every name and number is fictional, and the microphone is never used.

Base URL: https://cerulean-praline-403a34.netlify.app/

| # | Screen | URL | What to do and say |
|---|---|---|---|
| 01 | Home | `app/#rahima/home` | Shirin, a CHCP in Sunamganj, has no internet. Tap the connection bar to show waiting cases syncing, then tap **See a new patient**. |
| — | Patient | (next screen) | Only age, sex, pregnancy and a phone number. Tap **Next: speak the symptoms**. |
| 02 | Voice note | `app/#rahima/voice` | Tap the mic. The scripted Bangla transcript types itself and danger words light up in red. Tap the mic again to stop; symptoms appear as chips. Tap **Next: check danger signs**. |
| 03 | Danger signs | `app/#rahima/danger` | The pregnancy protocol asks only what the voice note left open. Tap **Next: vital signs**. |
| 04 | Vitals | `app/#rahima/vitals` | BP 164/112 on two readings, from any normal BP cuff. Tap **See the result**. |
| 05 | Result: Refer now | `app/#rahima/result` | Red, possible severe pre-eclampsia, with each reason and its WHO guideline. Tap **Alert the doctor (1 tap)**. |
| 06 | Teleconsult | `app/#rahima/teleconsult` | No internet, so the 2 KB case goes as 2 SMS. Dr Nusrat accepts and replies. Tap **Next: patient SMS**. |
| 07 | Patient SMS | `app/#rahima/sms` | Rahima gets a Bangla SMS on a button phone, or a voice call if she cannot read. Tap **Finish the case**. |
| 09 | Result: Home care | `app/#shapla/result` | Shapla, 3: breathing 32/min is below the IMCI cut-off of 40, so no antibiotic. |
| 08 | Result: Clinic visit | `app/#karim/result` | Karim, 58: BP 168/102 with no danger signs, booked at the Upazila NCD corner on Monday. |
| 10 | Doctor dashboard | `dashboard/?case=rahima` | Red cases first, with vitals, the case summary, why it was flagged and a protocol reminder. Click **Accept and alert the ward**. |
| 11 | Upazila overview | `dashboard/#overview` | Optional close: SDG 3.8 indicators for the Upazila health office (sample data). |

You can also switch cases from the case picker in the demo guide beside the phone.
