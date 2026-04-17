# ⚡ Signal Execution Engine — Polymarket Agent

A narrative-driven Web3 trading agent that converts real-world signals into structured trading decisions and simulates execution on Polymarket-style markets.

---

## 🚀 Overview

This project is built for a hackathon track:

> **Signal-to-Trade Agent on Polymarket**

The system:
- Takes multiple signals (news, X posts, narratives)
- Runs sentiment-based inference
- Maps signals to real Polymarket markets (via Gamma API)
- Generates trading decisions (YES / NO / SKIP)
- Assigns confidence score
- Simulates execution with transaction output
- Displays full pipeline in a Web3 dashboard

---

## 🧠 Core Idea

> Convert unstructured narratives → structured trading signals → executable decisions

---

## ⚙️ Tech Stack

| Layer        | Tech |
|-------------|------|
| Frontend    | HTML + Tailwind CSS |
| Backend     | Flask (Python) |
| AI Engine   | Rule-based inference |
| Market Data | Polymarket Gamma API |
| Live Prices | CoinGecko API |
| Web3        | Ethers.js + MetaMask |
| Config      | python-dotenv |

---

## 📁 Project Structure

project/
│
├── app.py
├── ai_engine.py
├── services.py
├── config.py
├── requirements.txt
├── .env.example
│
└── frontend/
├── index.html
└── script.js


---

## 🔧 Setup Instructions

### 1. Clone Repo

```bash
git clone <your-repo-url>
cd project