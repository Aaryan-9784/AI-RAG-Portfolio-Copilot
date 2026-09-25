import os
import json
import asyncio
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import the compiled LangGraph application
from graph import app as rag_graph

app = FastAPI(
    title="Aryan Patel Portfolio RAG API",
    description="Conversational AI Assistant powered by LangGraph & Google Gemini",
    version="1.0.0",
)

# Enable CORS for all frontend origins (Vercel, localhost, etc.)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    type: str  # "human" or "ai" or "user"
    content: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []

@app.get("/")
def health_check():
    return {
        "status": "healthy",
        "service": "Aryan Patel Portfolio RAG API",
        "model": "gemini-2.5-flash",
    }

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    """Non-streaming chat endpoint that returns full response."""
    try:
        # Build human and AI message lists from history
        human_msgs = []
        ai_msgs = []
        for msg in request.history or []:
            if msg.type in ("human", "user"):
                human_msgs.append({"type": "human", "content": msg.content})
            elif msg.type == "ai":
                ai_msgs.append({"type": "ai", "content": msg.content})

        human_msgs.append({"type": "human", "content": request.message})

        input_state = {
            "human_message": human_msgs,
            "ai_messages": ai_msgs,
            "context": "",
        }

        result = await asyncio.to_thread(rag_graph.invoke, input_state)
        ai_messages = result.get("ai_messages", [])
        if not ai_messages:
            return {"content": "I apologize, but I could not generate a response."}

        last_ai = ai_messages[-1]
        content = last_ai.content if hasattr(last_ai, "content") else str(last_ai)
        return {"content": content}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat/stream")
async def chat_stream_endpoint(request: ChatRequest):
    """Streaming chat endpoint using Server-Sent Events (SSE)."""
    # Build human and AI message lists from history
    human_msgs = []
    ai_msgs = []
    for msg in request.history or []:
        if msg.type in ("human", "user"):
            human_msgs.append({"type": "human", "content": msg.content})
        elif msg.type == "ai":
            ai_msgs.append({"type": "ai", "content": msg.content})

    human_msgs.append({"type": "human", "content": request.message})

    input_state = {
        "human_message": human_msgs,
        "ai_messages": ai_msgs,
        "context": "",
    }

    async def sse_generator():
        try:
            async for event in rag_graph.astream_events(input_state, version="v2"):
                if event.get("event") == "on_chat_model_stream":
                    chunk = event.get("data", {}).get("chunk")
                    if chunk and hasattr(chunk, "content") and chunk.content:
                        payload = json.dumps({"content": chunk.content})
                        yield f"data: {payload}\n\n"

            # Signal completion
            yield "data: [DONE]\n\n"

        except Exception as err:
            err_payload = json.dumps({"error": str(err)})
            yield f"data: {err_payload}\n\n"

    return StreamingResponse(
        sse_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("server:app", host="0.0.0.0", port=port, reload=True)
