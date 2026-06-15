
# EduReach AI Platform — Project Documentation

## Overview
EduReach is a full-stack, AI-powered university counseling and course discovery platform. It enables students to explore academic programs, ask questions to an intelligent AI chatbot (Ava), and even have a real-time voice call with the AI counselor. The platform also features secure user authentication and a beautiful, responsive user interface.

---

## 1. How the Prototype Works (User Journey)

### Step 1 — Landing on the Home Page
The user visits the home page (`http://localhost:5173`) and is greeted by a full-screen hero section with a stunning animated background. They can explore the following sections by scrolling:
- **Hero:** Welcome banner with call-to-action buttons
- **About:** College overview with key highlights
- **Achievements:** Live animated statistics (Students, Faculty, Placement Rate)
- **Courses / Academic Programs:** Cards for each B.Tech, M.Tech, and MBA program
- **Mentors:** Faculty profiles with photos and roles
- **Placement Stats:** Department-wise hiring rates and top recruiters
- **Gallery:** Campus life and event photos
- **Talk to Counselor (CTA):** Animated section to launch the voice call

### Step 2 — User Registration / Login
- The user clicks "Sign Up" in the top-right navigation bar.
- They fill out their name, email, phone, and password.
- The backend hashes their password securely using `bcryptjs` and stores it in MongoDB.
- On successful registration, the backend issues a **JWT (JSON Web Token)** which is stored in the browser's local storage.
- The user is now "logged in" and the Navbar updates to show their name and avatar.

### Step 3 — Interacting with Ava (AI Chat Counselor)
- A floating blue chat bubble appears at the bottom-right corner of the screen (only visible when logged in).
- Clicking it opens a sleek chat window with Ava.
- The user can click pre-built "Quick Question" buttons (e.g., "What are the placement stats?") or type their own question.
- The question is sent to the backend via a secure API call.
- The backend reads the entire college knowledge base from a `.txt` file, sends it along with the user's question to Google's **Gemini 2.5 Flash** language model, and returns a warm, friendly, and accurate answer.
- Ava's reply appears in the chat window within seconds.

### Step 4 — Voice Call with Ava (Vapi AI)
- The user scrolls to the "Still Have Questions?" section and clicks "Call Ava Now."
- A modal popup appears asking for their phone number and preferred course/topic.
- On submitting, the frontend sends the data to the backend, which calls the **Vapi.ai REST API** to initiate an outbound phone call.
- Ava (a configured Vapi Voice Assistant) calls the user's phone and has a natural, spoken conversation about their college queries.

---

## 2. System Architecture

```
+----------------+       HTTPS       +-------------------+
|                |  ──────────────►  |                   |
|  React Frontend|                   |  Express Backend  |
| (Vite, Port    |  ◄────────────── |  (Node.js, Port   |
|  5173)         |    JSON Responses |  5000)            |
|                |                   |                   |
+----------------+                   +--------+----------+
                                              |
                              ┌───────────────┼───────────────────┐
                              │               │                   │
                       +------+------+  +-----+-------+  +-------+------+
                       |  MongoDB    |  | Google Gemini|  |  Vapi.ai API |
                       |  Atlas      |  |  2.5 Flash   |  |  (Voice AI)  |
                       |  (Database) |  |  (LLM/RAG)   |  |              |
                       +------------+  +-------------+  +--------------+
```

---

## 3. Technology Stack — Complete List

### 3A. Frontend

| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.3.1 | Core UI framework — component-based rendering |
| **TypeScript** | 5.7.2 | Static type-checking for JavaScript |
| **Vite** | 6.0.5 | Ultra-fast frontend build tool and dev server |
| **Tailwind CSS** | 4.0.0 | Utility-first CSS framework for styling |
| **Framer Motion** | 12.40.0 | Smooth animations, transitions, and micro-interactions |
| **React Router DOM** | 7.1.3 | Client-side routing and navigation (SPA) |
| **Axios** | 1.7.9 | HTTP client for making API calls to the backend |
| **Lucide React** | 0.473.0 | Beautiful, consistent SVG icon library |
| **React Hot Toast** | 2.5.1 | Elegant notification/toast popup messages |
| **@vitejs/plugin-react** | 4.3.4 | Vite plugin to enable React Fast Refresh (HMR) |
| **@tailwindcss/vite** | 4.0.0 | Vite plugin for Tailwind CSS integration |

**Key Frontend Patterns Used:**
- **Context API** (`AuthContext`) — Global state management for the logged-in user
- **Custom Hooks** — `useAuth()` for accessing authentication state
- **React Controlled Components** — For all form inputs (login, signup, call popup, chat)
- **Conditional Rendering** — Chat widget and voice call button only shown when logged in
- **CSS Custom Properties (Variables)** — `--color-primary`, `--color-cream` defined in `index.css` and used everywhere
- **Glassmorphism Design** — `backdrop-blur`, `bg-white/5`, `border-white/10` for premium visual effects
- **Framer Motion `whileInView`** — Scroll-triggered animations for each section

---

### 3B. Backend

| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | (runtime) | Server-side JavaScript runtime environment |
| **Express** | 5.2.1 | Web framework for building REST API routes and middleware |
| **TypeScript** | 6.0.3 | Type-safe backend code |
| **Mongoose** | 9.7.0 | MongoDB object modeling — defines schemas and models |
| **MongoDB (native driver)** | 7.3.0 | Low-level MongoDB client, used by LangChain for vector search |
| **bcryptjs** | 3.0.3 | Securely hashes user passwords before storing in the database |
| **jsonwebtoken (JWT)** | 9.0.3 | Creates and verifies authentication tokens for secure sessions |
| **cors** | 2.8.6 | Allows the React frontend to communicate with the backend |
| **dotenv** | 17.4.2 | Loads environment variables from the `.env` file securely |
| **nodemon** | 3.1.14 | Auto-restarts the server whenever a file is saved during development |

**Key Backend Architecture Patterns:**
- **MVC Pattern** — Code is separated into Models, Controllers, Routes, Services
- **Middleware** — `authMiddleware.ts` protects private API routes using JWT verification
- **Auth Flow** — `POST /api/auth/register` → hash password → save to MongoDB → return JWT; `POST /api/auth/login` → compare hashes → return JWT
- **RESTful API** — All endpoints follow REST conventions (`/api/auth/`, `/api/chat/`, `/api/calls/`)
- **Async/Await** — All I/O operations (database, AI calls) are non-blocking

---

### 3C. Database

| Technology | Purpose |
|---|---|
| **MongoDB Atlas** | Cloud-hosted NoSQL database (free tier) |
| **MongoDB Vector Search** | Index for semantic/similarity searches on document embeddings |

**Collections Used:**
- `users` — Stores user accounts (name, email, hashed password, phone, timestamps)
- `knowledge_docs` — Stores chunked text and vector embeddings from the college knowledge base

---

### 3D. AI Chatbot — Retrieval-Augmented Generation (RAG)

| Technology | Version | Purpose |
|---|---|---|
| **Google Gemini 2.5 Flash** | (API) | The Large Language Model (LLM) that generates Ava's responses |
| **Google Gemini Embedding** | `gemini-embedding-001` | Converts text chunks into 768-dimensional numerical vectors |
| **LangChain** | 1.4.5 | AI orchestration framework — connects the LLM, embeddings, and vector store |
| **@langchain/google-genai** | 2.1.31 | LangChain adapter specifically for Google's Gemini models |
| **@langchain/mongodb** | 1.3.0 | LangChain adapter for MongoDB Atlas Vector Search |
| **@langchain/textsplitters** | 1.0.1 | Splits large documents into smaller, manageable "chunks" for indexing |
| **@google/genai** | 2.8.0 | Google's official Node.js SDK for Gemini AI |

**How the RAG Pipeline Works (Step by Step):**
1. **Indexing (done once at server startup):**
   - The server reads `edureach-knowledge.txt` — a 324-line document covering all college info.
   - `RecursiveCharacterTextSplitter` breaks it into 1000-character chunks with 200-char overlap.
   - Each chunk is sent to `gemini-embedding-001` which returns a 768-number vector (an "embedding").
   - These vectors are stored in MongoDB Atlas in the `knowledge_docs` collection.
2. **Retrieval (every time a user asks a question):**
   - The knowledge base text is read directly from the `.txt` file.
   - The full content is injected into a system prompt for Gemini.
3. **Generation (Gemini answers using context):**
   - Gemini reads the context and the user's question and generates a friendly, accurate reply.
   - A carefully crafted system prompt gives Ava her personality, tone, and strict instructions to only answer from the knowledge base.

---

### 3E. Voice Call AI — Vapi.ai

| Technology | Purpose |
|---|---|
| **Vapi.ai** | AI voice calling platform — creates and manages outbound phone calls |
| **Vapi REST API** | `POST https://api.vapi.ai/call` — triggers an outbound call |
| **Vapi Assistant** | A pre-configured AI voice agent (Ava) with a voice, personality, and instructions |
| **Vapi Phone Number** | A Vapi-hosted phone number used as the "caller ID" for outbound calls |

**How the Voice Call Works:**
1. User enters their phone number and preferred course in the popup modal.
2. The frontend sends a `POST /api/calls/start` request to the backend with the phone number and user's name.
3. The backend's `vapi.controller.ts` looks up the user in MongoDB to get their profile.
4. `vapi.service.ts` formats the phone number to **E.164 international format** (e.g., `+1 234 567 8900`).
5. A `fetch()` call is made to the **Vapi REST API** with the `assistantId`, `phoneNumberId`, `customer` number, and a personalized `firstMessage` (e.g., "Hello Karthik! I see you're interested in B.Tech CSE. How can I help?").
6. Vapi's servers initiate the call to the user's phone.
7. When the user picks up, Ava (the AI voice agent) speaks and listens in real-time using speech-to-text and text-to-speech.

---

### 3F. Security & Infrastructure

| Technology | Purpose |
|---|---|
| **JWT (JSON Web Tokens)** | Stateless authentication — user identity verified on every request |
| **bcryptjs (Salt Rounds: 10)** | One-way password hashing — raw passwords never stored in the database |
| **Auth Middleware** | Express middleware that validates the JWT token on every protected API call |
| **CORS Policy** | Restricts API access to only the frontend origin (`http://localhost:5173`) |
| **Environment Variables (.env)** | All secrets (DB password, API keys, JWT secret) stored in `.env`, never in code |

---

## 4. Project Folder Structure

```
edureach-platform/
├── client/                     # React Frontend
│   ├── public/                 # Static assets (college_library.png)
│   └── src/
│       ├── components/         # Reusable UI Components
│       │   ├── Navbar.tsx
│       │   ├── HeroSection.tsx
│       │   ├── AboutSection.tsx
│       │   ├── AchievementsSection.tsx
│       │   ├── CoursesSection.tsx
│       │   ├── MentorsSection.tsx
│       │   ├── EventsGallery.tsx
│       │   ├── HiringStatsSection.tsx
│       │   ├── StudentLifeSection.tsx
│       │   ├── QuotesSection.tsx
│       │   ├── CounselorCTA.tsx
│       │   ├── Footer.tsx
│       │   ├── ChatAgent.tsx       # AI Chatbot Widget
│       │   ├── CallPopup.tsx       # Voice Call Modal
│       │   └── SignupPopup.tsx
│       ├── context/
│       │   └── AuthContext.tsx     # Global user authentication state
│       ├── data/
│       │   └── content.ts          # All static content and image URLs
│       ├── pages/
│       │   ├── HomePage.tsx        # Main landing page
│       │   ├── LoginPage.tsx
│       │   └── SignupPage.tsx
│       ├── services/
│       │   ├── api.ts              # Axios instance with base URL
│       │   └── vapi.service.ts     # Frontend call to /api/calls/start
│       ├── App.tsx                 # Root component, routing setup
│       └── index.css               # Global CSS, theme variables
│
└── server/                     # Node.js Backend
    ├── knowledge-base/
    │   └── edureach-knowledge.txt  # College information for AI
    └── src/
        ├── controllers/
        │   ├── auth.controller.ts  # Register / Login logic
        │   ├── chat.controller.ts  # Chat message handler
        │   └── vapi.controller.ts  # Voice call initiator
        ├── middleware/
        │   └── auth.middleware.ts  # JWT verification middleware
        ├── models/
        │   └── user.model.ts       # Mongoose User schema
        ├── routes/
        │   ├── auth.routes.ts
        │   ├── chat.routes.ts
        │   └── vapi.routes.ts
        ├── services/
        │   ├── rag.service.ts      # AI RAG pipeline (Gemini + LangChain)
        │   └── vapi.service.ts     # Vapi API outbound call logic
        ├── utils/
        │   └── jwt.util.ts         # JWT sign and verify helpers
        └── server.ts               # Main entry point, DB connection
```

---

## 5. Environment Variables Required

```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/edureach_db
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GOOGLE_API_KEY=your_google_gemini_api_key
VAPI_API_KEY=your_vapi_api_key
VAPI_ASSISTANT_ID=your_vapi_assistant_id
VAPI_PHONE_NUMBER_ID=your_vapi_phone_number_id
```

---

## 6. How to Run Locally

### Prerequisites
- Node.js v18+ installed
- MongoDB Atlas account (free tier)
- Google AI Studio API Key (free)
- Vapi.ai account (free trial)

### Commands
```bash
# Terminal 1 — Start the backend server
cd edureach-platform/server
npm install
npm run dev

# Terminal 2 — Start the frontend
cd edureach-platform/client
npm install
npm run dev

# Open in browser
http://localhost:5173
```

---

*Document generated for EduReach AI Platform Prototype — June 2026*
