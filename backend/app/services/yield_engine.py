"""Yield tier calculations based on credit profile."""

YIELD_TIERS = {
    1: {"label": "Restricted", "base_apy": 2.0, "max_deposit_multiplier": 0.25},
    2: {"label": "Standard", "base_apy": 4.0, "max_deposit_multiplier": 0.50},
    3: {"label": "Preferred", "base_apy": 6.5, "max_deposit_multiplier": 0.75},
    4: {"label": "Prime", "base_apy": 9.0, "max_deposit_multiplier": 1.00},
    5: {"label": "Institutional", "base_apy": 12.0, "max_deposit_multiplier": 1.50},
}


class YieldEngine:

    def tier_from_score(self, score: int) -> int:
        if score >= 800:
            return 5
        if score >= 700:
            return 4
        if score >= 600:
            return 3
        if score >= 500:
            return 2
        return 1

    def quote(self, score: int, balance_sol: float) -> dict:
        tier = self.tier_from_score(score)
        config = YIELD_TIERS[tier]
        max_deposit = balance_sol * config["max_deposit_multiplier"]

        return {
            "tier": tier,
            "tier_label": config["label"],
            "base_apy_percent": config["base_apy"],
            "max_deposit_sol": round(max_deposit, 4),
            "max_deposit_multiplier": config["max_deposit_multiplier"],
            "note": (
                "APY is tier-gated by private credit score. Deposits are held "
                "in a program-derived yield vault on Solana."
            ),
        }
