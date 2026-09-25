# Portfolio RAG — LangGraph AI Assistant (Powered by Google Gemini)

Conversational Retrieval-Augmented Generation (RAG) backend service for Aryan Patel's portfolio website.

## Architecture

- **Framework**: LangGraph + LangChain
- **LLM**: Google Gemini 1.5 Flash (`ChatGoogleGenerativeAI`)
- **Embeddings**: Google Generative AI Embeddings (`models/embedding-001`)
- **Vector Database**: FAISS (Facebook AI Similarity Search)
- **Knowledge Base**: `Data/Aryan Details.pdf` and `Data/Aryan Patel Resume.pdf`

## Quick Start Guide

### 1. Environment Setup
Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/) and create a `.env` file:
```env
GEMINI_API_KEY=AIzaSy...your-actual-api-key
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Generate the Vector Database
Build the FAISS index with Gemini embeddings from Aryan's PDFs:
```bash
python rag_creation.py
```

### 4. Run the LangGraph Development Server
```bash
langgraph dev
```
The server will start at `http://localhost:2024`.
