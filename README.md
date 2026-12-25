<p align="center">
  <img src="raah-e-mustaqbil/frontend/public/logo.png" alt="Raah-e-Mustaqbil logo" width="150">
</p>

<h1 align="center">Raah-e-Mustaqbil</h1>

<p align="center">
  An academic and career guidance platform for students in Pakistan.
  Explore career paths, compare universities, plan applications, and get
  personalized study guidance in one place.
</p>

<p align="center">
  <strong>Your future should not depend on guesswork.</strong>
</p>

---

## Contents

- [About the project](#about-the-project)
- [Screenshots](#screenshots)
- [Features](#features)
- [Technology stack](#technology-stack)
- [How the application works](#how-the-application-works)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available commands](#available-commands)
- [Application routes](#application-routes)
- [API overview](#api-overview)
- [AI, search, and data reliability](#ai-search-and-data-reliability)
- [Security notes](#security-notes)
- [Troubleshooting](#troubleshooting)

## About the project

Raah-e-Mustaqbil helps students turn academic interests and results into a
practical plan. It brings career exploration, university matching, programme
discovery, admission planning, scholarships, entry tests, research ideas, and
student support together in a single responsive web application.

The product combines deterministic rules and catalog data with optional
AI-assisted conversations and official-source research. AI-generated guidance
is not a substitute for checking a university, examination board, or scholarship
provider's latest official requirements.

## Screenshots

Screenshots of the student-facing frontend pages are included below. The
original image files are available in [`docs/screenshots/`](docs/screenshots/).

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Dashboard</strong><br>
      <img src="docs/screenshots/dashboard.png" alt="Student dashboard with an academic and career overview" width="480">
    </td>
    <td align="center" width="50%">
      <strong>Career Discovery</strong><br>
      <img src="docs/screenshots/career-discovery.png" alt="Career Discovery page" width="480">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>University Match</strong><br>
      <img src="docs/screenshots/university-match.png" alt="University Match results and comparison page" width="480">
    </td>
    <td align="center" width="50%">
      <strong>University Programmes</strong><br>
      <img src="docs/screenshots/programs.png" alt="University programmes page" width="480">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Admission Tracker</strong><br>
      <img src="docs/screenshots/admission.png" alt="Admission Tracker page" width="480">
    </td>
    <td align="center" width="50%">
      <strong>Scholarship Tracker</strong><br>
      <img src="docs/screenshots/scholarships.png" alt="Scholarship Tracker page" width="480">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Entry Tests</strong><br>
      <img src="docs/screenshots/entry-tests.png" alt="Entry Tests page" width="480">
    </td>
    <td align="center" width="50%">
      <strong>Research and FYP/Thesis</strong><br>
      <img src="docs/screenshots/research.png" alt="Research ideas and thesis project tracker page" width="480">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Humraahi</strong><br>
      <img src="docs/screenshots/humraahi.png" alt="Humraahi student guidance chat page" width="480">
    </td>
    <td align="center" width="50%">
      <strong>Saved Items</strong><br>
      <img src="docs/screenshots/saved-items.png" alt="Saved Items library page" width="480">
    </td>
  </tr>
</table>

## Features

### Academic and career planning

- **Career Discovery** — collect a student's academic profile, interests, goals,
  and preferences to generate ranked career recommendations.
- **University Match** — estimate university fit from academic marks and
  preferences, then view details and compare selected universities.
- **University Programmes** — browse programme options and narrow them using
  career interests and University Match context.
- **Admission Tracker** — keep application stages, checklists, notes, and
  available deadline information together.
- **Scholarship Tracker** — explore scholarship information for national and
  selected-university scopes.
- **Entry Tests** — review configured entry-test information and ask
  official-source questions.

### Personalized support and productivity

- **Humraahi** — chat with an academic guidance assistant that can use relevant
  saved student activity as context.
- **Research and FYP/Thesis** — generate research idea drafts and track project
  chapters and notes.
- **Decision Journal** — record choices, alternatives, reasoning, and review
  dates.
- **Saved Items** — access saved careers, universities, research ideas, and
  resources in one library.
- **Dashboard, History, and Reports** — revisit recent activity and review
  planning information.
- **Settings and Notifications** — manage appearance and notification
  preferences, and review application-related updates.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, Vite 5, React Router, Axios, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express 4, Mongoose, Zod |
| Database | MongoDB |
| Authentication | JWT access/refresh tokens, bcryptjs |
| AI | Gemini by default; optional OpenAI-compatible chat-completions providers |
| Official-source search | Tavily or Serper, with server-side domain checks |

## How the application works

```mermaid
flowchart LR
  Student[Student in browser] --> UI[React and Vite frontend]
  UI -->|JSON and bearer token| API[Express API]
  API --> Auth[Authentication and validation]
  Auth --> Logic[Module routes and business logic]
  Logic --> DB[(MongoDB)]
  Logic -->|Optional structured generation| LLM[Gemini or compatible LLM]
  Logic -->|Official-source lookup| Search[Tavily or Serper]
  Search --> Sources[Approved official pages]
  Sources --> Logic
  Logic --> UI
```

1. The React application renders public pages and protected student modules.
2. Frontend services send API requests to the Express server. Authenticated
   requests include a Bearer access token.
3. The backend authenticates the user, validates request data, and runs the
   module's business logic.
4. User-owned records are queried using the authenticated user ID. Shared
   university, scholarship, and entry-test facts are stored separately.
5. Where useful, the backend can call an LLM or search approved official
   websites. AI output and source evidence are checked before being returned.

Not every module uses AI. Career ranking, university matching, saved-item
aggregation, reports, and much of the application logic are rule-based.

## Project structure

The Git repository contains the application in the `raah-e-mustaqbil/`
subdirectory.

```text
.
├── README.md
└── raah-e-mustaqbil/
    ├── backend/
    │   ├── src/
    │   │   ├── config/       # Environment and database setup
    │   │   ├── middleware/   # Authentication, validation, and errors
    │   │   ├── models/       # Mongoose schemas
    │   │   ├── routes/       # REST API routes
    │   │   └── utils/        # Matching, AI, search, and module logic
    │   ├── test/
    │   └── package.json
    └── frontend/
        ├── public/           # Logo and static assets
        ├── src/
        │   ├── components/
        │   ├── context/
        │   ├── pages/        # Module pages
        │   └── services/     # API and mock services
        └── package.json
```

## Getting started

### Prerequisites

- Node.js **18.11 or later**
- npm
- A running MongoDB instance or MongoDB Atlas connection string for live mode
- Optional AI/search provider API keys for AI assistance and official-source
  lookups

### 1. Install and configure the backend

From the repository root:

```bash
cd raah-e-mustaqbil/backend
npm install
cp -n .env.example .env
```

Open `backend/.env` and replace the JWT placeholders. If you already have a
`backend/.env`, keep it and update the required values rather than overwriting it.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/raah-e-mustaqbil
JWT_ACCESS_SECRET=replace-with-a-long-random-secret
JWT_REFRESH_SECRET=replace-with-a-different-long-random-secret
CLIENT_URL=http://localhost:3000
```

Add AI and search credentials only if you want those integrations enabled. See
[Environment variables](#environment-variables).

Start the API:

```bash
npm run dev
```

The backend listens on `http://localhost:5000` by default. Its health endpoint
is `http://localhost:5000/api/health`.

### 2. Install and configure the frontend

Open a second terminal from the repository root:

```bash
cd raah-e-mustaqbil/frontend
npm install
cp -n .env.example .env.local
```

The frontend template selects live backend mode. Start Vite:

```bash
npm run dev
```

Open `http://localhost:3000`. Vite proxies `/api` requests to
`http://localhost:5000` by default.

> **Demo mode:** If `VITE_USE_MOCK` is unset or set to `true`, the frontend
> uses mock/demo services. Set `VITE_USE_MOCK=false` in `frontend/.env.local`
> and restart Vite to use the real backend. Demo-mode data is not a live
> MongoDB account.

### Run backend and frontend tests

```bash
cd raah-e-mustaqbil/backend
npm run test:unit
```

The broader `npm test` script is configured to include an API test. In this
checkout, it references `test/career.api.test.js`, which is not currently
present; restore that test or update the script before relying on the broader
command.

## Environment variables

### Backend (`backend/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Yes | Secret used to sign access tokens |
| `JWT_REFRESH_SECRET` | Yes | Secret used to sign refresh tokens |
| `PORT` | No | API port; defaults to `5000` |
| `CLIENT_URL` | No | Allowed frontend origin; defaults to `http://localhost:3000` |
| `NODE_ENV` | No | Runtime environment; defaults to `development` |
| `ACCESS_TTL` | No | Access-token lifetime; defaults to `15m` |
| `REFRESH_TTL_DAYS` | No | Refresh-token lifetime in days; defaults to `7` |
| `GEMINI_API_KEY` | No | Enables the default Gemini provider |
| `GEMINI_MODEL` | No | Gemini model name; has a server default |
| `GEMINI_FALLBACK_MODELS` | No | Optional comma-separated Gemini fallback models |
| `LLM_PROVIDER` | No | Set to `openai` or `openai-compatible` to use the compatible provider |
| `LLM_BASE_URL` | No | OpenAI-compatible provider base URL |
| `LLM_API_KEY` | No | OpenAI-compatible provider key |
| `LLM_MODEL` | No | OpenAI-compatible provider model name |
| `LLM_FALLBACK_MODELS` | No | Optional comma-separated compatible model fallbacks |
| `TAVILY_API_KEY` | No | Enables Tavily official-source search |
| `SERPER_API_KEY` | No | Optional Serper search alternative |
| `SEARCH_PROVIDER` | No | Optional preference: `tavily` or `serper` |

The backend requires MongoDB and both JWT secrets to start. AI and search
integrations are optional, but features that depend on them will not provide
live AI/search results until configured.

### Frontend (`frontend/.env.local`)

| Variable | Description |
| --- | --- |
| `VITE_USE_MOCK` | Set to `false` for backend mode; otherwise the app defaults to demo mode |
| `VITE_API_URL` | API base path; defaults to `/api` |
| `VITE_BACKEND_URL` | Vite proxy target; defaults to `http://localhost:5000` |

Never put backend credentials or private API keys in frontend environment
variables. Vite variables are exposed to the browser bundle.

## Available commands

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port `3000` |
| `npm run build` | Create a production frontend build |
| `npm run preview` | Preview the production build locally |

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API with Node's watch mode |
| `npm start` | Start the API in normal mode |
| `npm run test:unit` | Run the focused backend unit tests |
| `npm test` | Configured backend suite; see the missing API-test note above |
| `npm run seed` | Run the database seed script |
| `npm run sync:scoring` | Run the scoring-data synchronization script |

## Application routes

### Public routes

`/`, `/services`, `/explore`, `/how-it-works`, `/about`, `/contact`,
`/login`, `/register`, and `/forgot-password`.

### Protected student routes

| Route | Module |
| --- | --- |
| `/dashboard`, `/overview` | Academic and career dashboard |
| `/career` | Career Discovery |
| `/universities` | University Match and comparison |
| `/universities/:id` | University details |
| `/programs` | University Programmes |
| `/admissions` | Admission Tracker |
| `/test-calendar` | Entry Tests |
| `/scholarships` | Scholarship Tracker |
| `/research` | Research ideas and project tracker |
| `/humraahi` | Humraahi assistant |
| `/decision-log` | Decision Journal |
| `/history` | Recent activity |
| `/saved` | Saved Items |
| `/reports` | Planning reports |
| `/settings` | Preferences |
| `/notifications` | Notifications |

## API overview

The backend mounts its REST API under `/api`. Most student-module routes
require authentication.

| API prefix | Responsibility |
| --- | --- |
| `/api/health` | API and database health |
| `/api/auth` | Registration, login, refresh, logout, and current user |
| `/api/career` | Career interviews, recommendations, history, and saved careers |
| `/api/universities` | University options, criteria, matches, details, and saved universities |
| `/api/programs` | Programme search and filters |
| `/api/practical` | Admission applications, scholarships, and entry tests |
| `/api/ask` | Humraahi chat and official-source Q&A |
| `/api/research` | Research ideas, saved ideas, and thesis projects |
| `/api/saved-items` | Unified saved-item library |
| `/api/decision-journal` | Student decision records |
| `/api/history` | Recent activity |
| `/api/reports` | Career and university planning reports |
| `/api/settings` | User preferences |
| `/api/notifications` | Notification list and read status |

## AI, search, and data reliability

- The default LLM provider is Gemini. An OpenAI-compatible provider can be
  selected on the backend with `LLM_PROVIDER`.
- Official-source search uses Tavily or Serper when configured. The backend
  selects and validates allowed domains; user input is not treated as an
  unrestricted URL to fetch.
- LLM-generated structured data is validated or sanitized before it is used.
- Career recommendations and University Match scoring are primarily
  deterministic rules, not LLM predictions.
- Some university or test values may be estimates when verified data is
  unavailable. Check the cited official source before making an application or
  payment decision.
- Shared official-fact caches are distinct from user-owned profiles,
  applications, and saved records.

## Security notes

- Keep `backend/.env` out of version control. The repository ignores local
  environment files.
- Use long, unique JWT secrets, especially in production.
- Keep AI and search API keys on the backend only.
- Configure `CLIENT_URL` for the exact frontend origin used by your deployment.
- Use HTTPS and production-grade MongoDB access controls when deploying.

## Troubleshooting

### The frontend says the backend is unavailable

Start the backend and confirm `http://localhost:5000/api/health` responds.
If the backend runs on another address, update `VITE_BACKEND_URL` and restart
Vite.

### The backend exits before starting

Check that `MONGODB_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` are set
in `backend/.env`, and that the MongoDB server is reachable.

### AI answers or live official updates are unavailable

Configure the selected LLM provider's backend key. Features that search official
websites also need `TAVILY_API_KEY` or `SERPER_API_KEY`. Restart the backend
after changing environment variables.

### Changes to frontend environment variables do not take effect

Stop and restart Vite after editing `frontend/.env.local`. Confirm
`VITE_USE_MOCK=false` when testing live backend routes.

---

## Contributing

Keep changes focused, preserve user-scoped data boundaries, and add targeted
tests when changing backend business logic. Do not commit secrets, personal
student data, or unverified screenshots containing private information.

### Contributors

- Laiba Tariq  — [tariqlaiba637@gmail.com]
(mailto:tariqlaiba637@gmail.com)
- Malaika Asif Majeed — [malaikaasif113@gmail.com](mailto:malaikaasif113@gmail.com)

