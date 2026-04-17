import requests
import random
from config import Config

class PolymarketService:

    @staticmethod
    def get_live_markets():
        try:
            url = f"{Config.POLYMARKET_API}/markets"
            res = requests.get(url, timeout=5)
            data = res.json()

            markets = []
            for m in data[:10]:
                markets.append({
                    "name": m.get("question"),
                    "yes_price": m.get("outcomes", [])[0].get("price") if m.get("outcomes") else None
                })

            return markets

        except Exception:
            return [{
                "name": "Fallback Market: ETH > BTC?",
                "yes_price": 0.52
            }]

    @staticmethod
    def pick_market(news):
        markets = PolymarketService.get_live_markets()
        text = " ".join(news).lower()

        for m in markets:
            if "eth" in text and "eth" in m["name"].lower():
                return m
            if "btc" in text and "bitcoin" in m["name"].lower():
                return m

        return random.choice(markets)


class WalletService:

    @staticmethod
    def simulate_trade(confidence):
        amount = round(confidence * Config.MAX_BET, 2)
        tx_hash = "0x" + ''.join(random.choices("abcdef0123456789", k=64))

        return {
            "amount": amount,
            "tx_hash": tx_hash,
            "network": "Base Sepolia"
        }