# Aryan Patel — AI & Full-Stack Developer Portfolio

An interactive, modern portfolio website powered by a conversational **Retrieval-Augmented Generation (RAG)** AI assistant built using **LangGraph**, **LangChain**, and **Google Gemini**.

---

## 🌟 Overview

This monorepo contains both the frontend interface and the RAG intelligence backend:

- **[`Portfolio Frontend`](./Portfolio%20Frontend)**: A modern responsive web portfolio built with React 19, Vite, Tailwind CSS 4, and Framer Motion, featuring an interactive LangGraph AI chatbot widget.
- **[`Portfolio RAG`](./Portfolio%20RAG)**: A conversational AI backend service powered by LangGraph, FAISS vector search, and Google Gemini 1.5 Flash to answer recruiter and visitor questions based on Aryan's resume and documents.

---

## 🏗️ Architecture

```mermaid
graph TD
    User([Recruiter / Visitor]) <-->|Browses & Interacts| Frontend[Portfolio Frontend: React 19 + Vite + Tailwind CSS]
    Frontend <-->|Stream / SDK Queries| RAGServer[LangGraph Server : localhost:2024]
    
    subgraph Portfolio RAG Backend
        RAGServer --> Graph[LangGraph State Workflow]
        Graph --> Node1[Retrieve Node]
        Node1 --> FAISS[(FAISS Vector Store)]
        PDFs[Data/ Resume & Details] -.->|rag_creation.py| FAISS
        Node1 --> Node2[Generate Node]
        Node2 --> Gemini[Google Gemini 1.5 Flash]
    end
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **Python** (v3.10+ recommended)
- A **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

---

### 2. Setting Up the RAG Backend

Navigate to the `Portfolio RAG` folder:
```bash
cd "Portfolio RAG"
```

Create and activate a virtual environment (optional but recommended):
```bash
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Create a `.env` file from the example:
```bash
cp .env.example .env
```
Add your Gemini API key inside `.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key
```

Generate the FAISS vector database from the resume documents:
```bash
python rag_creation.py
```

Start the LangGraph development server:
```bash
langgraph dev
```
The RAG backend will be live at `http://localhost:2024`.

---

### 3. Setting Up the Frontend

In a new terminal window, navigate to the `Portfolio Frontend` folder:
```bash
cd "Portfolio Frontend"
```

Install dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛠️ Tech Stack

### Frontend
- **React 19**
- **Vite 7**
- **Tailwind CSS 4**
- **Framer Motion 12**
- **React Icons**
- **@langchain/langgraph-sdk**

### Backend & AI
- **LangGraph & LangChain**
- **Google Gemini 1.5 Flash** (`ChatGoogleGenerativeAI`)
- **Google Generative AI Embeddings**
- **FAISS** (Facebook AI Similarity Search)
- **PyPDF**

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
