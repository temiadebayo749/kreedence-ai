# Kreedence: Project Value Proposition

**A ReFi Degen protocol that uses AI and Confidential Computing to transform unstructured informal cash flows and work experience into a privacy-preserving, verified on-chain identity, unlocking reputation-based score and high-yield DeFi liquidity for the unbanked.**

## Problem Statement
Unbanked informal workers (e.g., mechanics, market traders, domestic workers) possess real-world skills and reliable cash flows, but lack verifiable credit histories or professional identities. This locks them out of DeFi liquidity and prevents them from accessing crucial opportunities. Furthermore, publishing their financial footprint on a public ledger creates massive privacy risks.

## Project Details
Kreedence bridges the informal economy with on-chain liquidity through a specialized ReFi Degen protocol. Instead of relying solely on self-reported stories, we ingest verifiable off-chain data—such as Open Banking APIs (e.g., Plaid, Mono, Okra for emerging markets) and Mobile Money statements (e.g., M-Pesa)—to analyze true cash flow and transaction history.

To ensure user privacy, Kreedence integrates **Archium** (Confidential Computing on Solana) or similar Zero-Knowledge (ZK) infrastructure. The raw PII (Personally Identifiable Information), banking data, and unstructured voice notes are processed in a trusted execution environment. The AI Evaluation Bureau securely parses this data to extract key metrics (cash flow velocity, bill payment consistency, work tenure) without ever exposing the raw inputs on-chain. 

### The Power of the Professional Score
The output of this confidential computation is a privacy-preserving **Professional Score**, which offers transformative, compounding benefits to the user:

1. **Customer Trust & Verification (The On-Chain CV):** Informal workers can use this verifiable score to build trust with their own customers. It acts as an online, privacy-preserving "CV" that validates their work experience and reliability to the local community without exposing their underlying financial data.
2. **DeFi Credit Integration:** The generated credit score—combined with their growing on-chain transaction history and assets—can be plugged directly into existing decentralized lending protocols to secure immediate liquidity.
3. **Long-Term Portfolio Growth:** As users leverage their score to access loans and build a robust repayment history, their profile matures. This ongoing portfolio growth seamlessly unlocks access to higher-tier ReFi products, such as automated yield farming and structured inheritance plans, driving long-term wealth generation.

## Milestones to a Functional MVP
1. **(Multi-Source Intake Pipeline):** Build the FastAPI endpoints to ingest both unstructured text (stories) and structured financial data (Mobile Money APIs, Open Banking connections).
2. **(Confidential AI Evaluation):** Implement the LLM prompt chain to run within a simulated privacy-preserving environment (preparing for Archium integration) to parse cash flows, extract metrics, and generate a secure baseline Professional Score.
3. **(Privacy-Preserving Loan Logic):** Map the Professional Score into a Credit Infrastructure Score that outputs a maximum micro-loan limit, publishing only the verified proof/score on Solana.
4. **(MVP Dashboard):** Develop a Next.js single-page interface where a user can securely connect their off-chain data sources (Bank/Mobile Money), submit their context, and instantly see their private portfolio.

## Project KPIs (Key Performance Indicators)
- **User Acquisition & Identity Generation:** Onboard 10,000 verified informal worker profiles within the first 6 months of MVP launch.
- **Loan Origination Volume & Risk:** Disburse $100,000+ in initial micro-loans, maintaining a default rate strictly below 5% via AI-driven cash-flow risk profiling.
- **Liquidity & TVL:** Attract $500,000 in Total Value Locked (TVL) from ReFi investors and Degen liquidity providers seeking sustainable, real-world impact yield.
- **Data Privacy & Compliance:** Achieve 100% zero-knowledge data ingestion where 0 raw data points of PII or cash flows are exposed on the public Solana ledger.
