import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, ShadingType } from "docx";
import fs from "fs";

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Calibri", size: 24 },
      },
    },
  },
  sections: [
    {
      children: [

        // ─── TITLE ───────────────────────────────────────────────────────────
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [
            new TextRun({
              text: "EduReach AI Platform",
              bold: true, size: 56, color: "1D4ED8", font: "Calibri",
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 100 },
          children: [new TextRun({ text: "Project Prototype Documentation", size: 36, color: "334155", font: "Calibri" })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 600 },
          children: [new TextRun({ text: "June 2026  |  Full-Stack AI Counseling Platform", size: 24, color: "64748B", italics: true })],
        }),

        // ─── OVERVIEW ────────────────────────────────────────────────────────
        new Paragraph({ text: "1. Project Overview", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        new Paragraph({
          spacing: { after: 300 },
          children: [new TextRun({
            text: "EduReach is a full-stack, AI-powered university counseling and course discovery platform. It enables students to explore academic programs, ask questions to an intelligent AI chatbot (Ava), and have real-time voice conversations with the AI counselor. The platform features secure user authentication, a RAG-based chatbot using Google Gemini, and an outbound voice calling system powered by Vapi.ai.",
            size: 22,
          })],
        }),

        // ─── HOW IT WORKS ────────────────────────────────────────────────────
        new Paragraph({ text: "2. How the Prototype Works (User Journey)", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),

        new Paragraph({ text: "Step 1 — Landing Page", heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } }),
        new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "The user visits http://localhost:5173 and sees a full-screen hero banner with animated gradient overlay. Scrolling down reveals: About section, Achievements stats, Academic Programs (Courses), Faculty Mentors, Placement Statistics, Campus Gallery, and a voice CTA section.", size: 22 })] }),

        new Paragraph({ text: "Step 2 — User Registration & Login", heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } }),
        new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "The user clicks 'Sign Up' in the Navbar, fills in their name, email, phone, and password. The backend hashes the password using bcryptjs and stores the user in MongoDB. A JSON Web Token (JWT) is issued and stored in the browser's localStorage. The Navbar updates to show the user's name and avatar.", size: 22 })] }),

        new Paragraph({ text: "Step 3 — AI Chat Counselor (Ava)", heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } }),
        new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "A floating blue chat button appears at the bottom-right corner (only when logged in). Clicking it opens the Ava chat window. The user can type a question or click pre-built 'Quick Question' buttons (e.g., 'What are the placement stats?'). The question is sent to the backend which feeds the entire college knowledge base to Google Gemini 2.5 Flash and returns a warm, accurate response.", size: 22 })] }),

        new Paragraph({ text: "Step 4 — Voice Call with Ava", heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } }),
        new Paragraph({ spacing: { after: 300 }, children: [new TextRun({ text: "The user clicks 'Call Ava Now' in the CTA section. A modal popup asks for their phone number (with country code) and preferred course/topic. The backend calls the Vapi.ai REST API which initiates an outbound phone call. When the user answers, Ava speaks to them in real-time using AI-generated speech.", size: 22 })] }),

        // ─── SYSTEM ARCHITECTURE ─────────────────────────────────────────────
        new Paragraph({ text: "3. System Architecture", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "The platform uses a 3-tier client-server architecture:", size: 22 })] }),
        ...[
          "• Frontend: React (Vite) running on Port 5173",
          "• Backend: Node.js + Express REST API running on Port 5000",
          "• Database: MongoDB Atlas (cloud-hosted NoSQL)",
          "• AI Layer: Google Gemini 2.5 Flash (LLM) + LangChain (AI orchestration)",
          "• Voice Layer: Vapi.ai outbound calling API",
        ].map(line => new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: line, size: 22 })] })),

        // ─── FRONTEND STACK ───────────────────────────────────────────────────
        new Paragraph({ text: "4. Frontend Technology Stack", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              tableHeader: true,
              children: ["Technology", "Version", "Purpose"].map(h => new TableCell({
                shading: { fill: "1D4ED8", type: ShadingType.CLEAR, color: "auto" },
                children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 20 })] })],
              })),
            }),
            ...([
              ["React", "18.3.1", "Core UI framework — component-based rendering"],
              ["TypeScript", "5.7.2", "Static type-checking for all JavaScript code"],
              ["Vite", "6.0.5", "Ultra-fast frontend build tool and dev server"],
              ["Tailwind CSS", "4.0.0", "Utility-first CSS framework for all styling"],
              ["Framer Motion", "12.40.0", "Smooth animations, scroll effects, micro-interactions"],
              ["React Router DOM", "7.1.3", "Client-side routing and navigation (SPA mode)"],
              ["Axios", "1.7.9", "HTTP client for making API calls to the backend"],
              ["Lucide React", "0.473.0", "Beautiful consistent SVG icon library"],
              ["React Hot Toast", "2.5.1", "Elegant notification/toast popup messages"],
            ].map((row, i) => new TableRow({
              children: row.map(cell => new TableCell({
                shading: i % 2 === 0 ? { fill: "EFF6FF", type: ShadingType.CLEAR, color: "auto" } : undefined,
                children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20 })] })],
              })),
            }))),
          ],
        }),

        new Paragraph({ text: "Key Frontend Patterns", heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 100 } }),
        ...[
          "• Context API (AuthContext) — Global state management for the logged-in user",
          "• Custom Hooks — useAuth() for accessing authentication state in any component",
          "• Glassmorphism Design — backdrop-blur, bg-white/5, border-white/10 for premium UI",
          "• Framer Motion whileInView — Scroll-triggered staggered animations for each section",
          "• CSS Custom Properties — --color-primary theme variables defined in index.css",
          "• Conditional Rendering — Chat widget and voice call button only shown when logged in",
        ].map(line => new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: line, size: 22 })] })),

        // ─── BACKEND STACK ────────────────────────────────────────────────────
        new Paragraph({ text: "5. Backend Technology Stack", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              tableHeader: true,
              children: ["Technology", "Version", "Purpose"].map(h => new TableCell({
                shading: { fill: "1D4ED8", type: ShadingType.CLEAR, color: "auto" },
                children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 20 })] })],
              })),
            }),
            ...([
              ["Node.js", "v18+", "Server-side JavaScript runtime environment"],
              ["Express", "5.2.1", "Web framework — REST API routes and middleware"],
              ["TypeScript", "6.0.3", "Type-safe backend development"],
              ["Mongoose", "9.7.0", "MongoDB ODM — defines schemas and models"],
              ["MongoDB (driver)", "7.3.0", "Low-level MongoDB client for LangChain vector ops"],
              ["bcryptjs", "3.0.3", "Securely hashes user passwords (10 salt rounds)"],
              ["jsonwebtoken", "9.0.3", "Creates and verifies JWT auth tokens"],
              ["cors", "2.8.6", "Allows React frontend to communicate with backend"],
              ["dotenv", "17.4.2", "Loads API keys and secrets from .env file"],
              ["nodemon", "3.1.14", "Auto-restarts server on file save (development)"],
            ].map((row, i) => new TableRow({
              children: row.map(cell => new TableCell({
                shading: i % 2 === 0 ? { fill: "EFF6FF", type: ShadingType.CLEAR, color: "auto" } : undefined,
                children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20 })] })],
              })),
            }))),
          ],
        }),

        new Paragraph({ text: "Backend Architecture Patterns", heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 100 } }),
        ...[
          "• MVC Pattern — Code separated into Models, Controllers, Routes, Services",
          "• Auth Middleware — authMiddleware.ts validates JWT on every protected API route",
          "• Password Hashing — bcryptjs hashes passwords before storing; raw passwords never saved",
          "• RESTful API — All endpoints follow REST conventions (/api/auth/, /api/chat/, /api/calls/)",
          "• Async/Await — All I/O operations (database, AI calls) are fully non-blocking",
        ].map(line => new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: line, size: 22 })] })),

        // ─── DATABASE ─────────────────────────────────────────────────────────
        new Paragraph({ text: "6. Database", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "MongoDB Atlas (Free Tier Cloud Database) is used with 2 collections:", size: 22 })] }),
        new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "• users — Stores user accounts: name, email, hashed password, phone, createdAt timestamp", size: 22 })] }),
        new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "• knowledge_docs — Stores chunked text and 768-dimensional vector embeddings from the college knowledge base for semantic search", size: 22 })] }),

        // ─── AI CHATBOT ───────────────────────────────────────────────────────
        new Paragraph({ text: "7. AI Chatbot — RAG Pipeline", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              tableHeader: true,
              children: ["Technology", "Version", "Purpose"].map(h => new TableCell({
                shading: { fill: "1D4ED8", type: ShadingType.CLEAR, color: "auto" },
                children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 20 })] })],
              })),
            }),
            ...([
              ["Google Gemini 2.5 Flash", "API", "The Large Language Model (LLM) that generates Ava's chat responses"],
              ["Google Gemini Embedding", "gemini-embedding-001", "Converts text into 768-dimensional numerical vectors"],
              ["LangChain", "1.4.5", "AI orchestration framework — connects LLM, embeddings, vector store"],
              ["@langchain/google-genai", "2.1.31", "LangChain adapter for Google Gemini models"],
              ["@langchain/mongodb", "1.3.0", "LangChain adapter for MongoDB Atlas Vector Search"],
              ["@langchain/textsplitters", "1.0.1", "Splits large text docs into smaller chunks for indexing"],
              ["@google/genai", "2.8.0", "Google's official Node.js SDK for Gemini AI"],
            ].map((row, i) => new TableRow({
              children: row.map(cell => new TableCell({
                shading: i % 2 === 0 ? { fill: "EFF6FF", type: ShadingType.CLEAR, color: "auto" } : undefined,
                children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20 })] })],
              })),
            }))),
          ],
        }),

        new Paragraph({ text: "How the RAG Pipeline Works", heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 100 } }),
        ...[
          "Step 1 — Knowledge Indexing (runs once at server startup):",
          "  • Server reads edureach-knowledge.txt — a 324-line document covering all college info",
          "  • RecursiveCharacterTextSplitter breaks it into 1000-character chunks (200-char overlap)",
          "  • Each chunk is sent to gemini-embedding-001 which returns a 768-number vector",
          "  • Vectors are stored in MongoDB Atlas knowledge_docs collection",
          "",
          "Step 2 — Answer Generation (every user message):",
          "  • Full knowledge base text is injected directly into the system prompt",
          "  • Google Gemini 2.5 Flash reads the context + user question",
          "  • Gemini generates a warm, friendly, and accurate response as Ava",
          "  • A strict system prompt prevents hallucinations — Ava only answers from the knowledge base",
        ].map(line => new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: line, size: 22 })] })),

        // ─── VOICE AI ─────────────────────────────────────────────────────────
        new Paragraph({ text: "8. Voice Call AI — Vapi.ai", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              tableHeader: true,
              children: ["Component", "Purpose"].map(h => new TableCell({
                shading: { fill: "1D4ED8", type: ShadingType.CLEAR, color: "auto" },
                children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 20 })] })],
              })),
            }),
            ...([
              ["Vapi.ai Platform", "AI voice calling platform — creates and manages outbound phone calls"],
              ["Vapi REST API", "POST https://api.vapi.ai/call — triggers an outbound AI phone call"],
              ["Vapi Assistant", "Pre-configured AI voice agent (Ava) with voice, personality, and instructions"],
              ["Vapi Phone Number", "Vapi-hosted number used as the caller ID for outbound calls"],
            ].map((row, i) => new TableRow({
              children: row.map(cell => new TableCell({
                shading: i % 2 === 0 ? { fill: "EFF6FF", type: ShadingType.CLEAR, color: "auto" } : undefined,
                children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20 })] })],
              })),
            }))),
          ],
        }),

        new Paragraph({ text: "Voice Call Flow (Step by Step)", heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 100 } }),
        ...[
          "1. User enters their phone number and preferred course in the popup modal",
          "2. Frontend sends POST /api/calls/start to the backend",
          "3. Backend looks up the user in MongoDB to get their profile",
          "4. vapi.service.ts formats the phone number to E.164 format (e.g., +1 234 567 8900)",
          "5. A fetch() call is made to the Vapi REST API with assistantId, phoneNumberId, customer number, and a personalized first message",
          "6. Vapi's servers initiate the call to the user's phone",
          "7. Ava speaks and listens using real-time speech-to-text and text-to-speech AI",
        ].map(line => new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: line, size: 22 })] })),

        // ─── SECURITY ─────────────────────────────────────────────────────────
        new Paragraph({ text: "9. Security Architecture", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        ...[
          "• JWT Authentication — Stateless sessions; user identity verified on every API request via Bearer token",
          "• bcryptjs Password Hashing — 10 salt rounds; raw passwords never stored or logged",
          "• Auth Middleware — Express middleware validates JWT on every protected route before handler runs",
          "• CORS Policy — API access restricted to frontend origin (http://localhost:5173) only",
          "• Environment Variables — All secrets (DB password, API keys, JWT secret) in .env file, never hardcoded",
        ].map(line => new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: line, size: 22 })] })),

        // ─── ENV VARS ─────────────────────────────────────────────────────────
        new Paragraph({ text: "10. Environment Variables Required", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        ...[
          "PORT=5000",
          "MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/edureach_db",
          "JWT_SECRET=your_secure_random_secret",
          "JWT_EXPIRES_IN=7d",
          "CLIENT_URL=http://localhost:5173",
          "GOOGLE_API_KEY=your_google_gemini_api_key",
          "VAPI_API_KEY=your_vapi_api_key",
          "VAPI_ASSISTANT_ID=your_vapi_assistant_id",
          "VAPI_PHONE_NUMBER_ID=your_vapi_phone_number_id",
        ].map(line => new Paragraph({
          spacing: { after: 60 },
          children: [new TextRun({ text: line, font: "Courier New", size: 18, color: "1D4ED8" })],
        })),

        // ─── RUN INSTRUCTIONS ─────────────────────────────────────────────────
        new Paragraph({ text: "11. How to Run Locally", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Prerequisites: Node.js v18+, MongoDB Atlas account, Google AI Studio API Key, Vapi.ai account", size: 22 })] }),
        new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Terminal 1 — Start Backend:", bold: true, size: 22 })] }),
        ...[
          "cd edureach-platform/server",
          "npm install",
          "npm run dev",
        ].map(cmd => new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: cmd, font: "Courier New", size: 18, color: "1D4ED8" })] })),
        new Paragraph({ spacing: { before: 100, after: 100 }, children: [new TextRun({ text: "Terminal 2 — Start Frontend:", bold: true, size: 22 })] }),
        ...[
          "cd edureach-platform/client",
          "npm install",
          "npm run dev",
          "Open: http://localhost:5173",
        ].map(cmd => new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: cmd, font: "Courier New", size: 18, color: "1D4ED8" })] })),

        // ─── FOOTER ───────────────────────────────────────────────────────────
        new Paragraph({ spacing: { before: 600 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "EduReach AI Platform — Built with React, Node.js, MongoDB, Google Gemini & Vapi.ai", italics: true, color: "64748B", size: 18 })] }),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("C:\\Edureach\\EduReach_Documentation.docx", buffer);
  console.log("✅ DOCX created successfully!");
});
