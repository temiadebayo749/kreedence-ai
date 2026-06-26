import os
import uuid
from dataclasses import dataclass, field

from groq import Groq
from dotenv import load_dotenv

load_dotenv()

PROTOCOLS = {
    "credential": {
        "label": "Credential Verification",
        "verdicts": [
            "Strong Authenticity",
            "Likely Authentic",
            "Authenticity Contested",
            "Likely Fabricated",
        ],
    },
    "competency": {
        "label": "Competency Validation",
        "verdicts": [
            "Strong Competency",
            "Basic Competency",
            "Insufficient Evidence",
            "AI Dependence Suspected",
        ],
    },
    "ai_dependence": {
        "label": "AI Dependence Detection",
        "verdicts": [
            "Strong Independence",
            "AI-Assisted but Understood",
            "AI Overreliance Detected",
        ],
    },
    "portfolio": {
        "label": "Portfolio Authenticity",
        "verdicts": [
            "Strong Portfolio",
            "Depth Insufficient",
            "Originality Questioned",
        ],
    },
}


@dataclass
class EvaluationResult:
    id: str
    protocol: str
    submitter: str
    verdict: str
    score: int
    majority_position: str
    minority_position: str
    findings: list[str] = field(default_factory=list)
    recommendation: str = ""
    dimensions: dict[str, int] = field(default_factory=dict)


_CASE_FILES: dict[str, EvaluationResult] = {}


class EvaluationBureau:
    """Multi-module AI evaluation with explicit majority/minority positions."""

    def __init__(self):
        api_key = os.getenv("GROQ_API_KEY")
        self.client = Groq(api_key=api_key) if api_key else None

    def _build_prompt(
        self,
        protocol: str,
        primary_input: str,
        domain_or_type: str,
        secondary_input: str,
    ) -> str:
        meta = PROTOCOLS[protocol]
        return f"""
You are an independent evaluation panel for the Kreedence bureau on Solana.

Protocol: {meta["label"]}
Possible verdicts: {", ".join(meta["verdicts"])}

Subject material:
---
{primary_input[:8000]}
---

Domain or credential type: {domain_or_type or "unspecified"}
Additional context: {secondary_input or "none"}

Respond in JSON with these exact keys:
- verdict (one of the possible verdicts)
- score (0-100 integer)
- majority_position (2-3 sentences)
- minority_position (2-3 sentences describing where evaluators might disagree)
- findings (array of 3-5 short strings)
- recommendation (1-2 sentences)
- dimensions (object with 3-4 dimension names as keys and 0-100 scores as values)
"""

    def evaluate(
        self,
        submitter: str,
        protocol: str,
        primary_input: str,
        domain_or_type: str = "",
        secondary_input: str = "",
    ) -> EvaluationResult:
        if protocol not in PROTOCOLS:
            raise ValueError(f"Unknown protocol: {protocol}")

        result_id = f"kreedence_{uuid.uuid4().hex[:12]}"

        if not self.client:
            result = EvaluationResult(
                id=result_id,
                protocol=protocol,
                submitter=submitter,
                verdict="Insufficient Evidence",
                score=0,
                majority_position=(
                    "GROQ_API_KEY not configured. Set it in backend/.env to "
                    "enable live AI evaluation."
                ),
                minority_position="N/A — evaluation skipped.",
                findings=["Configure GROQ_API_KEY for live evaluation."],
                recommendation="Add GROQ_API_KEY and resubmit.",
                dimensions={"readiness": 0},
            )
            _CASE_FILES[result_id] = result
            return result

        prompt = self._build_prompt(
            protocol, primary_input, domain_or_type, secondary_input
        )

        completion = self.client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.4,
            response_format={"type": "json_object"},
        )

        import json

        data = json.loads(completion.choices[0].message.content or "{}")

        result = EvaluationResult(
            id=result_id,
            protocol=protocol,
            submitter=submitter,
            verdict=data.get("verdict", "Insufficient Evidence"),
            score=int(data.get("score", 0)),
            majority_position=data.get("majority_position", ""),
            minority_position=data.get("minority_position", ""),
            findings=data.get("findings", []),
            recommendation=data.get("recommendation", ""),
            dimensions=data.get("dimensions", {}),
        )
        _CASE_FILES[result_id] = result
        return result

    def get_result(self, result_id: str) -> EvaluationResult | None:
        return _CASE_FILES.get(result_id)

    def list_results(
        self,
        submitter: str | None = None,
        protocol: str | None = None,
    ) -> list[EvaluationResult]:
        results = list(_CASE_FILES.values())
        if submitter:
            results = [r for r in results if r.submitter == submitter]
        if protocol:
            results = [r for r in results if r.protocol == protocol]
        return sorted(results, key=lambda r: r.id, reverse=True)
