import json

from django.conf import settings
from google import genai

from .prompts import CLASSIFICATION_PROMPT

# Create the Gemini client once
client = genai.Client(api_key=settings.GEMINI_API_KEY)


def classify_ticket(title, description):
    """
    Uses Gemini to classify a support ticket.

    Returns:
    {
        "category": "TECHNICAL",
        "priority": "HIGH"
    }

    If classification fails, returns empty values.
    """

    try:
        prompt = CLASSIFICATION_PROMPT.format(
            title=title,
            description=description
        )

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )

        # Gemini returns text, which should be JSON
        result = json.loads(response.text)

        return {
            "category": result.get("category", ""),
            "priority": result.get("priority", "")
        }

    except Exception as e:
        print(f"Gemini Classification Error: {e}")

        return {
            "category": "",
            "priority": ""
        }