import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType } from "docx";
import fs from "fs";

const blue = "1D4ED8";
const lightBlue = "EFF6FF";
const dark = "1E293B";

function sectionHeader(title) {
  return new Paragraph({
    spacing: { before: 400, after: 160 },
    children: [new TextRun({ text: title, bold: true, size: 32, color: blue, font: "Calibri" })],
  });
}

function makeTable(rows) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: ["Technology / Tool", "Description & Role in the Project"].map(h =>
          new TableCell({
            shading: { fill: blue, type: ShadingType.CLEAR, color: "auto" },
            children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 22, font: "Calibri" })] })],
          })
        ),
      }),
      ...rows.map(([tech, desc], i) =>
        new TableRow({
          children: [
            new TableCell({
              width: { size: 30, type: WidthType.PERCENTAGE },
              shading: i % 2 === 0 ? { fill: lightBlue, type: ShadingType.CLEAR, color: "auto" } : undefined,
              children: [new Paragraph({ children: [new TextRun({ text: tech, bold: true, size: 20, color: blue, font: "Calibri" })] })],
            }),
            new TableCell({
              shading: i % 2 === 0 ? { fill: lightBlue, type: ShadingType.CLEAR, color: "auto" } : undefined,
              children: [new Paragraph({ children: [new TextRun({ text: desc, size: 20, font: "Calibri" })] })],
            }),
          ],
        })
      ),
    ],
  });
}

const doc = new Document({
  sections: [{
    children: [
      // Title
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [new TextRun({ text: "EduReach AI Platform", bold: true, size: 64, color: blue, font: "Calibri" })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [new TextRun({ text: "Complete Technology Stack & Descriptions", size: 36, color: dark, font: "Calibri" })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 600 },
        children: [new TextRun({ text: "A Full-Stack AI-Powered University Counseling Platform  |  June 2026", italics: true, size: 22, color: "64748B", font: "Calibri" })],
      }),

      // ── 1. FRONTEND ────────────────────────────────────────────────────────
      sectionHeader("1.  FRONTEND TECHNOLOGIES"),
      makeTable([
        ["React 18", "The core JavaScript UI library used to build the entire frontend. React enables building reusable, component-based interfaces. Every page section (Hero, About, Courses, Chat, etc.) is a standalone React component."],
        ["TypeScript", "A strongly-typed superset of JavaScript. Every component, function, and API call is type-checked at compile time, preventing runtime bugs and making the code more maintainable."],
        ["Vite", "The build tool and development server used to run the frontend. Vite provides near-instant Hot Module Replacement (HMR), meaning the browser updates in milliseconds every time a file is saved."],
        ["Tailwind CSS v4", "A utility-first CSS framework. Instead of writing custom CSS files, styles are applied directly in the HTML using utility classes (e.g., bg-blue-600, rounded-full, hover:scale-105). This speeds up styling dramatically."],
        ["Framer Motion", "A professional animation library for React. Used for scroll-triggered animations (sections fade in as you scroll), hover effects on cards, button press animations, and staggered card reveals."],
        ["React Router DOM", "Handles navigation between pages without reloading the browser. The app has three routes: / (Home), /login (Login Page), and /signup (Signup Page). This makes it a Single Page Application (SPA)."],
        ["Axios", "An HTTP client library used to make API calls from the frontend to the backend server. All login, signup, chat, and voice call requests are made using Axios."],
        ["Lucide React", "A library of 400+ clean, consistent SVG icons. Used throughout the UI for navigation icons, section icons, button icons (PhoneCall, MessageCircle, ChevronRight, etc.)."],
        ["React Hot Toast", "A library for displaying elegant notification popups (toasts). Used to show success messages ('Logged in!'), error messages ('Invalid password'), and warnings."],
        ["Context API (AuthContext)", "React's built-in state management tool. A global AuthContext stores the logged-in user's details. Any component (Navbar, ChatAgent, CallPopup) can read the current user without passing props through every layer."],
      ]),

      // ── 2. BACKEND ─────────────────────────────────────────────────────────
      sectionHeader("2.  BACKEND TECHNOLOGIES"),
      makeTable([
        ["Node.js", "The JavaScript runtime that powers the backend server. Node.js allows JavaScript to run outside the browser on the server side, handling incoming API requests, database connections, and AI calls."],
        ["Express v5", "A lightweight web framework for Node.js. Express is used to define all REST API routes (e.g., POST /api/auth/login, POST /api/chat/message, POST /api/calls/start), apply middleware, and send JSON responses."],
        ["TypeScript (Backend)", "The backend is also written in TypeScript for type safety. All request bodies, response objects, database models, and service function parameters are fully typed."],
        ["bcryptjs", "A library for securely hashing passwords. When a user registers, their password is run through bcrypt with 10 salt rounds before being stored in the database. Raw passwords are NEVER saved. On login, bcrypt compares the entered password against the stored hash."],
        ["JSON Web Token (JWT)", "A standard for creating secure, self-contained authentication tokens. When a user logs in, the server signs a JWT with a secret key and returns it to the frontend. On every protected API request, the frontend sends this token in the Authorization header, and the server verifies it."],
        ["Auth Middleware", "A custom Express middleware function (authMiddleware.ts) that runs before any protected API route. It reads the JWT from the request header, verifies its signature, and attaches the user's ID to the request object. If the token is missing or invalid, it immediately returns a 401 Unauthorized error."],
        ["CORS (Cross-Origin Resource Sharing)", "A security mechanism that controls which domains are allowed to make requests to the backend API. Configured to only allow requests from the React frontend (http://localhost:5173)."],
        ["dotenv", "A utility that loads environment variables (API keys, database passwords, JWT secrets) from a .env file into the Node.js process. This keeps all sensitive credentials out of the source code."],
        ["nodemon", "A development tool that automatically restarts the Node.js server whenever a source file is changed and saved. Eliminates the need to manually restart the server during development."],
      ]),

      // ── 3. DATABASE ────────────────────────────────────────────────────────
      sectionHeader("3.  DATABASE"),
      makeTable([
        ["MongoDB Atlas", "A cloud-hosted, NoSQL document database. All user accounts are stored here. MongoDB stores data as flexible JSON-like documents, making it ideal for a rapidly evolving project. The free tier is used for this prototype."],
        ["Mongoose", "An ODM (Object-Document Mapper) library for MongoDB. Mongoose lets us define a strict schema for the User collection (name, email, password, phone, createdAt), validate data before saving, and interact with the database using clean, readable methods like User.findById() and user.save()."],
        ["MongoDB Vector Search", "A MongoDB Atlas feature that allows storing and searching vector embeddings. Used to index the college knowledge base as 768-dimensional vectors so the AI can find semantically relevant information in response to user queries."],
      ]),

      // ── 4. AI CHATBOT ──────────────────────────────────────────────────────
      sectionHeader("4.  AI CHATBOT — RETRIEVAL-AUGMENTED GENERATION (RAG)"),
      makeTable([
        ["Google Gemini 2.5 Flash", "The Large Language Model (LLM) at the core of the AI chatbot. Gemini 2.5 Flash is Google's fastest and most efficient Gemini model. It reads the college knowledge base as context and generates warm, accurate, conversational responses as Ava the AI Counselor."],
        ["Google Gemini Embedding (gemini-embedding-001)", "A Google AI model that converts text into numerical vectors (embeddings). Each chunk of the knowledge base is converted into a 768-dimensional vector that captures its semantic meaning, enabling similarity-based search."],
        ["LangChain", "An AI application framework that orchestrates the entire RAG pipeline — connecting the text splitter, embedding model, vector store, and language model together in a unified workflow."],
        ["@langchain/google-genai", "The official LangChain adapter for Google's Gemini models. Provides the ChatGoogleGenerativeAI and GoogleGenerativeAIEmbeddings classes used to call the Gemini API within the LangChain ecosystem."],
        ["@langchain/mongodb", "The LangChain adapter for MongoDB Atlas Vector Search. Used to store and retrieve document embeddings from MongoDB using the MongoDBAtlasVectorSearch class."],
        ["@langchain/textsplitters", "A LangChain utility that splits large text documents into smaller, overlapping chunks. The RecursiveCharacterTextSplitter is used with a chunk size of 1000 characters and 200-character overlap to ensure no information is cut off at boundaries."],
        ["RAG Architecture", "Retrieval-Augmented Generation is the AI design pattern used for Ava. Instead of relying on the LLM's built-in knowledge (which would hallucinate facts), the system retrieves factual information from the college knowledge base (.txt file) and injects it directly into the prompt before asking Gemini to answer. This ensures 100% accurate responses."],
        ["System Prompt Engineering", "A carefully crafted system prompt is sent to Gemini with every request. It gives Ava her identity ('You are Ava, the friendly AI counselor for EduReach'), her constraints (only answer from the provided context), and her personality (warm, helpful, conversational)."],
      ]),

      // ── 5. VOICE AI ────────────────────────────────────────────────────────
      sectionHeader("5.  VOICE CALL AI — VAPI.AI"),
      makeTable([
        ["Vapi.ai", "An AI voice calling platform that enables real-time, natural-language voice conversations over the phone. Vapi manages the entire telephony infrastructure — dialing the number, converting the user's speech to text, sending it to an AI, converting the AI's response back to speech, and streaming it to the caller."],
        ["Vapi REST API", "The Vapi HTTP API endpoint (POST https://api.vapi.ai/call/phone) is called from the backend to trigger an outbound phone call. The request includes the assistant ID, the phone number ID, the customer's phone number, and a personalized first message for the AI to say when the call connects."],
        ["Vapi Assistant", "A pre-configured AI voice agent on the Vapi dashboard. The assistant has a defined voice, personality, system prompt, and instructions for how to handle the conversation. It is referenced by its unique VAPI_ASSISTANT_ID in the backend .env file."],
        ["Vapi Phone Number", "A virtual phone number hosted by Vapi that is used as the 'caller ID' when making outbound calls. Referenced by VAPI_PHONE_NUMBER_ID in the backend configuration."],
        ["E.164 Phone Format", "An international standard for phone number formatting (e.g., +1 234 567 8900). The backend formats all user-entered phone numbers into this standard before sending them to the Vapi API to ensure calls are routed correctly worldwide."],
      ]),

      // ── 6. DEVELOPMENT TOOLS ───────────────────────────────────────────────
      sectionHeader("6.  DEVELOPMENT TOOLS & INFRASTRUCTURE"),
      makeTable([
        ["Visual Studio Code", "The code editor used to write all frontend and backend source code."],
        ["npm (Node Package Manager)", "The package manager used to install all libraries and dependencies for both the frontend and backend."],
        ["Git", "Version control system used to track all code changes during development."],
        ["MongoDB Atlas Dashboard", "The web-based GUI for managing the MongoDB database, creating Vector Search indexes, browsing collections, and monitoring database performance."],
        ["Google AI Studio", "The web platform used to generate the Google Gemini API key for use in the backend."],
        ["Vapi Dashboard", "The web platform used to create and configure the Ava voice assistant, purchase a Vapi phone number, and get the API key and Assistant ID."],
        ["ESLint", "A static code analysis tool configured for React and TypeScript to catch code quality issues and enforce consistent coding style across the frontend."],
        [".env File", "A local configuration file that stores all sensitive credentials (database password, API keys, JWT secret) outside of the source code so they are never accidentally committed to version control."],
      ]),

      // Footer
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 600 },
        children: [new TextRun({ text: "EduReach AI Platform  |  Built with React · Node.js · MongoDB · Google Gemini · Vapi.ai  |  June 2026", italics: true, color: "94A3B8", size: 18, font: "Calibri" })],
      }),
    ],
  }],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("C:\\Edureach\\EduReach_Tech_Stack.docx", buffer);
  console.log("Done!");
});
