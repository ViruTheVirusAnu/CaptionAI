import logging
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import AsyncOpenAI

# Load environment variables from .env
load_dotenv(dotenv_path=Path(__file__).resolve().parent / ".env")

PROJECT_ROOT = Path(__file__).resolve().parent
VIDEOS_DIR = PROJECT_ROOT / "videos"
OUTPUTS_DIR = PROJECT_ROOT / "outputs"
FRAMES_DIR = PROJECT_ROOT / "frames"
AUDIO_DIR = OUTPUTS_DIR / "audio"

GOOGLE_AI_STUDIO_API_KEY = os.getenv("GOOGLE_AI_STUDIO_API_KEY", "").strip()
GOOGLE_AI_STUDIO_BASE_URL = os.getenv(
    "GOOGLE_AI_STUDIO_BASE_URL",
    "https://generativelanguage.googleapis.com/v1beta/openai/",
).strip()
GOOGLE_AI_STUDIO_MODEL = os.getenv("GOOGLE_AI_STUDIO_MODEL", "gemini-2.5-flash")
MODEL = GOOGLE_AI_STUDIO_MODEL

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)

logger = logging.getLogger("video_caption_agent")


def get_client() -> AsyncOpenAI:
    """Create and return an asynchronous OpenAI-compatible client."""
    if not GOOGLE_AI_STUDIO_API_KEY:
        raise ValueError(
            "GOOGLE_AI_STUDIO_API_KEY is not set. Add it to the .env file."
        )

    return AsyncOpenAI(
        api_key=GOOGLE_AI_STUDIO_API_KEY,
        base_url=GOOGLE_AI_STUDIO_BASE_URL,
    )