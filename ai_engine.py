import os

def analyze_news(news):

    text = " ".join(news).lower()

    bullish = ["bullish", "growth", "surge", "approval", "positive"]
    bearish = ["crash", "decline", "bearish", "fear", "drop"]

    score = 0

    for word in bullish:
        if word in text:
            score += 1

    for word in bearish:
        if word in text:
            score -= 1

    confidence = min(max((score + 2) / 4, 0), 1)

    if confidence > 0.65:
        decision = "YES"
    elif confidence < 0.35:
        decision = "NO"
    else:
        decision = "SKIP"

    return {
        "decision": decision,
        "confidence": round(confidence, 2),
        "reason": f"Score={score}, sentiment derived from keywords"
    }