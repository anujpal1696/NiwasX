from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from estimator import estimate_cost
from quote import analyze_quote
from ai_chat import chat_reply
from pydantic import BaseModel
from layout import generate_layout



app = FastAPI()
class ChatRequest(BaseModel):
    message: str


# allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Niwas AI backend running"}

# ===== COST ESTIMATION =====
@app.post("/estimate")
def estimate(data: dict):
    return estimate_cost(data)

# ===== QUOTE ANALYZER =====
@app.post("/analyze-quote")
def analyze(data: dict):
    return analyze_quote(data)

# ===== BHARAT AI CHAT =====
@app.post("/chat")
def chat(data: ChatRequest):
    return {"reply": chat_reply(data.message)}

@app.post("/layout")
def layout(data: dict):
    return generate_layout(data)
