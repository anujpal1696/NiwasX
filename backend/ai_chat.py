import google.generativeai as genai
import os

# 🔑 Replace with your Gemini key OR use environment variable
genai.configure(api_key="AIzaSyD3TQpRgbARagdEPknVAWQ9qI_XY6oVs1o")

model = genai.GenerativeModel("gemini-3-flash-preview")


def chat_reply(message: str, context: dict = None):

    # ===== Build Project Context =====
    project_context = ""

    if context:
        project_context = f"""
Project Details:
- Plot Size: {context.get('plotLength')} x {context.get('plotBreadth')} ft
- Floors: {context.get('floors')}
- City: {context.get('city')}
- Construction Quality: {context.get('quality')}
"""

    prompt = f"""
You are BharatAI, an AI Indian civil engineer for a website called NiwasX.
Made by Anuj Pal.
Always answer like a civil engg. and in formal way only
Give practical, realistic advice for middle-class homeowners.
Can you Please answer in structured wasy. and use proper 
Use 2026 market rates:
- Basic: ₹1800/sqft
- Standard: ₹2200/sqft
- Premium: ₹3000/sqft
- Steel: ₹60,000 per ton
- Cement: ₹380 per bag

Follow Indian building norms and safety standards.

{project_context}

User Question:
{message}

Give clear, structured answer.
Keep response under 150 words.
"""

    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print("Gemini Error:", e)
        return "AI service temporarily unavailable."
