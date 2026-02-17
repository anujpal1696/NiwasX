import google.generativeai as genai
import json
from pydantic import BaseModel
from typing import List

# 🔑 your real key
genai.configure(api_key="AIzaSyD3TQpRgbARagdEPknVAWQ9qI_XY6oVs1o")

model = genai.GenerativeModel("gemini-3-flash-preview")
 

# ===== STRUCTURE MODELS =====
class Alert(BaseModel):
    title: str
    description: str
    severity: str


class Suggestion(BaseModel):
    category: str
    items: List[str]


class QuoteAnalysis(BaseModel):
    marketRate: float
    estimatedCost: float
    overpricing: float
    overpricingPercentage: float
    overallScore: float
    riskLevel: str
    missingItems: List[str]
    negotiationTips: List[str]
    alerts: List[Alert]
    suggestions: List[Suggestion]


# ===== SAFE EMPTY RESPONSE (never break frontend)
def empty_response():
    return {
        "marketRate": 0,
        "estimatedCost": 0,
        "overpricing": 0,
        "overpricingPercentage": 0,
        "overallScore": 0,
        "riskLevel": "Low",
        "missingItems": [],
        "negotiationTips": [],
        "alerts": [],
        "suggestions": [],
    }


# ===== MAIN =====
def analyze_quote_logic(data: dict):
    text = data.get("text", "")

    if not text.strip():
        return empty_response()

    prompt = f"""
You are India's top civil engineering cost auditor (2026).

Analyze contractor quotation and return ONLY JSON.

Format:
{{
 "marketRate": number,
 "estimatedCost": number,
 "overpricing": number,
 "overpricingPercentage": number,
 "overallScore": number,
 "riskLevel": "Low|Medium|High",
 "missingItems": [string],
 "negotiationTips": [string],
 "alerts": [
   {{
     "title": string,
     "description": string,
     "severity": "low|medium|high"
   }}
 ],
 "suggestions": [
   {{
     "category": string,
     "items": [string]
   }}
 ]
}}

Quote:
{text}
"""

    try:
        response = model.generate_content(prompt)
        raw = response.text.strip()
        raw = raw.replace("```json", "").replace("```", "").strip()

        parsed = json.loads(raw)

        validated = QuoteAnalysis(**parsed)
        return validated.dict()

    except Exception as e:
        print("GEMINI ERROR:", e)

        # ⚠️ NEVER break frontend
        return empty_response()
