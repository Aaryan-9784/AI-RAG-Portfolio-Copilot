# 🧠 Portfolio RAG — Conversational AI Backend

<div align="center">

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Google Gemini](https://img.shields.io/badge/Model-Gemini_2.5_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![LangGraph](https://img.shields.io/badge/Orchestration-LangGraph-FF6F00?style=for-the-badge&logo=langchain&logoColor=white)](https://www.langchain.com/langgraph)
[![FAISS](https://img.shields.io/badge/Vector_DB-FAISS_CPU-0055FF?style=for-the-badge&logo=meta&logoColor=white)](https://github.com/facebookresearch/faiss)
[![Python 3.12](https://img.shields.io/badge/Python-3.12+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)

<br/>

**Live API Service**: [https://aryan-patel-portfolio.onrender.com](https://aryan-patel-portfolio.onrender.com)  
**Interactive Swagger Docs**: [https://aryan-patel-portfolio.onrender.com/docs](https://aryan-patel-portfolio.onrender.com/docs)

</div>

---

## 📖 Overview

The **Portfolio RAG Service** is an enterprise-grade conversational AI backend designed to provide recruiters and visitors with accurate, contextual, and hallucination-free answers about Aryan Patel's background, projects, skillsets, and achievements.

It is implemented as a stateful graph workflow with **LangGraph**, utilizing **Google Gemini 2.5 Flash** for generation and **FAISS** for similarity search over chunked PDF dossiers.

---

## ⚡ Architecture & State Machine

```mermaid
flowchart LR
    Start([Input State]) --> RetrieveNode["1. retrieve\n(FAISS Search k=7)"]
    RetrieveNode --> GenerateNode["2. generate\n(Prompt Synthesis & Gemini 2.5 Flash)"]
    GenerateNode --> Finish([Streamed Tokens / Response])
```

### 1. State Schema (`schemas/rag_state.py`)
```python
class State(TypedDict):
    human_message: List[Dict[str, str]]
    ai_messages: List[Dict[str, str]]
    context: str
```

### 2. Node Breakdown
- **`retrieve` Node (`nodes/retrieve.py`)**:
  Extracts the user's latest question, performs similarity search over the FAISS vector index (`k=7`), and concatenates document chunks into the `context` field.
- **`generate` Node (`nodes/generate.py`)**:
  Builds a sliding conversation history window from previous turns, formats the recruiter-oriented system prompt, and calls Google Gemini 2.5 Flash.

---

## 📂 Directory Structure

```text
Portfolio RAG/
├── Data/                 # Ground truth PDF documents
│   ├── Aryan Details.pdf # Comprehensive technical and personal project details
│   └── Aryan Patel Resume.pdf
├── faiss_index/          # Pre-built FAISS vector store
│   ├── index.faiss       # Serialized FAISS index
│   └── index.pkl         # Serialized chunk metadata
├── llms/
│   └── model.py          # ChatGoogleGenerativeAI & GoogleGenerativeAIEmbeddings setup
├── nodes/
│   ├── retrieve.py       # FAISS vector similarity retriever node
│   └── generate.py       # History builder & Gemini prompt invocation node
├── prompts/
│   └── rag_prompt.py     # System persona, tone guidelines, and trap-question guardrails
├── schemas/
│   └── rag_state.py      # TypedDict state definition for LangGraph
├── graph.py              # StateGraph assembly & compilation
├── rag_creation.py       # Offline PDF ingestion, chunking, and FAISS indexing script
├── server.py             # FastAPI server with CORS, health check, and SSE streaming
├── requirements.txt      # Python dependencies
└── .env.example          # Sample environment variables file
```

---

## 💻 Local Setup & Execution

### 1. Virtual Environment Setup
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Environment Configuration
Create a `.env` file in `Portfolio RAG/`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=8000
```

### 3. Rebuilding the Vector Index (Optional)
If you update or add any PDF documents in `Data/`:
```bash
python rag_creation.py
```

### 4. Starting the Server
```bash
python server.py
```
Or with Uvicorn directly:
```bash
uvicorn server:app --host 0.0.0.0 --port 8000 --reload
```

---

## 📡 API Endpoints

### `GET /`
Health check endpoint returning system status and current LLM model.

### `POST /api/chat/stream`
Streaming chat endpoint returning tokens via Server-Sent Events (`text/event-stream`).

**Request Payload:**
```json
{
  "message": "Tell me about Aryan's role in PayVigil.",
  "history": []
}
```

### `POST /api/chat`
Standard synchronous endpoint returning the entire response in a single JSON payload.

### `GET /docs`
Interactive Swagger UI for experimenting with endpoints and payload structures.

