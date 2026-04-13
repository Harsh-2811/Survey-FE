# Survey Platform — Frontend

React SPA for the multi-tenant survey platform. Organisations create surveys, share a public link, and view aggregated analytics.

## Tech Stack

- **React 19** + **React Router 7** (SPA routing)
- **Vite 8** (dev server, build, proxy)
- **Tailwind CSS 4** (utility-first styling)
- **Axios** (HTTP client with JWT interceptor)
- **Recharts** (analytics charts)
- **Lucide React** (icons)
- **date-fns** (date formatting)

## Prerequisites

| Tool | Version |
|------|---------|
| Node | >= 18 |
| npm | >= 9 |
| Backend API | running on `http://localhost:8000` |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy the env example and adjust if needed
cp .env.example .env

# 3. Start the dev server (http://localhost:3000)
npm run dev
```

The Vite dev server proxies every `/api` request to `http://localhost:8000`, so make sure the backend is running first.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR on port 3000 |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── api/            # Axios client & endpoint modules
├── components/     # common/, layout/, ui/
├── context/        # AuthContext, ToastContext
├── features/       # Feature modules (auth, surveys, analytics, responses)
│   ├── auth/       #   Login, Register
│   ├── surveys/    #   CRUD, detail, questions
│   ├── analytics/  #   Dashboard, charts
│   └── responses/  #   Public survey submission
├── hooks/          # useAuth, useApi, useToast
├── routes/         # AppRouter (React Router config)
└── utils/          # constants, formatters, validators
```

## Routes

| Path | Auth | Description |
|------|------|-------------|
| `/login` | Public | Login page |
| `/register` | Public | Registration page |
| `/s/:shareId` | Public | Public survey submission |
| `/surveys` | Protected | Survey list |
| `/surveys/:id` | Protected | Survey detail / edit |
| `/analytics` | Protected | Analytics list |
| `/analytics/:surveyId` | Protected | Survey analytics dashboard |

## Environment Variables

Copy `.env.example` → `.env`. Vite only exposes variables prefixed with `VITE_`.

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_TARGET` | `http://localhost:8000` | Backend URL the dev-server proxy forwards `/api` requests to |
