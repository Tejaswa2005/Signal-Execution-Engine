from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

from ai_engine import analyze_news
from services import PolymarketService, WalletService

app = Flask(__name__)
CORS(app)

@app.route("/")
def serve_frontend():
    return send_from_directory("frontend", "index.html")

@app.route("/script.js")
def serve_js():
    return send_from_directory("frontend", "script.js")

@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.json
    news = data.get("news", [])

    ai = analyze_news(news)

    market = PolymarketService.pick_market(news)

    trade = WalletService.simulate_trade(ai["confidence"])

    return jsonify({
        "ai": ai,
        "market": market,
        "trade": trade
    })

if __name__ == "__main__":
    app.run(debug=True)