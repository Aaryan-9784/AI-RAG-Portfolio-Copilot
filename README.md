# 🌟 Aryan Patel — Full-Stack AI Software Engineer Portfolio & RAG Copilot

<div align="center">

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://aryan-patel-portfolio-eosin.vercel.app)
[![Live RAG API](https://img.shields.io/badge/Live_RAG_API-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://aryan-patel-portfolio.onrender.com)
[![FastAPI Swagger Docs](https://img.shields.io/badge/API_Docs-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://aryan-patel-portfolio.onrender.com/docs)
[![Google Gemini](https://img.shields.io/badge/AI_Model-Gemini_2.5_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![LangGraph](https://img.shields.io/badge/Agentic_RAG-LangGraph-FF6F00?style=for-the-badge&logo=langchain&logoColor=white)](https://www.langchain.com/langgraph)
[![React 19](https://img.shields.io/badge/Frontend-React_19_%2B_Vite_7-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![AWS Certified](https://img.shields.io/badge/AWS_Academy-Cloud_Foundations-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)](https://www.credly.com/badges/30a8f910-3dee-4593-a6b8-5c2881001230/public_url)

<br/>

### 🚀 **[Explore Live Portfolio](https://aryan-patel-portfolio-eosin.vercel.app)** &nbsp;•&nbsp; 📖 **[Interactive Swagger API Docs](https://aryan-patel-portfolio.onrender.com/docs)** &nbsp;•&nbsp; 📄 **[View Resume](https://drive.google.com/file/d/1XZa7tROTEPQgrOQ0_DTkWM5QT5nUe0gX/view?usp=sharing)**

*An enterprise-grade, full-stack portfolio paired with a real-time, stateful conversational Retrieval-Augmented Generation (RAG) assistant.*

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Live Endpoints](#-live-endpoints)
- [System Architecture](#-system-architecture)
- [Key Features](#-key-features)
- [Featured Projects](#-featured-projects)
- [Certifications & Competitive Programming](#-certifications--competitive-programming)
- [Tech Stack](#-tech-stack)
- [Repository Structure](#-repository-structure)
- [Local Quick Start Guide](#-local-quick-start-guide)
  - [1. Backend Setup (Portfolio RAG)](#1-backend-setup-portfolio-rag)
  - [2. Frontend Setup (Portfolio Frontend)](#2-frontend-setup-portfolio-frontend)
- [API Reference](#-api-reference)
- [Environment Variables](#-environment-variables)
- [Deployment Guide](#-deployment-guide)
- [Author & Connect](#-author--connect)

---

## 💡 Overview

This project is a high-performance, full-stack digital portfolio and AI assistant built for **Aryan Patel** (B.Tech in Computer Science & Engineering at Nirma University).

The repository is structured as a unified monorepo consisting of two core services:

1. **Portfolio Frontend (`Portfolio Frontend/`)**:
   - Modern, luxury dark-themed portfolio user interface built with **React 19**, **Vite 7**, **Tailwind CSS 4**, and **Framer Motion 12**.
   - Features animated project deep-dives, skill radars, credential verifications, and an integrated floating AI chat modal with markdown formatting and real-time streaming text.

2. **Portfolio RAG Backend (`Portfolio RAG/`)**:
   - Production conversational AI agent built with **FastAPI**, **LangGraph**, and **Google Gemini 2.5 Flash**.
   - Leverages **FAISS** vector similarity search over chunked and embedded PDF dossiers (`Data/*.pdf`) using `models/gemini-embedding-001`.
   - Implements **Server-Sent Events (SSE)** token streaming, conversational memory sliding windows, and recruiter-specific guardrails to deflect trick questions.

---

## 📌 Live Endpoints

| Service | Host Platform | URL | Description | Status |
| :--- | :--- | :--- | :--- | :---: |
| **Frontend Web App** | **Vercel** | [aryan-patel-portfolio-eosin.vercel.app](https://aryan-patel-portfolio-eosin.vercel.app) | Responsive React 19 client with real-time AI copilot | 🟢 Live |
| **RAG Backend API** | **Render** | [aryan-patel-portfolio.onrender.com](https://aryan-patel-portfolio.onrender.com) | FastAPI + LangGraph stateful agent backend | 🟢 Live |
| **Interactive API Docs** | **Render** | [aryan-patel-portfolio.onrender.com/docs](https://aryan-patel-portfolio.onrender.com/docs) | OpenAPI / Swagger UI test suite | 🟢 Live |

---

## ⚡ System Architecture

```mermaid
flowchart TB
    subgraph Client ["🖥️ Client Layer (Vercel)"]
        User(["👤 Recruiter / Visitor"]) <--> UI["React 19 + Framer Motion UI"]
        UI <--> ChatModal["Floating Chat Copilot Component"]
    end

    subgraph API ["⚡ API Layer (Render - FastAPI)"]
        ChatModal -->|POST /api/chat/stream (SSE)| Endpoint["FastAPI Event Streamer"]
        Endpoint --> StateGraph["LangGraph StateGraph Workflow"]
    end

    subgraph RAG ["🧠 LangGraph RAG Pipeline"]
        StateGraph --> NodeRetrieve["1. Retrieve Node\n(FAISS Similarity Search, k=7)"]
        NodeRetrieve --> NodeGenerate["2. Generate Node\n(Sliding History + Recruiter Persona Prompt)"]
        NodeGenerate --> GeminiLLM["Google Gemini 2.5 Flash\n(ChatGoogleGenerativeAI)"]
    end

    subgraph DataStore ["📚 Knowledge Base"]
        PDFs["PDF Documents\n(Resume & Aryan Details)"] --> TextSplitter["RecursiveCharacterTextSplitter\n(chunk_size=500, overlap=100)"]
        TextSplitter --> Embeddings["Gemini Embeddings\n(models/gemini-embedding-001)"]
        Embeddings --> FAISSStore[("FAISS Vector Index\n(faiss_index/)")]
        FAISSStore -.-> NodeRetrieve
    end

    GeminiLLM -->|Streamed Token Chunks| Endpoint
    Endpoint -->|Server-Sent Events: data: {"content": "..."}| ChatModal
```

### LangGraph State Machine Details:
- **`State` Schema**: Tracks `human_message` history, `ai_messages` history, and retrieved document `context`.
- **`retrieve` Node**: Executes top-$k=7$ similarity search on the local FAISS index based on the user's latest query.
- **`generate` Node**: Synthesizes the retrieved context, system persona guidelines, and last 3 message turns into a prompt template passed to Google Gemini 2.5 Flash.

---

## 🚀 Key Features

- 🤖 **Stateful Conversational RAG Copilot**:
  - **Zero-Latency Feel**: Server-Sent Events (SSE) stream tokens directly from Gemini 2.5 Flash to the chat UI.
  - **Strict Grounding**: Answers are grounded purely in Aryan's verified resume and project dossiers, preventing hallucinations.
  - **Recruiter Guardrails**: Equipped with humor-infused deflections for edge cases and trap questions (e.g. *"Why shouldn't I hire Aryan?"*).
  - **Markdown & Code Rendering**: Chat window formats code snippets, bullet points, and hyperlinks with `react-markdown` and `remark-gfm`.

- 💎 **Modern Dark Luxury UI/UX**:
  - Precision aesthetics with deep dark tones and lime green (`#a3e635`) highlights.
  - Fluid micro-interactions and smooth page transitions using **Framer Motion 12**.
  - Accessible modal dialogs with keyboard navigation (`Escape` key support, background scroll locking).

- 📱 **Interactive Project & Detail Modals**:
  - Comprehensive breakdowns of project architecture, core highlights, and direct GitHub / Live deployment links.

- 📜 **Verified Credentials Showcase**:
  - Direct integration with Credly for AWS Academy Graduate certification verification.
  - Live competitive programming rating showcase across Codeforces, CodeChef, and LeetCode.

---

## 🏆 Featured Projects

| Project | Domain | Tech Stack | Highlights | Links |
| :--- | :--- | :--- | :--- | :---: |
| **Luxoria** | Luxury Fleet Orchestration | React 19, Node.js, Express, MongoDB, Razorpay, JWT | Multi-portal architecture (User, Vendor, Admin), real-time fleet availability, HMAC-256 payment verification, escrow payouts. | [Live Demo](https://luxoria-iota.vercel.app) • [GitHub](https://github.com/Aaryan-9784/Luxoria) |
| **BookMyTable** | Dining Reservation Engine | MERN Stack, Server-Sent Events, Cloudinary, Nodemailer | Multi-zone dining inventory (Main Hall, Terrace, VIP, Rooftop), zero-polling live SSE notifications, ₹150 deposit guarantee against no-shows. | [Live Demo](https://book-my-table-dun.vercel.app) • [GitHub](https://github.com/Aaryan-9784/BookMyTable) |
| **Skillora** | Freelancer OS & AI Marketplace | React, Gemini AI, WebRTC, Socket.IO, Express, MongoDB | Google Gemini AI project copilot for automated scoping, peer-to-peer WebRTC video meetings, live Socket.IO Kanban boards, milestone escrow. | [Live Demo](https://skillora-gamma.vercel.app) • [GitHub](https://github.com/Aaryan-9784/Skillora) |
| **PayVigil** | Autonomous AI Payment Recovery | FastAPI, Python, Supabase, WebSockets, Razorpay | Built for **Razorpay Buildathon 2026**. Sub-200ms multi-agent root cause diagnosis on failed webhooks, autonomous self-healing recovery workflows. | [Live Demo](https://pay-vigil.vercel.app) • [GitHub](https://github.com/Aaryan-9784/PayVigil) |

---

## 📜 Certifications & Competitive Programming

- 🎓 **AWS Academy Graduate — Cloud Foundations**
  - Issued by: **Amazon Web Services (AWS)**
  - Verification: [View Credly Badge](https://www.credly.com/badges/30a8f910-3dee-4593-a6b8-5c2881001230/public_url)
- ⚡ **Competitive Programming & Problem Solving**:
  - **Codeforces**: Pupil (Peak Rating: 1200+)
  - **CodeChef**: 3-Star Coder (Peak Rating: 1600+)
  - **DSA Mastery**: 500+ Data Structures & Algorithms problems solved across LeetCode, Codeforces, and CodeChef.

---

## 🛠️ Tech Stack

```
Frontend:            React 19 | Vite 7 | Tailwind CSS 4 | Framer Motion 12 | React Markdown
Backend API:         FastAPI | Uvicorn | Pydantic v2 | Python 3.12
AI & Orchestration:  Google Gemini 2.5 Flash | LangGraph | LangChain | Gemini Embeddings
Vector Database:     FAISS (Facebook AI Similarity Search) | PyPDF
Infrastructure:      Vercel (Client SPA) | Render (FastAPI Web Service) | Git & GitHub
```

| Category | Technologies |
| :--- | :--- |
| **Frontend UI** | React 19, Vite 7, Tailwind CSS 4, PostCSS, Framer Motion 12, React Icons, React Markdown, Remark GFM |
| **Backend & Server** | Python 3.12, FastAPI, Uvicorn, Pydantic, Python-Dotenv, CORS Middleware |
| **AI / Agentic RAG** | Google Gemini 2.5 Flash (`ChatGoogleGenerativeAI`), `models/gemini-embedding-001`, LangGraph StateGraph, LangChain Core |
| **Vector Store & Ingestion** | FAISS (`faiss-cpu`), PyPDF (`pypdf`), RecursiveCharacterTextSplitter |
| **Hosting & Cloud** | Vercel (Frontend), Render (Backend API), Git |

---

## 📂 Repository Structure

```text
AI-RAG-Portfolio-Copilot/
│
├── Portfolio Frontend/                  # React 19 + Vite Client Application (Vercel)
│   ├── public/                          # Static assets, logos, and favicons
│   │   ├── favicon.svg                  # Brand favicon
│   │   └── image.png                    # Portfolio preview banner
│   ├── src/
│   │   ├── assets/                      # Image assets and icons
│   │   ├── components/                  # Modular UI components
│   │   │   ├── Hero.jsx                 # Hero section with CTA & social links
│   │   │   ├── About.jsx                # Background, skills, and competitive programming
│   │   │   ├── Projects.jsx             # Project showcase container
│   │   │   ├── ProjectCard.jsx          # Individual project card with hover states
│   │   │   ├── ProjectDetails.jsx       # Detailed project modal overlay
│   │   │   ├── Certifications.jsx       # AWS certification badge showcase
│   │   │   ├── Chatbot.jsx              # Streaming RAG copilot interface (SSE client)
│   │   │   ├── Navbar.jsx               # Navigation bar with responsive menu
│   │   │   ├── Footer.jsx               # Site footer & copyright
│   │   │   └── Contact.jsx              # Contact CTA section
│   │   ├── data/                        # Static metadata & profile content
│   │   │   ├── projects.json            # High-level project summary data
│   │   │   ├── project_details.json     # In-depth architectural details & gallery images
│   │   │   ├── skills.json              # Grouped technical skillsets
│   │   │   ├── certifications.json      # Verified credential metadata
│   │   │   └── socials.json             # Social links and profiles
│   │   ├── App.jsx                      # Main React application shell
│   │   ├── index.css                    # Tailwind CSS 4 global stylesheet
│   │   └── main.jsx                     # Vite entry point
│   ├── package.json                     # Frontend dependencies & scripts
│   ├── vite.config.js                   # Vite configuration
│   └── .gitignore                       # Frontend-specific ignore rules
│
├── Portfolio RAG/                       # FastAPI + LangGraph Backend (Render)
│   ├── Data/                            # Ground truth knowledge base
│   │   ├── Aryan Details.pdf            # In-depth technical background dossier
│   │   └── Aryan Patel Resume.pdf       # Official resume document
│   ├── faiss_index/                     # Generated vector embeddings index
│   │   ├── index.faiss                  # FAISS similarity search index
│   │   └── index.pkl                    # Pickled document chunk store
│   ├── llms/
│   │   └── model.py                     # Gemini 2.5 Flash & Gemini Embeddings initialization
│   ├── nodes/
│   │   ├── retrieve.py                  # LangGraph Node: FAISS k=7 document retriever
│   │   └── generate.py                  # LangGraph Node: Prompt synthesis & LLM call
│   ├── prompts/
│   │   └── rag_prompt.py                # Recruiter-focused system persona & guardrails
│   ├── schemas/
│   │   └── rag_state.py                 # LangGraph TypedDict state schema
│   ├── graph.py                         # StateGraph assembly & compilation
│   ├── rag_creation.py                  # Offline pipeline: PDF loader, chunker & FAISS builder
│   ├── server.py                        # FastAPI server with CORS & SSE streaming endpoint
│   ├── requirements.txt                 # Python dependencies
│   ├── .env.example                     # Sample environment variable template
│   └── .gitignore                       # Backend-specific ignore rules
│
├── .gitignore                           # Master repository .gitignore
└── README.md                            # Comprehensive project documentation
```

---

## 💻 Local Quick Start Guide

Follow these steps to run both the **Backend API** and **Frontend Web App** locally.

### Prerequisites
- **Node.js**: v18.0.0 or higher ([Download Node.js](https://nodejs.org/))
- **Python**: v3.10, v3.11, or v3.12 ([Download Python](https://www.python.org/))
- **Google Gemini API Key**: ([Get a free key from Google AI Studio](https://aistudio.google.com/))

---

### 1. Backend Setup (`Portfolio RAG`)

Open a terminal and navigate to `Portfolio RAG`:

```bash
# 1. Navigate to the backend directory
cd "Portfolio RAG"

# 2. Create and activate a Python virtual environment
# On Windows:
python -m venv venv
.\venv\Scripts\activate

# On macOS/Linux:
python3 -m venv venv
source venv/bin/activate

# 3. Install backend dependencies
pip install -r requirements.txt

# 4. Create your .env file
cp .env.example .env
```

Edit `.env` and paste your Gemini API key:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=8000
```

```bash
# 5. (Optional) Rebuild the vector database if you modified any PDFs:
python rag_creation.py

# 6. Start the FastAPI backend server
python server.py
```

The backend server will start at:
- **API Health Check**: [http://localhost:8000/](http://localhost:8000/)
- **Interactive Swagger Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

### 2. Frontend Setup (`Portfolio Frontend`)

Open a **new terminal** and navigate to `Portfolio Frontend`:

```bash
# 1. Navigate to the frontend directory
cd "Portfolio Frontend"

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

The frontend application will start at:
- **Local URL**: [http://localhost:5173](http://localhost:5173)

> **Note**: In local development, the frontend automatically defaults to `http://127.0.0.1:8000` for backend API calls if no `VITE_BACKEND_URL` environment variable is set.

---

## 📡 API Reference

### 1. Health Check
```http
GET /
```
**Response (`200 OK`):**
```json
{
  "status": "healthy",
  "service": "Aryan Patel Portfolio RAG API",
  "model": "gemini-2.5-flash"
}
```

---

### 2. Streaming Chat (Server-Sent Events)
```http
POST /api/chat/stream
Content-Type: application/json
```
**Request Body:**
```json
{
  "message": "What projects has Aryan built using React and AI?",
  "history": [
    { "type": "human", "content": "Hi there!" },
    { "type": "ai", "content": "Hello! How can I help you explore Aryan's background today?" }
  ]
}
```
**Response (`text/event-stream`):**
```
data: {"content": "Aryan "}

data: {"content": "has built "}

data: {"content": "Skillora, a "}

data: {"content": "freelancer platform with Gemini AI..."}

data: [DONE]
```

---

### 3. Non-Streaming Chat
```http
POST /api/chat
Content-Type: application/json
```
**Request Body:**
```json
{
  "message": "Give me a quick summary of Aryan's tech stack.",
  "history": []
}
```
**Response (`200 OK`):**
```json
{
  "content": "Aryan specializes in React 19, Node.js, Express, MongoDB, Python, FastAPI, and Agentic RAG workflows using LangGraph and Google Gemini."
}
```

---

## ⚙️ Environment Variables

### Backend (`Portfolio RAG/.env`)
| Variable | Required | Default | Description |
| :--- | :---: | :---: | :--- |
| `GEMINI_API_KEY` | **Yes** | — | Google Gemini API key used for embeddings and generation |
| `GOOGLE_API_KEY` | Optional | — | Fallback alias for `GEMINI_API_KEY` |
| `PORT` | Optional | `8000` | Port on which the FastAPI server listens |

### Frontend (`Portfolio Frontend/.env` or Vercel Environment)
| Variable | Required | Default | Description |
| :--- | :---: | :---: | :--- |
| `VITE_BACKEND_URL` | Optional in Local, **Yes in Prod** | `http://127.0.0.1:8000` | Base URL pointing to the live FastAPI backend on Render |

---

## 🚢 Deployment Guide

### Deploying Backend to Render
1. Create a new **Web Service** on [Render](https://render.com/).
2. Connect the GitHub repository `Aaryan-9784/Aryan-Patel-Portfolio`.
3. Set **Root Directory** to `Portfolio RAG`.
4. Configure Build & Start settings:
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variable:
   - `GEMINI_API_KEY` = `<your_api_key>`

### Deploying Frontend to Vercel
1. Create a new project on [Vercel](https://vercel.com/).
2. Connect the GitHub repository `Aaryan-9784/Aryan-Patel-Portfolio`.
3. Set **Root Directory** to `Portfolio Frontend`.
4. Framework Preset: **Vite**.
5. Add Environment Variable:
   - `VITE_BACKEND_URL` = `https://aryan-patel-portfolio.onrender.com`
6. Deploy!

---

## 📬 Author & Connect

**Aryan Patel**  
*B.Tech in Computer Science & Engineering — Institute of Technology, Nirma University (ITNU)*

- 🌐 **Live Portfolio**: [aryan-patel-portfolio-eosin.vercel.app](https://aryan-patel-portfolio-eosin.vercel.app)
- 💼 **LinkedIn**: [linkedin.com/in/aspatel9784](https://www.linkedin.com/in/aspatel9784/)
- 🐙 **GitHub**: [github.com/Aaryan-9784](https://github.com/Aaryan-9784)
- 📧 **Email**: [aaryanpatel9784@gmail.com](mailto:aaryanpatel9784@gmail.com)
- 📄 **Resume**: [Download / View PDF](https://drive.google.com/file/d/1XZa7tROTEPQgrOQ0_DTkWM5QT5nUe0gX/view?usp=sharing)
- 🏅 **AWS Certification**: [Credly Verification](https://www.credly.com/badges/30a8f910-3dee-4593-a6b8-5c2881001230/public_url)

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/Aaryan-9784">Aryan Patel</a>. Star ⭐ this repository if you find it inspiring!</sub>
</div>

