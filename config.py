import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    FLASK_PORT = int(os.getenv("FLASK_PORT", 5000))
    DEBUG = os.getenv("DEBUG", "True") == "True"

    RPC_URL = os.getenv("RPC_URL")
    CHAIN_ID = int(os.getenv("CHAIN_ID", 84532))
    WALLET_ADDRESS = os.getenv("WALLET_ADDRESS")

    PRIVATE_KEY = os.getenv("PRIVATE_KEY")

    POLYMARKET_API_KEY = os.getenv("POLYMARKET_API_KEY")
    TWITTER_API_KEY = os.getenv("TWITTER_API_KEY")
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")
    ELSA_API_KEY = os.getenv("ELSA_API_KEY")

    MAX_BET = float(os.getenv("MAX_BET", 100))
    WALLET_BALANCE = float(os.getenv("WALLET_BALANCE", 1000))