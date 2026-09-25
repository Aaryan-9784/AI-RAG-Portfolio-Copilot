# Portfolio RAG — LangGraph AI Assistant

Conversational Retrieval-Augmented Generation (RAG) service engineered with **LangGraph**, **LangChain**, and **Google Gemini** for Aryan Patel's developer portfolio.

---

## 🏗️ Architecture & State Pipeline

The assistant is orchestrated as a stateful graph compiled with LangGraph (`ProtfolioAgent` in `langgraph.json`):

```mermaid
graph LR
    User[Client / Chatbot] -->|Stream Query| RetrieveNode["Node: retrieve\n(FAISS k=7)"]
    RetrieveNode -->|State: context| GenerateNode["Node: generate\n(Gemini 2.5 Flash)"]
    GenerateNode -->|State: ai_messages| User
```

- **Framework**: [LangGraph](https://langchain-ai.github.io/langgraph/) + [LangChain](https://www.langchain.com/)
- **LLM**: `ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0.7)`
- **Embeddings**: `GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")`
- **Vector Store**: FAISS (In-memory index serialized to `faiss_index/`)
- **Knowledge Corpus**: `Data/Aryan Details.pdf` and `Data/Aryan Patel Resume.pdf`
- **State Schema** (`schemas/rag_state.py`):
  - `ai_messages`: Reducer-accumulated list of AI responses
  - `human_message`: Reducer-accumulated list of human inputs
  - `context`: Retrieved text chunks from the vector database

---

## 📁 Directory Structure

```text
Portfolio RAG/
├── langgraph.json       # Assistant entry points and graph mapping (ProtfolioAgent -> graph:app)
├── requirements.txt     # Python runtime dependencies
├── .env.example         # Environment template
├── .env                 # API keys (GEMINI_API_KEY)
├── rag_creation.py      # PDF parsing, chunking (500/100), and FAISS indexing
├── graph.py             # StateGraph definition and workflow compilation
├── Data/                # Grounding knowledge source documents
│   ├── Aryan Details.pdf
│   └── Aryan Patel Resume.pdf
├── faiss_index/         # Generated FAISS vector index files
├── llms/
│   └── model.py         # Gemini 2.5 Flash and Gemini embeddings initialization
├── nodes/
│   ├── retrieve.py      # k=7 FAISS vector store retriever
│   └── generate.py      # History builder, prompt pipe, and LLM invocation
├── prompts/
│   └── rag_prompt.py    # Recruiter-focused persona and anti-hallucination prompt
└── schemas/
    └── rag_state.py     # State TypedDict with operator.add reducers
```

---

## 🚀 Setup & Execution

### 1. Environment Setup
Create a virtual environment and activate it:
```bash
python -m venv venv

# Windows (PowerShell)
.\venv\Scripts\Activate.ps1

# Linux / macOS
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

### 2. Configure Credentials
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Add your Gemini API key from [Google AI Studio](https://aistudio.google.com/):
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Build Vector Index
Process PDFs in `Data/` and create the FAISS index:
```bash
python rag_creation.py
```

### 4. Run LangGraph Dev Server
Start the development server with hot-reload and studio support:
```bash
langgraph dev
```
- **API URL**: `http://127.0.0.1:2024`
- **LangGraph Studio**: `http://127.0.0.1:2024/studio`
