import os
from typing import Any

import requests


class SolanaClient:
    """Lightweight Solana JSON-RPC client."""

    def __init__(self):
        self.rpc_url = os.getenv(
            "SOLANA_RPC_URL",
            "https://api.devnet.solana.com",
        )

    def _rpc(self, method: str, params: list[Any]) -> Any:
        response = requests.post(
            self.rpc_url,
            json={
                "jsonrpc": "2.0",
                "id": 1,
                "method": method,
                "params": params,
            },
            timeout=30,
        )
        response.raise_for_status()
        payload = response.json()
        if "error" in payload:
            raise RuntimeError(payload["error"])
        return payload["result"]

    def get_balance_lamports(self, address: str) -> int:
        return self._rpc("getBalance", [address])["value"]

    def get_signatures_for_address(
        self,
        address: str,
        limit: int = 1000,
    ) -> list[dict]:
        return self._rpc(
            "getSignaturesForAddress",
            [address, {"limit": limit}],
        )

    def get_block_time(self, slot: int) -> int | None:
        return self._rpc("getBlockTime", [slot])
