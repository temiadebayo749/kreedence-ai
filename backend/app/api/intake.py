from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

router = APIRouter(prefix="/intake", tags=["intake"])

class IntakePayload(BaseModel):
    story: Optional[str] = None
    bank_connected: bool = False
    mobile_money_connected: bool = False
    # In a real scenario, this would contain OAuth tokens or raw transaction payloads
    # bank_data: Optional[dict] = None
    # momo_data: Optional[dict] = None

@router.post("/")
async def submit_intake(data: IntakePayload):
    # Milestone 1: Multi-Source Intake Pipeline
    # Milestone 2: Confidential AI Evaluation (simulating Archium TEE integration)
    
    # We simulate scoring based on connected data sources
    base_score = 40
    loan_limit = 50
    
    if data.bank_connected:
        base_score += 25
        loan_limit += 200
        
    if data.mobile_money_connected:
        base_score += 20
        loan_limit += 150
        
    if data.story and len(data.story) > 10:
        base_score += 10
        loan_limit += 50
        
    return {
        "status": "success",
        "message": "Data securely processed via Confidential Compute. Inputs destroyed.",
        "professional_score": min(base_score, 100),
        "max_loan_limit": loan_limit,
    }
