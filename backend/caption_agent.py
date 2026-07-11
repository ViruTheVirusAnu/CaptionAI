import base64
import json
import logging
from pathlib import Path
from typing import Any

from config import MODEL, get_client

logger = logging.getLogger("video_caption_agent.caption_agent")


def _encode_image(image_path: Path) -> str:
    """Read an image and return a base64-encoded string."""
    with image_path.open("rb") as handle:
        return base64.b64encode(handle.read()).decode("utf-8")


def _select_representative_frames(
    frame_paths: list[Path],
    max_frames: int = 3,
) -> list[Path]:
    """
    Select evenly distributed representative frames from the video.
    Suitable for videos from approximately 20 seconds to 2 minutes.
    """

    if not frame_paths:
        return []

    if len(frame_paths) <= max_frames:
        return frame_paths

    last_index = len(frame_paths) - 1

    indices = [
        round(i * last_index / (max_frames - 1))
        for i in range(max_frames)
    ]

    return [frame_paths[index] for index in indices]


async def generate_all_captions(
    frame_paths: list[Path],
    transcript: str,
) -> dict[str, str]:
    """
    Send 3 representative video frames and the transcript to Gemini
    in ONE API request and generate all caption styles.
    """

    client = get_client()

    selected_frames = _select_representative_frames(
        frame_paths,
        max_frames=3,
    )

    print("\n========== SELECTED FRAMES ==========")

    for frame in selected_frames:
        print(frame)

    print("=====================================\n")

    prompt = f"""
You are an AI video captioning system.

Analyze the supplied representative video frames together with the speech
transcript. Understand the actual meaning of the video and generate five
clearly different caption variants.

Speech transcript:
{transcript or "No speech transcript is available."}

Return ONLY valid JSON in exactly this format:

{{
  "baseline": "Clear factual summary of the video.",
  "formal": "Professional and polished caption.",
  "sarcastic": "Lightly sarcastic and witty caption.",
  "humorous_tech": "Humorous caption using programming, AI, developer, or technology jokes.",
  "humorous_nontech": "Family-friendly humorous caption without technology jokes."
}}

Important requirements:

- Use both visual information from the video frames and the speech transcript.
- Correct obvious speech-to-text mistakes using context when possible.
- Do not simply copy the raw transcript.
- Summarize the actual meaning of the conversation or scene.
- All five caption variants must be clearly different.
- Each caption must be exactly one concise sentence.
- Keep each caption under 30 words.
- Keep the complete JSON response under 250 words.
- Do not invent unsupported facts.
- Return ONLY the JSON object.
- Do not include explanations.
- Do not use Markdown code fences.
"""

    content: list[Any] = [
        {
            "type": "text",
            "text": prompt,
        }
    ]

    for frame_path in selected_frames:
        content.append(
            {
                "type": "image_url",
                "image_url": {
                    "url": (
                        "data:image/jpeg;base64,"
                        f"{_encode_image(frame_path)}"
                    )
                },
            }
        )

    try:
        print("\n========== SENDING REQUEST TO GEMINI ==========")
        print(f"Model: {MODEL}")
        print(f"Number of selected frames: {len(selected_frames)}")
        print(f"Transcript length: {len(transcript)} characters")
        print("================================================\n")

        response = await client.chat.completions.create(
            model=MODEL,
            messages=[
                {
                    "role": "user",
                    "content": content,
                }
            ],
            temperature=0.3,
            max_tokens=2048,
        )

        raw_content = response.choices[0].message.content or ""

        print("\n========== GEMINI RAW RESPONSE ==========")
        print(raw_content)
        print("=========================================\n")

        cleaned = raw_content.strip()

        # Remove Markdown code fences if Gemini adds them.
        if cleaned.startswith("```json"):
            cleaned = cleaned[7:]
        elif cleaned.startswith("```"):
            cleaned = cleaned[3:]

        if cleaned.endswith("```"):
            cleaned = cleaned[:-3]

        cleaned = cleaned.strip()

        print("\n========== CLEANED GEMINI RESPONSE ==========")
        print(cleaned)
        print("=============================================\n")

        captions = json.loads(cleaned)

        required_keys = [
            "baseline",
            "formal",
            "sarcastic",
            "humorous_tech",
            "humorous_nontech",
        ]

        for key in required_keys:
            if key not in captions:
                raise ValueError(
                    f"Missing caption key in Gemini response: {key}"
                )

        final_captions = {
            key: str(captions[key]).strip()
            for key in required_keys
        }

        print("\n========== FINAL CAPTIONS ==========")

        for style, caption in final_captions.items():
            print(f"{style}: {caption}")

        print("====================================\n")

        return final_captions

    except Exception as exc:
        print("\n========== GEMINI ERROR ==========")
        print(f"Error type: {type(exc).__name__}")
        print(f"Error details: {repr(exc)}")
        print("==================================\n")

        logger.exception(
            "Combined caption generation failed: %s",
            exc,
        )

        fallback = (
            transcript.strip()
            if transcript.strip()
            else "Video processed successfully."
        )

        print(
            "\nWARNING: Gemini generation failed. "
            "Returning transcript as fallback for all styles.\n"
        )

        return {
            "baseline": fallback,
            "formal": fallback,
            "sarcastic": fallback,
            "humorous_tech": fallback,
            "humorous_nontech": fallback,
        }