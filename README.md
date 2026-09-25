# Aryan Patel — Full-Stack AI Software Engineer Portfolio

<div align="center">

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://aryan-patel-portfolio-eosin.vercel.app)
[![Live RAG API](https://img.shields.io/badge/Live_RAG_API-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://aryan-patel-portfolio.onrender.com)
[![Swagger Docs](https://img.shields.io/badge/API_Docs-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://aryan-patel-portfolio.onrender.com/docs)
[![License](https://img.shields.io/badge/License-MIT-a3e635?style=for-the-badge&logoColor=black)](LICENSE)

<br/>

### 🌐 **[https://aryan-patel-portfolio-eosin.vercel.app](https://aryan-patel-portfolio-eosin.vercel.app)**
**Production AI-Powered Portfolio & Conversational RAG Intelligence Service**

</div>

---

## 📌 Live Endpoints

| Service | Platform | Live URL | Description |
| :--- | :--- | :--- | :--- |
| **Frontend Web App** | **Vercel** | [aryan-patel-portfolio-eosin.vercel.app](https://aryan-patel-portfolio-eosin.vercel.app) | Responsive React 19 portfolio UI with streaming AI chat |
| **RAG Backend API** | **Render** | [aryan-patel-portfolio.onrender.com](https://aryan-patel-portfolio.onrender.com) | FastAPI + LangGraph stateful agent backend |
| **Interactive API Docs** | **Render** | [aryan-patel-portfolio.onrender.com/docs](https://aryan-patel-portfolio.onrender.com/docs) | Interactive Swagger UI for testing API endpoints |

---

## ⚡ Architecture

```mermaid
flowchart LR
    User([👤 Recruiter / Visitor]) <-->|Browse & Chat| Frontend["🖥️ React 19 Frontend\n(Vercel)"]
    Frontend <-->|SSE Stream /api/chat/stream| Backend["⚡ FastAPI Backend\n(Render)"]
    
    subgraph RAGEngine ["🧠 Portfolio RAG Intelligence"]
        Backend --> StateGraph["LangGraph Workflow\n(retrieve ➔ generate)"]
        StateGraph <-->|Similarity Search k=7| FAISS[("FAISS Vector Index\n(Resume & Dossier)")]
        StateGraph <-->|Prompt + Context| Gemini["Google Gemini 2.5 Flash\n(ChatGoogleGenerativeAI)"]
    end
```

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 7, Tailwind CSS 4, Framer Motion 12, React Markdown, Remark GFM
- **Backend**: FastAPI, Uvicorn, LangGraph, LangChain, Pydantic, Python 3.12
- **AI & RAG**: Google Gemini 2.5 Flash, `models/gemini-embedding-001`, FAISS Vector Search, PyPDF
- **Infrastructure**: Vercel (Client Hosting), Render (API Web Service)

---

## 🚀 Key Features

- **Conversational RAG Assistant**:
  - Real-time token streaming via Server-Sent Events (SSE).
  - Grounded strictly in Aryan's resume and technical background documents (`Data/*.pdf`).
  - Intelligent persona with built-in guardrails and edge-case deflection.
  - Interactive Swagger API documentation at [`/docs`](https://aryan-patel-portfolio.onrender.com/docs).
- **Modern Full-Stack Showcase**:
  - Dark luxury aesthetic with `#a3e635` lime accents and Framer Motion micro-interactions.
  - Interactive project detail modals with architecture breakdowns and live demo links.
  - Verified AWS Academy Graduate certification badge ([Credly link](https://www.credly.com/badges/30a8f910-3dee-4593-a6b8-5c2881001230/public_url)).
  - Competitive programming rating showcase: **Pupil on Codeforces**, **3-Star on CodeChef**, 500+ DSA problems solved.

---

## 🏆 Featured Projects

| Project | Domain | Stack | Highlights |
| :--- | :--- | :--- | :--- |
| **[Luxoria](https://luxoria-iota.vercel.app)** | Luxury Fleet Orchestration | React 19, Node.js, Express, MongoDB, Razorpay | Role-Based Access Control (RBAC), real-time availability, HMAC-256 payment verification, escrow payouts. |
| **[BookMyTable](https://book-my-table-dun.vercel.app)** | Dining Reservation Engine | MERN Stack, Server-Sent Events, Cloudinary | Multi-zone dining inventory, zero-polling live SSE updates, token deposit guarantees against no-shows. |
| **[Skillora](https://skillora-gamma.vercel.app)** | Freelancer OS & AI Marketplace | React, Gemini AI, WebRTC, Socket.IO, Express | Gemini AI project planning copilot, peer-to-peer WebRTC video calls, live Kanban boards, milestone escrow. |
| **[PayVigil](https://pay-vigil.vercel.app)** | Autonomous AI Payment Recovery | FastAPI, Python, Supabase, WebSockets, Razorpay | Developed for Razorpay Buildathon 2026. Sub-200ms multi-agent diagnosis on failed webhooks, autonomous retries. |

---

## 📂 Repository Structure

```text
Aryan-Patel-Portfolio/
├── Portfolio Frontend/                 # React 19 Client (Vercel)
│   ├── index.html                      # Entry HTML with custom AP. favicons
│   ├── src/
│   │   ├── components/                 # Hero, Projects, About, Certifications, Chatbot
│   │   ├── data/                       # Projects, skills, credentials, and socials data
│   │   └── App.jsx                     # Core application layout
│   └── package.json
│
└── Portfolio RAG/                      # FastAPI + LangGraph AI Service (Render)
    ├── server.py                       # FastAPI application with CORS & SSE streaming
    ├── graph.py                        # LangGraph StateGraph pipeline assembly
    ├── rag_creation.py                 # PDF loader, splitter, and FAISS index generator
    ├── nodes/                          # Retrieve (FAISS) & Generate (Gemini 2.5 Flash)
    ├── prompts/                        # Recruiter-focused system persona & guardrails
    ├── schemas/                        # TypedDict LangGraph state models
    ├── Data/                           # Grounding PDFs (Resume and Technical Details)
    ├── faiss_index/                    # Built vector database index files
    └── requirements.txt                # Python backend dependencies
```

---

## 💻 Local Quick Start

### 1. Run the RAG Backend
```bash
cd "Portfolio RAG"
python -m venv venv
# Windows: .\venv\Scripts\activate | Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
```
Create `.env` inside `Portfolio RAG`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
Generate index and start server:
```bash
python rag_creation.py   # Only needed once or when PDFs change
python server.py         # Runs on http://localhost:8000
```

### 2. Run the Frontend
```bash
cd "Portfolio Frontend"
npm install
npm run dev              # Runs on http://localhost:5173
```

---

## ⚙️ Environment Configuration

| Variable | Scope | Required | Purpose |
| :--- | :--- | :---: | :--- |
| `GEMINI_API_KEY` | Backend (`Portfolio RAG`) | **Yes** | Authenticates with Google Gemini 2.5 Flash & Embeddings |
| `VITE_BACKEND_URL` | Frontend (`Portfolio Frontend`) | **Yes (Prod)** | Points to the live Render backend (`https://aryan-patel-portfolio.onrender.com`) |

---

## 📬 Contact & Connect

- **Aryan Patel** — B.Tech Computer Science & Engineering, Nirma University (ITNU)
- **Email**: [aaryanpatel9784@gmail.com](mailto:aaryanpatel9784@gmail.com)
- **LinkedIn**: [linkedin.com/in/aspatel9784](https://www.linkedin.com/in/aspatel9784/)
- **GitHub**: [github.com/Aaryan-9784](https://github.com/Aaryan-9784)
- **Portfolio**: [aryan-patel-portfolio-eosin.vercel.app](https://aryan-patel-portfolio-eosin.vercel.app)
- **Resume**: [View on Google Drive](https://drive.google.com/file/d/1XZa7tROTEPQgrOQ0_DTkWM5QT5nUe0gX/view?usp=sharing)
