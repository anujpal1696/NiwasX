def chat_reply(msg:str):
    m = msg.lower()

    if "cost" in m:
        return "Average construction cost in India is ₹2200–2600 per sqft."

    if "reduce" in m:
        return "To reduce cost: compare contractors, buy materials yourself, avoid overdesign."

    if "contractor" in m:
        return "Warning: Many contractors inflate steel and labour costs. Always compare quotes."

    return "I am BharatAI. Ask about construction cost, planning, or contractors."
