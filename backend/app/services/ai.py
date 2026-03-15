from typing import Optional

import google.generativeai as genai
from openai import OpenAI

from app.core.config import settings

openai_client: Optional[OpenAI] = None
if settings.openai_api_key:
    openai_client = OpenAI(api_key=settings.openai_api_key)

if settings.google_api_key:
    genai.configure(api_key=settings.google_api_key)


def summarize_text(prompt: str) -> str:
    if openai_client:
        # Keeping this minimal; plug in a real model/version as needed.
        return prompt[:200]
    return prompt
