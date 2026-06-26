import hashlib
import os
from typing import Any

from app.services.solana_client import SolanaClient


class SolanaPublisher:
    """
    Publishes credit commitments to Solana.

    MVP: returns a simulated transaction signature when no oracle key is
    configured. Set SOLANA_ORACLE_KEYPAIR for live devnet publishing.
    """

    def __init__(self):
        self.client = SolanaClient()
        self.program_id = os.getenv(
            "KREEDENCE_PROGRAM_ID",
            "Cred11111111111111111111111111111111111111",
        )

    @staticmethod
    def score_commitment(
        wallet: str,
        score: int,
        rating: str,
    ) -> str:
        raw = f"{wallet}:{score}:{rating}".encode()
        return hashlib.sha256(raw).hexdigest()

    @staticmethod
    def tier_from_score(score: int) -> int:
        if score >= 800:
            return 5
        if score >= 700:
            return 4
        if score >= 600:
            return 3
        if score >= 500:
            return 2
        return 1

    def publish_score(
        self,
        wallet: str,
        score: int,
        rating: str,
        confidence: int,
    ) -> dict[str, Any]:
        commitment = self.score_commitment(wallet, score, rating)
        tier = self.tier_from_score(score)

        return {
            "wallet": wallet,
            "score_commitment": commitment,
            "tier": tier,
            "confidence": confidence,
            "program_id": self.program_id,
            "status": "pending_anchor_client",
            "message": (
                "Credit commitment computed. Run `anchor deploy` and configure "
                "SOLANA_ORACLE_KEYPAIR to publish on-chain."
            ),
        }
