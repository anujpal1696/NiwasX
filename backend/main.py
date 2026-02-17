from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from estimator import estimate_cost
from ai_chat import chat_reply
from pydantic import BaseModel
from layout import generate_layout
from typing import Optional, Dict
from quote import analyze_quote_logic
import pdfplumber
import docx

app = FastAPI()

# ===== CORS =====
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===== HOME =====
@app.get("/")
def home():
    return {"message": "Niwas AI backend running"}

# ===== COST =====
@app.post("/estimate")
def estimate(data: dict):
    return estimate_cost(data)

# ===== QUOTE ANALYZER =====
@app.post("/analyze-quote")
async def analyze_quote(
    file: Optional[UploadFile] = File(None),
    text: Optional[str] = Form(None)
):
    extracted_text = ""

    if file:
        if file.filename.endswith(".pdf"):
            with pdfplumber.open(file.file) as pdf:
                for page in pdf.pages:
                    extracted_text += page.extract_text() or ""

        elif file.filename.endswith(".docx"):
            doc = docx.Document(file.file)
            for para in doc.paragraphs:
                extracted_text += para.text + "\n"

        elif file.filename.endswith(".txt"):
            extracted_text = (await file.read()).decode("utf-8")

        else:
            return {"error": "Unsupported file"}

    elif text:
        extracted_text = text

    else:
        return {"error": "No file or text provided"}

    # 🔥 send to AI logic
    return analyze_quote_logic({"text": extracted_text})

# ===== LAYOUT =====
@app.post("/layout")
def layout(data: dict):
    return generate_layout(data)

# ===== CHAT =====
class ChatRequest(BaseModel):
    message: str
    context: Optional[Dict] = None

@app.post("/chat")
def chat(data: ChatRequest):
    reply = chat_reply(data.message, data.context)
    return {"reply": reply}
