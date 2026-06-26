from pydantic import BaseModel, Field


class WalletRequest(BaseModel):
    wallet: str = Field(..., min_length=32, max_length=44)


class EvaluationRequest(BaseModel):
    submitter: str = Field(..., min_length=32, max_length=44)
    protocol: str
    primary_input: str = Field(..., min_length=10)
    domain_or_type: str = ""
    secondary_input: str = ""


class YieldQuoteRequest(BaseModel):
    wallet: str = Field(..., min_length=32, max_length=44)


class InheritancePlanRequest(BaseModel):
    beneficiaries: list[str] = Field(..., min_length=1, max_length=4)
    shares_bps: list[int] = Field(..., min_length=1, max_length=4)
    unlock_days: int = Field(..., ge=1, le=3650)
    vault_balance_sol: float = Field(default=0, ge=0)
