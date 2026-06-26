from app.services.wallet_analyzer import WalletAnalyzer
from app.services.credit_engine import CreditEngine
from app.services.solana_publisher import SolanaPublisher


class OracleEngine:

    def refresh_wallet(self, wallet: str):
        analyzer = WalletAnalyzer()
        credit_engine = CreditEngine()
        publisher = SolanaPublisher()

        features = analyzer.analyze(wallet)
        profile = credit_engine.calculate(features)

        publish_result = publisher.publish_score(
            wallet,
            profile.credit_score,
            profile.rating,
            profile.confidence,
        )

        return {
            "wallet": wallet,
            "credit_score": profile.credit_score,
            "rating": profile.rating,
            "confidence": profile.confidence,
            "tier": publish_result["tier"],
            "score_commitment": publish_result["score_commitment"],
            "program_id": publish_result["program_id"],
            "publish_status": publish_result["status"],
        }
