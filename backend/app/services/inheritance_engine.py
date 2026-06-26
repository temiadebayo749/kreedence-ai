"""Inheritance plan helpers — on-chain execution via Anchor program."""


class InheritanceEngine:

    def validate_plan(
        self,
        beneficiaries: list[str],
        shares_bps: list[int],
        unlock_days: int,
    ) -> dict:
        if len(beneficiaries) > 4:
            raise ValueError("Maximum 4 beneficiaries")

        if len(beneficiaries) != len(shares_bps):
            raise ValueError("Beneficiaries and shares must match")

        total = sum(shares_bps)
        if total != 10_000:
            raise ValueError("Shares must sum to 10000 basis points (100%)")

        unlock_seconds = unlock_days * 86_400

        return {
            "beneficiaries": beneficiaries,
            "shares_bps": shares_bps,
            "unlock_days": unlock_days,
            "unlock_seconds": unlock_seconds,
            "status": "ready_for_on_chain",
            "message": (
                "Plan validated. Sign create_inheritance_plan on Solana to "
                "register beneficiaries and time-lock."
            ),
        }

    def preview_distribution(
        self,
        vault_balance_sol: float,
        shares_bps: list[int],
    ) -> list[dict]:
        return [
            {
                "share_bps": share,
                "share_percent": share / 100,
                "amount_sol": round(vault_balance_sol * share / 10_000, 6),
            }
            for share in shares_bps
            if share > 0
        ]
