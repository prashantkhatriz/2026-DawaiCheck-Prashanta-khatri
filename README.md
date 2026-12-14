# DawaiCheck

DawaiCheck is a web and Android app for people in Nepal. It helps users check a medicine pack against Department of Drug Administration (DDA) registry and recall data, and helps them take their medicines safely with reminders and caregiver alerts.

Final Year Project (CS6PO5NT), London Metropolitan University at Itahari International College, 2026-27.

> DawaiCheck never says a medicine is "verified" or "genuine". It only reports what was found in the DDA data and reminds users to check the packaging and buy from licensed pharmacies.

## Feature list

**MVP** marks the features planned for the first working version. **Future** marks features that are possible future scope and are not guaranteed to be delivered.

### A. Medicine verification

| No. | Feature | Scope |
|---|---|---|
| 1 | Photo scan of the medicine pack, with OCR to read product name, manufacturer, batch number and expiry date | MVP |
| 2 | Barcode / 2D code / QR scan (optional, because many packs in Nepal have no GS1 code) | MVP |
| 3 | Matching against the DDA registered-medicine data | MVP |
| 4 | Recall check against DDA recall notices | MVP |
| 5 | Manual entry and manual search by brand name, generic name or manufacturer (fallback when there is no barcode or OCR fails) | MVP |
| 6 | Fake medicine report with photo and details, reviewed through a moderator queue | MVP |
| 7 | Public alert feed of approved reports | MVP |

### B. Medicine information

| No. | Feature | Scope |
|---|---|---|
| 8 | Medicine detail page | MVP |
| 9 | How-to-take guide | MVP |
| 10 | Drug interaction checker (openFDA label data, names normalised with RxNorm) | MVP |
| 11 | Allergy warnings | MVP |
| 12 | Medicine administration plan | Future |
| 13 | Generic alternatives | Future |
| 14 | Emergency contact details | Future |
| 15 | Nepali / English language toggle | Future |

### C. Reminders and schedule

| No. | Feature | Scope |
|---|---|---|
| 16 | Flexible dose schedules | MVP |
| 17 | Smart reminders with snooze and taken / skipped tracking (local notifications, no SMS) | MVP |
| 18 | Caregiver invite with consent, and push alert when a dose is missed | MVP |
| 19 | Missed dose guidance | Future |
| 20 | Meal-based timing | Future |
| 21 | Course tracker | Future |
| 22 | Refill reminder | Future |
| 23 | Expiry tracker | Future |

### D. Health management

| No. | Feature | Scope |
|---|---|---|
| 24 | Family profiles | Future |
| 25 | Prescription scan | Future |
| 26 | Adherence report (PDF) | Future |
| 27 | Symptom and side effect diary | Future |
| 28 | Vitals log | Future |

### E. Community and access

| No. | Feature | Scope |
|---|---|---|
| 29 | Nearby DDA-registered pharmacies | Future |
| 30 | Price transparency (MRP vs pharmacy price) | Future |
| 31 | Emergency card | Future |
| 32 | Recall subscription alerts | Future |
| 33 | Telegram / WhatsApp reminder bot | Future |

## Data and evaluation

- Dataset: cleaned DDA registered-drug and recall records, with a source and date for each record and a scheduled refresh. About 100 random records are checked against the DDA portal.
- Evaluation: precision, recall and F1-score for barcode decoding, OCR and matching on real medicine packs, including a comparison of image preprocessing options.

## Tech stack

| Area | Tools |
|---|---|
| Frontend | React (PWA), Capacitor (Android) |
| Backend | Python, Django REST Framework, Celery, Redis |
| Database | PostgreSQL |
| Image and OCR | OpenCV, Tesseract |
| Data collection | Playwright or BeautifulSoup, pdfplumber, RapidFuzz |
| Notifications | Local notifications, Firebase Cloud Messaging, email |
| Tools | VS Code, Android Studio, Git and GitHub, Postman, Trello |

## Project structure

```
dawaicheck/
  backend/    Django REST API
  frontend/   React app and Capacitor Android wrapper
```

## Running locally

Backend (needs PostgreSQL and a `backend/.env` file, which is not committed):

```
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Frontend:

```
cd frontend
npm install
npm run dev
```

## Project plan

Seven Scrum sprints, October 2026 to March 2027 (dates being re-planned with the supervisors).

## Supervisors

- Internal supervisor: Mr. Saugat Adhikari
- External supervisor: Mr. Manoj Rai

## Student

Prashanta Khatri (London Met ID 24045981)
