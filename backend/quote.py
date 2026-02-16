def analyze_quote(data):
    text = data["text"]

    # simple logic
    market_rate = 2200000
    quoted = 2500000

    over = quoted - market_rate
    percent = round(over/market_rate*100,1)

    return {
        "market_rate": market_rate,
        "quoted_cost": quoted,
        "overpricing": over,
        "overpricing_percent": percent,
        "verdict": "Quote seems overpriced. Negotiate with contractor."
    }
