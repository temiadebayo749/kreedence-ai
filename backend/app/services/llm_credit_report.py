import os

from groq import Groq
from dotenv import load_dotenv

load_dotenv()


class LLMCreditReport:

    def __init__(self):
        api_key = os.getenv("GROQ_API_KEY")
        self.client = Groq(api_key=api_key) if api_key else None

    def generate(self, wallet: str, features: dict, profile):
        if not self.client:
            return (
                f"Credit report unavailable — configure GROQ_API_KEY. "
                f"Wallet {wallet} scored {profile.credit_score} ({profile.rating})."
            )

        prompt = f"""
You are a professional Solana credit analyst for the Kreedence private credit protocol.

Wallet Address:
{wallet}

Credit Score:
{profile.credit_score}

Rating:
{profile.rating}

Probability Of Default:
{profile.probability_of_default}

Wallet Features:

{features}

Generate a professional institutional credit report.

Include:

1. Wallet overview
2. Risk assessment
3. Strengths
4. Weaknesses
5. Lending recommendation

Keep the report under 300 words.
"""

        completion = self.client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
        )

        return completion.choices[0].message.content
