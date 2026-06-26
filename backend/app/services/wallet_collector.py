from app.models.raw_wallet import RawWallet
from app.services.solana_client import SolanaClient


class WalletCollector:

    def __init__(self):
        self.client = SolanaClient()

    def collect(self, wallet: str) -> RawWallet:
        lamports = self.client.get_balance_lamports(wallet)
        balance = lamports / 1_000_000_000

        signatures = self.client.get_signatures_for_address(wallet)
        tx_count = len(signatures)

        first_timestamp = None
        if signatures:
            oldest = signatures[-1]
            block_time = oldest.get("blockTime")
            if block_time is not None:
                first_timestamp = block_time

        return RawWallet(
            wallet=wallet,
            balance=balance,
            tx_count=tx_count,
            first_tx_timestamp=first_timestamp,
        )
