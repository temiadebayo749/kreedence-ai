"use client";

import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface WalletFormProps {
  onAnalyze: (wallet: string) => void;
  loading?: boolean;
}

export default function WalletForm({ onAnalyze, loading }: WalletFormProps) {
  const { publicKey } = useWallet();
  const [wallet, setWallet] = useState(publicKey?.toBase58() ?? "");

  useEffect(() => {
    if (publicKey) setWallet(publicKey.toBase58());
  }, [publicKey]);

  return (
    <div className="wallet-form">
      <Input
        placeholder="Solana wallet address"
        value={wallet}
        onChange={(e) => setWallet(e.target.value)}
      />
      <Button disabled={loading || !wallet} onClick={() => onAnalyze(wallet)}>
        {loading ? "Analyzing…" : "Analyze"}
      </Button>
    </div>
  );
}
