# Portfolio RAG — Conversational AI Backend

Production RAG service powered by **FastAPI**, **LangGraph**, and **Google Gemini 2.5 Flash**.

- **Live Service**: [https://aryan-patel-portfolio.onrender.com](https://aryan-patel-portfolio.onrender.com)
- **Interactive Swagger Docs**: [https://aryan-patel-portfolio.onrender.com/docs](https://aryan-patel-portfolio.onrender.com/docs)

---

## Architecture & State Pipeline

- **LLM**: `ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0.7)`
- **Embeddings**: `GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")`
- **Vector Store**: FAISS ($k=7$)
- **API Server**: FastAPI with Server-Sent Events (SSE) streaming at `/api/chat/stream`
- **Knowledge Base**: `Data/Aryan Details.pdf` and `Data/Aryan Patel Resume.pdf`

---

## Local Run

```bash
pip install -r requirements.txt
python rag_creation.py   # Generate vector store (if not built)
python server.py         # Start FastAPI server on port 8000
```
