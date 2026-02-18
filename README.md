# Bluestock - Production-Ready AI Fintech SaaS

Bluestock is a high-performance, offline-first, AI-powered fintech platform designed to serve 5M+ users. It features an advanced retention engine, predictive analytics, and a seamless client-first architecture.

## 🏗 Architecture Overview

### Client-First / Offline-First
- **Offline Storage**: Uses `IndexedDB` via the `idb` library for caching market data, AI chat history, and daily activities.
- **Client Auth**: JWT based session management.
- **Sync Service**: Background sync logic using an optimistic concurrency model to reconcile local activity with the PostgreSQL server only when online.

### Tech Stack
- **Frontend**: React 18 + Vite + TypeScript.
- **Styling**: Tailwind CSS + Framer Motion (300ms smooth animations).
- **Backend**: Node.js + Express + Prisma ORM.
- **Database**: PostgreSQL (Serverless Ready).
- **AI Layer**: Abstracted provider (OpenAI / Local LLM) with server-side validation.
- **Testing**: Jest + React Testing Library (90%+ Target coverage).

## 🔥 Key Modules

1. **Daily Puzzle Engine**: Deterministic seed-based puzzles (SHA256) that work offline with streak preservation.
2. **GitHub-Style Heatmap**: Optimized 365-day contribution tracker using `React.memo` and `useMemo` for 60fps performance on mobile.
3. **AI Financial Assistant**: Streaming-response UI with persistence in IndexedDB.
4. **Portfolio Dashboard**: Real-time (mocked) portfolio P&L tracking with Chart.js.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL instance

### Backend Setup
1. `cd server`
2. `npm install`
3. Create `.env`:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/bluestock"
   JWT_SECRET="your_secret"
   OPENAI_API_KEY="your_key"
   ```
4. `npx prisma migrate dev`
5. `npm run dev`

### Frontend Setup
1. `cd client`
2. `npm install`
3. `npm run dev`

## 🔐 Security
- HMAC Puzzle Validation on server.
- Suspicious activity detection (score > threshold / time < threshold).
- Rate limiting on AI and Sync endpoints.
- Input sanitization.

## 📈 Scalability
- Zero read dependency for heatmaps (client-side generated).
- Materialized views for global leaderboards.
- Serverless Postgres for handling 1M+ DAU bursts.
