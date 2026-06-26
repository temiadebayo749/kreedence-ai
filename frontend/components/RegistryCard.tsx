import { Card } from "@/components/ui/card";

export default function RegistryCard({
  registry,
}: {
  registry: {
    score_commitment?: string;
    tier?: number;
    program_id?: string;
    publish_status?: string;
  };
}) {
  return (
    <Card className="panel">
      <h2 className="panel-title">On-Chain Credit Commitment</h2>
      <dl className="kv-list">
        <div>
          <dt>Tier</dt>
          <dd>{registry.tier ?? "—"}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{registry.publish_status ?? "pending"}</dd>
        </div>
        <div className="full">
          <dt>Score commitment (SHA-256)</dt>
          <dd className="mono break-all">{registry.score_commitment ?? "—"}</dd>
        </div>
        <div className="full">
          <dt>Program ID</dt>
          <dd className="mono break-all">{registry.program_id ?? "—"}</dd>
        </div>
      </dl>
      <p className="panel-note">
        Raw credit scores stay off-chain. Only a commitment hash and tier are
        published to Solana for privacy-preserving yield and lending gates.
      </p>
    </Card>
  );
}
