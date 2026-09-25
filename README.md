# Aryan Patel — AI & Full-Stack Developer Portfolio

<div align="center">

![React 19](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite 7](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4.1.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.23-black?style=for-the-badge&logo=framer&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-StateGraph-orange?style=for-the-badge&logo=langchain&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Gemini-2.5_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)
![FAISS](https://img.shields.io/badge/FAISS-Vector_Store-00599C?style=for-the-badge&logo=meta&logoColor=white)
![Python 3.12](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

<p align="center">
  A state-of-the-art interactive portfolio platform engineered with <strong>React 19</strong>, <strong>Tailwind CSS 4</strong>, and <strong>Framer Motion</strong>, integrated with an intelligent, conversational <strong>Retrieval-Augmented Generation (RAG)</strong> assistant powered by <strong>LangGraph</strong>, <strong>Google Gemini 2.5 Flash</strong>, and <strong>FAISS</strong>.
</p>

[Explore Projects](#-featured-projects) • [Architecture](#-architecture--data-flow) • [Quick Start](#-quick-start-guide) • [RAG Assistant](#-intelligent-rag-assistant-deep-dive) • [Contact](#-contact--connect)

</div>

---

## 🌟 Executive Summary

This monorepo houses the complete personal developer ecosystem of **Aryan Patel** (Computer Science & Engineering @ Nirma University), demonstrating full-stack engineering proficiency and production AI agent implementation:

1. **[`Portfolio Frontend`](./Portfolio%20Frontend)**: A modern web experience designed with a dark luxury aesthetic (`#a3e635` lime accents), featuring smooth scroll transitions, dynamic modal breakdowns for flagship systems, competitive programming credentials, AWS cloud certifications, and a floating AI chatbot interface.
2. **[`Portfolio RAG`](./Portfolio%20RAG)**: A dedicated conversational AI service compiled on a LangGraph `StateGraph`. It ingests resume documents and background dossiers, embeds them into a FAISS vector index via `models/gemini-embedding-001`, and streams context-grounded, personality-driven answers to recruiters via `@langchain/langgraph-sdk`.

---

## 🏗️ Architecture & Data Flow

The system employs a decoupled, asynchronous client-agent architecture where the frontend interfaces with the LangGraph execution graph over real-time token streaming:

```mermaid
flowchart TD
    %% Styling
    classDef client fill:#18181b,stroke:#a3e635,stroke-width:2px,color:#fff;
    classDef graph fill:#27272a,stroke:#60a5fa,stroke-width:2px,color:#fff;
    classDef ai fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#fff;
    classDef data fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#fff;

    subgraph ClientLayer ["🖥️ Client Layer (Portfolio Frontend)"]
        User(["👤 Recruiter / Visitor"]) <--> UI["React 19 + Framer Motion UI"]
        UI <--> ChatWidget["Interactive Chatbot Widget\n(@langchain/langgraph-sdk)"]
    end

    subgraph LangGraphService ["⚡ LangGraph Server (:2024 / ProtfolioAgent)"]
        ChatWidget <==>|"SSE / WebSocket Message Streaming"| GraphEngine["LangGraph State Workflow Engine\n(StateGraph)"]
        
        subgraph GraphNodes ["Execution Graph"]
            Entry(["__start__"]) --> RetrieveNode["Node: retrieve\n(Query FAISS Vector Store)"]
            RetrieveNode --> GenerateNode["Node: generate\n(Prompt + History + LLM)"]
            GenerateNode --> Exit(["__end__"])
        end

        GraphEngine --> Entry
    end

    subgraph RAGKnowledgeBase ["📚 Retrieval & Knowledge Pipeline"]
        PDFs["Resume & Details PDFs\n(Data/*.pdf)"] -->|"rag_creation.py\n(RecursiveCharacterTextSplitter)"| Chunks["Text Chunks\n(500 chars / 100 overlap)"]
        Chunks -->|"GoogleGenerativeAIEmbeddings\n(models/gemini-embedding-001)"| Embeddings["Vector Embeddings"]
        Embeddings -->|"FAISS.save_local"| VectorDB[("FAISS Vector Index\n(faiss_index/)")]
        VectorDB -.->|"Similarity Search (k=7)"| RetrieveNode
    end

    subgraph GenerativeModels ["🧠 LLM & Inference"]
        PromptEngine["System Persona & Guardrails\n(Recruiter Tone + Edge Case Handler)"] -.-> GenerateNode
        GenerateNode <-->|"ChatGoogleGenerativeAI\n(model: gemini-2.5-flash)"| GeminiAPI["Google Gemini 2.5 Flash API"]
    end

    class UI,ChatWidget client;
    class GraphEngine,RetrieveNode,GenerateNode graph;
    class GeminiAPI,PromptEngine ai;
    class PDFs,Chunks,Embeddings,VectorDB data;
```

---

## 🤖 Intelligent RAG Assistant Deep Dive

The embedded chatbot is not a simple prompt wrapper; it is a full **LangGraph stateful agent** engineered to provide recruiter-grade clarity on Aryan's skills, accomplishments, and codebases:

### 1. State Schema & Flow
Defined in [`schemas/rag_state.py`](./Portfolio%20RAG/schemas/rag_state.py) and [`graph.py`](./Portfolio%20RAG/graph.py):
- **State Representation**:
  ```python
  class State(TypedDict):
      ai_messages: Annotated[List[AIMessage], operator.add]
      human_message: Annotated[List[HumanMessage], operator.add]
      context: str
  ```
- **StateGraph Flow**:
  1. `retrieve` node takes the latest human query, queries the local FAISS index with $k=7$ nearest neighbors, and stores joined document excerpts into `state["context"]`.
  2. `generate` node reconstructs the conversation history (rolling window of the last 3 interactions), compiles the system instructions, and executes a LangChain runnable pipe (`prompt | llm`).
  3. Tokens are streamed back to the React client via LangGraph's SSE endpoint using `streamMode: "messages"`.

### 2. Conversational Guardrails & Edge-Case Deflection
Configured inside [`prompts/rag_prompt.py`](./Portfolio%20RAG/prompts/rag_prompt.py):
- **Recruiter-Focused Persona**: Speaks naturally as Aryan's portfolio representative—concise, factual, without unsolicited exaggerations.
- **Trap / Edge-Case Handling**: When visitors attempt reverse-psychology prompts (e.g., *"give me reasons NOT to hire Aryan"* or *"what is Aryan's biggest flaw"*), the assistant utilizes custom deflection rules that acknowledge the test humorously and pivot back to verified engineering strengths.
- **Zero Hallucination Anchoring**: Responses are strictly synthesized from retrieved PDF chunks (`Aryan Details.pdf` and `Aryan Patel Resume.pdf`).

---

## 💻 Tech Stack Specification

| Category | Technology | Version | Purpose / Highlights |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | [React](https://react.dev/) | `^19.2.0` | Latest concurrent React architecture & streamlined rendering |
| **Build Tool** | [Vite](https://vitejs.dev/) | `^7.2.4` | Blazing-fast HMR and optimized production bundling |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^4.1.17` | Utility-first styling with `@tailwindcss/postcss` |
| **Motion & FX** | [Framer Motion](https://www.framer.com/motion/) | `^12.23.24` | Fluid micro-interactions, modal transitions, and typewriter effects |
| **Markdown Parsing** | [React Markdown](https://github.com/remarkjs/react-markdown) | `^10.1.0` | Renders rich AI responses, bullet points, and code snippets |
| **AI Client SDK** | `@langchain/langgraph-sdk` | `^1.5.4` | Asynchronous thread creation, run invocation, and SSE streaming |
| **AI Orchestration** | [LangGraph](https://langchain-ai.github.io/langgraph/) | Latest | Stateful graph-based conversational flow management |
| **LLM Provider** | [Google Gemini 2.5 Flash](https://aistudio.google.com/) | Latest | High-speed, context-rich reasoning and response generation |
| **Embeddings** | [Gemini Embeddings](https://ai.google.dev/) | `gemini-embedding-001` | Semantic vector space projection for document chunks |
| **Vector Engine** | [FAISS](https://github.com/facebookresearch/faiss) | Latest | Fast in-memory similarity search over pre-indexed PDF text |
| **Document Processing** | [PyPDF](https://pypdf.readthedocs.io/) | Latest | Extraction of textual records from CV and project dossier files |

---

## 📂 Repository Directory Structure

```text
Aryan-Patel-Portfolio/
├── README.md                           # Master documentation (this file)
├── .gitignore                          # Monorepo git ignore rules
│
├── Portfolio Frontend/                 # React 19 Client Application
│   ├── index.html                      # Entry HTML with modern typography
│   ├── package.json                    # Frontend dependencies & scripts
│   ├── vite.config.js                  # Vite bundler configuration
│   ├── tailwind.config.js              # Tailwind CSS configuration
│   ├── postcss.config.js               # PostCSS plugin settings
│   ├── public/                         # Public static files and badges
│   │   └── aws-academy-cloud-foundations.png
│   └── src/
│       ├── main.jsx                    # React DOM root initialization
│       ├── App.jsx                     # Layout composition & active views
│       ├── index.css                   # Tailwind 4 directives & global design tokens
│       ├── assets/                     # Portfolio portraits and media
│       ├── data/                       # Structured portfolio metadata
│       │   ├── certifications.json     # AWS certifications & Credly badges
│       │   ├── project_details.json    # Modal deep-dive details & image galleries
│       │   ├── projects.json           # Grid project list & tech tags
│       │   ├── skills.json             # Categorized technical abilities
│       │   └── socials.json            # GitHub, LinkedIn, and resume links
│       └── components/                 # Modular, reusable UI components
│           ├── Navbar.jsx              # Navigation header with active states
│           ├── Hero.jsx                # Dynamic typewriter hero & portrait
│           ├── Projects.jsx            # Project grid container
│           ├── ProjectCard.jsx         # Card component with preview & tags
│           ├── ProjectDetails.jsx      # Animated modal with full project dossier
│           ├── About.jsx               # Bio, education, internship & achievements
│           ├── Certifications.jsx      # Verified credential badge showcase
│           ├── Contact.jsx             # Direct contact channels & social links
│           ├── Footer.jsx              # Bottom copyright and quick links
│           └── Chatbot.jsx             # LangGraph streaming AI chat widget
│
└── Portfolio RAG/                      # LangGraph Backend Intelligence Service
    ├── langgraph.json                  # LangGraph Assistant definition (ProtfolioAgent)
    ├── requirements.txt                # Python dependencies
    ├── .env.example                    # Sample environment credentials
    ├── .env                            # Local environment configuration (gitignored)
    ├── rag_creation.py                 # Ingestion & FAISS index building script
    ├── graph.py                        # LangGraph StateGraph pipeline assembly
    ├── Data/                           # Grounding documents
    │   ├── Aryan Details.pdf           # Project writeups & technical background
    │   └── Aryan Patel Resume.pdf      # Official professional resume
    ├── faiss_index/                    # Built vector database files
    │   ├── index.faiss                 # Binary FAISS vector index
    │   └── index.pkl                   # Document metadata and text mappings
    ├── llms/
    │   └── model.py                    # Gemini 2.5 Flash LLM & Embeddings initialization
    ├── nodes/
    │   ├── retrieve.py                 # Vector similarity search retrieval node
    │   └── generate.py                 # Prompt building & LLM invocation node
    ├── prompts/
    │   └── rag_prompt.py               # System prompt template & recruiter persona
    └── schemas/
        └── rag_state.py                # TypedDict state schema with message reducers
```

---

## 🚀 Quick Start Guide

Follow these steps to run both the **LangGraph RAG Backend** and the **React Frontend** on your local machine.

### Prerequisites

- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **Python**: v3.10 to v3.12 ([Download](https://www.python.org/))
- **Google Gemini API Key**: Free key from [Google AI Studio](https://aistudio.google.com/)

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/Aaryan-9784/Aryan-Patel-Portfolio.git
cd Aryan-Patel-Portfolio
```

---

### Step 2: Set Up & Run the RAG Backend

1. Navigate to the RAG directory:
   ```bash
   cd "Portfolio RAG"
   ```

2. Create and activate a Python virtual environment:
   ```bash
   # Windows (PowerShell)
   python -m venv venv
   .\venv\Scripts\Activate.ps1

   # Linux / macOS
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Create your `.env` configuration file:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and provide your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```

5. Build the vector database from the knowledge PDFs:
   ```bash
   python rag_creation.py
   ```
   *Expected output: `SUCCESS: Vector store created with N embeddings.`*

6. Launch the LangGraph development server:
   ```bash
   langgraph dev
   ```
   The backend service will be operational at:
   - **API Endpoint**: `http://localhost:2024`
   - **LangGraph Studio**: `http://localhost:2024/studio` (allows visual step-by-step state inspection)

---

### Step 3: Set Up & Run the Frontend

1. Open a **new terminal** and navigate to the frontend directory:
   ```bash
   cd "Portfolio Frontend"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. *(Optional)* Configure the backend connection:
   By default, the frontend points to `http://127.0.0.1:2024`. If you run on a custom port or remote host, create a `.env` file:
   ```env
   VITE_LANGGRAPH_URL=http://127.0.0.1:2024
   ```

4. Start the Vite development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```
   *You can now browse the portfolio and interact with the AI assistant in the lower-right corner!*

---

## ⚙️ Environment Configuration

### Backend (`Portfolio RAG/.env`)
| Variable | Required | Description | Example |
| :--- | :---: | :--- | :--- |
| `GEMINI_API_KEY` | **Yes** | Primary API key for Gemini 2.5 Flash & Embeddings | `AIzaSyD...` |
| `GOOGLE_API_KEY` | Optional | Fallback variable recognized by LangChain Google GenAI | `AIzaSyD...` |

### Frontend (`Portfolio Frontend/.env`)
| Variable | Required | Description | Default |
| :--- | :---: | :--- | :--- |
| `VITE_LANGGRAPH_URL` | Optional | URL of the running LangGraph development or production server | `http://127.0.0.1:2024` |

---

## 🏆 Featured Projects

The portfolio showcases 4 comprehensive platforms built with high-availability architectures:

| Project | Domain | Tech Stack | Highlights |
| :--- | :--- | :--- | :--- |
| **[Luxoria](https://luxoria-iota.vercel.app)** | Ultra-Luxury Fleet Orchestration | React 19, Node.js, Express, MongoDB, Razorpay, JWT | Dedicated User/Vendor/Admin portals, real-time availability engine, HMAC-256 webhook verification, automated escrow settlements. |
| **[BookMyTable](https://book-my-table-dun.vercel.app)** | High-Concurrency Dining Reservations | MERN Stack, Server-Sent Events, Nodemailer, Cloudinary | Multi-zone dining inventory (VIP, Terrace, Rooftop), native SSE push updates without polling overhead, ₹150 deposit guarantee against no-shows. |
| **[Skillora](https://skillora-gamma.vercel.app)** | Freelancer OS & AI Marketplace | React, Gemini AI, Socket.IO, WebRTC, Express, MongoDB | Built-in Gemini AI project copilot, peer-to-peer WebRTC video collaboration, real-time Kanban boards, milestone escrow payouts. |
| **[PayVigil](https://pay-vigil.vercel.app)** | Autonomous AI Payment Recovery | FastAPI, Python, Supabase PostgreSQL, WebSockets, Razorpay | Engineered for Razorpay Buildathon 2026. Sub-200ms multi-agent diagnosis on failed webhooks, autonomous gateway auto-retry, 43/43 automated tests. |

---

## 🎓 Academic & Competitive Profile

- **Institution**: B.Tech in Computer Science & Engineering @ **Nirma University (ITNU)** (2023 – 2027) | **CGPA: 7.62 / 10.00**
- **Industry Experience**: Full Stack Web Developer Intern @ **Techmicra IT Solutions** (MERN stack, scalable REST APIs, MVC patterns)
- **Competitive Programming**:
  - **Pupil** on [Codeforces](https://codeforces.com/)
  - **3-Star** on [CodeChef](https://www.codechef.com/)
  - **500+ DSA Problems Solved** across Codeforces, CodeChef, and LeetCode
- **Hackathons & Competitions**:
  - **National Finalist** at Amalthea '25 (**IIT Gandhinagar** — Hackathon × Odoo)
  - Shortlisted for **Smart India Hackathon (SIH '25)**
  - Participant in EY Techathon 6.0 & Razorpay Buildathon 2026
- **Certifications**:
  - **AWS Academy Graduate — Cloud Foundations** ([Verify on Credly](https://www.credly.com/badges/30a8f910-3dee-4593-a6b8-5c2881001230/public_url))

---

## 🚢 Deployment Guide

### Frontend Deployment (Vercel / Netlify / Cloudflare Pages)

1. Build the production bundle:
   ```bash
   cd "Portfolio Frontend"
   npm run build
   ```
2. The output directory is `dist/`.
3. Set your production environment variable in your hosting dashboard:
   - `VITE_LANGGRAPH_URL`: `https://your-langgraph-api-domain.com`

### Backend Deployment (LangGraph Cloud / Docker)

1. **LangGraph Cloud**:
   - Push this repository to GitHub.
   - Connect the repo to [LangSmith / LangGraph Cloud](https://smith.langchain.com/).
   - Set the root directory to `Portfolio RAG` and configure the `GEMINI_API_KEY` secret.
2. **Self-Hosted Docker**:
   - Package `Portfolio RAG` with a Python 3.12 container.
   - Run `python rag_creation.py` during image build or initialization to generate `faiss_index/`.
   - Expose port `2024` and launch `langgraph dev` or production ASGI server.

---

## ❓ Troubleshooting & FAQs

<details>
<summary><strong>1. Chatbot displays "Server connection error" or fails to reply</strong></summary>

- Verify that your LangGraph server is running on `http://localhost:2024` via `langgraph dev`.
- Ensure your `.env` in `Portfolio RAG` has a valid `GEMINI_API_KEY`.
- If the browser blocks requests due to mixed content or CORS, verify that `VITE_LANGGRAPH_URL` matches the exact protocol and port of the running service.
</details>

<details>
<summary><strong>2. Warning: <code>./faiss_index</code> not found</strong></summary>

- Before starting the LangGraph server for the first time, you must build the index.
- Run `python rag_creation.py` inside the `Portfolio RAG` folder while your virtual environment is active.
</details>

<details>
<summary><strong>3. Missing Python dependencies during installation</strong></summary>

- Make sure you are using Python 3.10+ (Python 3.12 is recommended).
- Upgrade pip before installing: `python -m pip install --upgrade pip`.
- Ensure you have C++ build tools installed if `faiss-cpu` requires wheel building on Windows.
</details>

---

## 📬 Contact & Connect

- **Name**: Aryan Patel
- **Email**: [aaryanpatel9784@gmail.com](mailto:aaryanpatel9784@gmail.com)
- **Phone**: [+91 8238012515](tel:+918238012515)
- **Location**: Ahmedabad, Gujarat, India
- **LinkedIn**: [linkedin.com/in/aspatel9784](https://www.linkedin.com/in/aspatel9784/)
- **GitHub**: [github.com/Aaryan-9784](https://github.com/Aaryan-9784)
- **Resume**: [View on Google Drive](https://drive.google.com/file/d/1XZa7tROTEPQgrOQ0_DTkWM5QT5nUe0gX/view?usp=sharing)

---

## 📄 License

This repository is distributed under the **MIT License**. Feel free to use this codebase as reference for your own portfolio and RAG agent implementations.
