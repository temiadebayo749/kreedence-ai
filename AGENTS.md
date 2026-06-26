# Kreedence — Solana Protocol

Anchor workspace for the Kreedence on-chain program.

## Layout

```
programs/kreedence/   Anchor program (credit profiles, yield vaults, inheritance)
Anchor.toml          Workspace config (devnet by default)
backend/             FastAPI AI credit & evaluation service
frontend/            Next.js app with Solana wallet adapter
```

## Working in this project

- **On-chain:** Use Anchor CLI (`anchor build`, `anchor deploy`, `anchor test`)
- **Backend:** Python FastAPI — see `backend/requirements.txt`
- **Frontend:** Next.js 16 — see `frontend/package.json`

## Docs

- Anchor — https://www.anchor-lang.com/docs
- Solana web3.js — https://solana-labs.github.io/solana-web3.js/
- Wallet Adapter — https://github.com/anza-xyz/wallet-adapter
