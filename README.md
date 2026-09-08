<p align="center">
  <strong>♥</strong>
</p>

<h1 align="center">The Court of Affections</h1>

<p align="center">
  <em>"The law takes notice where love does not."</em><br/>
  The Honourable Judge Lee Que presiding
</p>

<p align="center">
  A satirical courtroom web app where matters of the heart — situationships, mixed signals, seasonal returns, and messages left on read — are received into evidence, heard with the seriousness they were denied at the time, and adjudicated in full.
</p>

---

## What Is This?

The Court of Affections is a themed full-stack web application styled as a legal institution. Users can browse a formal court docket, read fully written judgments complete with numbered paragraphs, charges, rubber-stamp verdicts and closing verse, and file their own petitions for the Judge to consider.

Behind the scenes, an admin panel lets the Judge draft, save, and publish new judgments from incoming petitions — turning real submissions into reported decisions on the live site.

### Features

| Area | Details |
|---|---|
| **Public Site** | Homepage with court stats · Preamble · About the Court · 10 formal Rules (+ a Golden Rule) · Petition form · Court Roll (pending cases) · Reported Decisions · Registry with certified documents · Book of Authorities (13 legal principles) · Foundational Maxims |
| **Case Files** | Headnote with case metadata · Numbered Statement of Facts · Issues Before the Court · Full judgment with sections, order, rubber stamp animation, closing verse · Downloadable self-contained HTML certified copy |
| **Petition System** | Public form (name/alias, court-sketch description, statement of facts) → stored in MongoDB with `pending` status |
| **Admin Panel** | Passcode-protected via HTTP-only cookie · Pending petitions dashboard · Judgment Editor with standard legal headings, paragraph-level drafting, save/resume drafts, publish to live docket |
| **Aesthetic** | Paper-white filing bundle, typewriter body (Courier Prime), Elizabethan display serif (IM Fell English), red rubber stamps, blue ballpoint marginalia, court seal SVG |

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, React 19)
- **Database:** [MongoDB](https://www.mongodb.com) (schema-less document store)
- **Auth:** Single-user passcode with HTTP-only session cookie
- **Styling:** Vanilla CSS (no UI library), Google Fonts
- **Deployment target:** [Vercel](https://vercel.com)

---

## Project Structure

```
court-of-affections/
├── src/
│   ├── app/
│   │   ├── page.js              # Server Component — fetches cases, renders CourtClient
│   │   ├── CourtClient.js       # Client Component — all public UI (900 lines)
│   │   ├── layout.js            # Root layout (Geist font)
│   │   ├── globals.css          # Full stylesheet
│   │   ├── admin/
│   │   │   ├── page.js          # Server Component — auth gate, fetches petitions
│   │   │   ├── AdminLogin.js    # Client — passcode form
│   │   │   ├── AdminDashboard.js # Client — petition list
│   │   │   └── JudgmentEditor.js # Client — full judgment drafting UI
│   │   └── api/
│   │       ├── auth/route.js    # POST — passcode → HTTP-only cookie
│   │       ├── petitions/
│   │       │   ├── route.js     # POST — lodge a petition
│   │       │   └── [id]/route.js # PATCH — save draft to petition
│   │       └── cases/route.js   # POST — publish judgment (auth-gated)
│   └── lib/
│       └── mongodb.js           # Cached MongoClient (HMR-safe)
├── public/                      # Static SVG assets
├── TECH.md                      # Detailed technical review & architecture notes
├── package.json
└── .env.local                   # MONGODB_URI, ADMIN_PASS (not committed)
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 18+
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (free tier works)

### 1. Clone & Install

```bash
git clone https://github.com/Furnx/court-of-affections.git
cd court-of-affections
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
ADMIN_PASS=your-secret-passcode
```

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | Connection string for your MongoDB database |
| `ADMIN_PASS` | Passcode to access the `/admin` panel |

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the Court is in session.

Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## How It Works

```
┌─────────────────────────────────────────────────────────┐
│                     PUBLIC SITE                         │
│                                                         │
│   Browser ──fetch──▶ /api/petitions (POST)              │
│                           │                             │
│                     MongoDB: petitions                  │
│                                                         │
│   page.js (Server) ──db.find()──▶ MongoDB: cases        │
│         │                                               │
│     CourtClient (Client)                                │
│         └── Docket, CaseFile, Petition, Rules, etc.     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                     ADMIN PANEL                         │
│                                                         │
│   /admin ──cookie check──▶ AdminDashboard               │
│       │                                                 │
│   JudgmentEditor ──PATCH──▶ /api/petitions/:id (draft)  │
│                  ──POST───▶ /api/cases (publish)         │
│                                                         │
│   Petition status: pending → published                  │
└─────────────────────────────────────────────────────────┘
```

1. The **homepage** is server-rendered — cases are fetched from MongoDB before the HTML reaches the browser (zero loading spinners).
2. All interactive UI lives in `CourtClient.js` behind a `"use client"` boundary.
3. **Petitions** submitted by the public land in a `petitions` collection.
4. The **admin** reviews them, drafts a judgment in the editor, and publishes — which inserts into `cases` and marks the petition as `published`.
5. The MongoDB connection is cached via `global._mongoClientPromise` to survive Next.js HMR in development.

---

## Deployment

Deploy to Vercel in one click — set `MONGODB_URI` and `ADMIN_PASS` in your Vercel project's Environment Variables.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Furnx/court-of-affections)

---

## Known Limitations

- **No rate limiting** on the petitions endpoint — a script could spam submissions.
- **Single-user auth** — one passcode, no account management or session revocation.
- **All cases fetched on every page load** — will slow down as the docket grows. A caching/ISR strategy would solve this.
- **No input sanitization** — user-submitted stories are not stripped of potential XSS payloads before storage.

See [TECH.md](TECH.md) for a full architectural review, critique, and learning checklist.

---

## License

This is a personal project. All rights reserved.

---

<p align="center">
  <em>A Lee Que production · All rulings final · No correspondence will be entered into with defendants</em>
</p>
