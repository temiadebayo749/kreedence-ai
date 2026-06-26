# Kreedence Protocol

Welcome to the Kreedence Protocol monorepo. Kreedence is a Solana-based ReFi Degen protocol utilizing Confidential Computing (Archium) and AI to generate verifiable on-chain identities for unbanked informal workers.

> 📖 **Want to understand the vision, problem statement, and project milestones?**  
> Read the full [Project Value Proposition (PROJECT_VALUE.md)](./PROJECT_VALUE.md).

---

## 🏗 Repository Architecture

This repository is structured as a monorepo containing the following core components:

- **`programs/`**: Solana Anchor smart contracts for on-chain identity, credit scoring, and yield vaults.
- **`backend/`**: Python FastAPI service running the AI Evaluation Bureau. Handles secure intake of Mobile Money/Open Banking data and LLM-based credit analysis.
- **`frontend/`**: Next.js 16 Web3 dashboard for users to connect data sources and view their Professional Score securely.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Python 3.10+
- Rust & Solana CLI (for Anchor development)
- Anchor CLI

### 1. Backend (FastAPI AI Evaluation)
Navigate to the `backend/` directory and start the FastAPI server:

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
*The API will be available at `http://localhost:8000`*

### 2. Frontend (Next.js Dashboard)
Navigate to the `frontend/` directory, install dependencies, and start the development server:

```bash
cd frontend
npm install
npm run dev
```
*The web app will be available at `http://localhost:3000`*

### 3. Smart Contracts (Solana Anchor)
To build and test the Solana programs:

```bash
anchor build
anchor test
```

## 🔒 Confidential Computing Note
In production, the backend AI evaluation will be deployed within a Trusted Execution Environment (TEE) via **Archium** (or similar Solana ZK infrastructure) to ensure zero-knowledge data ingestion. Raw PII (Mobile Money logs, Banking data, unstructured voice notes) is **never** written to the public ledger. Only the verified Professional Score and encrypted credentials are submitted on-chain.
