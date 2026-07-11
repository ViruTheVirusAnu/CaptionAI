from pathlib import Path
from typing import Any, cast

import whisper


_model: Any = None


def load_whisper_model() -> Any:
    """Load the Whisper model once and reuse it."""
    global _model

    if _model is None:
        print("Loading Whisper model...")
        _model = whisper.load_model("base")
        print("Whisper model loaded.")

    return _model


def transcribe_audio(audio_path: str | Path) -> dict[str, Any]:
    """
    Transcribe audio using Whisper.

    Returns:
    - Full transcript text
    - Timestamped transcript segments
    """

    audio_path = Path(audio_path).expanduser().resolve()

    if not audio_path.exists():
        raise FileNotFoundError(
            f"Audio file not found: {audio_path}"
        )

    model = load_whisper_model()

    print(f"Transcribing audio: {audio_path}")

    raw_result = model.transcribe(
        str(audio_path),
        fp16=False,
        verbose=False,
    )

    # Tell Pylance explicitly that Whisper returns a dictionary
    result = cast(dict[str, Any], raw_result)

    # Full transcript
    text = str(result.get("text", "")).strip()

    # Timestamped segments
    transcript_segments: list[dict[str, Any]] = []

    raw_segments = result.get("segments", [])

    for raw_segment in raw_segments:
        # Tell Pylance explicitly that every segment is a dictionary
        segment = cast(dict[str, Any], raw_segment)

        segment_text = str(
            segment.get("text", "")
        ).strip()

        if not segment_text:
            continue

        transcript_segments.append(
            {
                "start": round(
                    float(segment.get("start", 0.0)),
                    2,
                ),
                "end": round(
                    float(segment.get("end", 0.0)),
                    2,
                ),
                "text": segment_text,
            }
        )

    print("\n========== WHISPER TRANSCRIPT ==========")
    print(text)

    print("\n========== TRANSCRIPT SEGMENTS ==========")

    for segment in transcript_segments:
        print(
            f"[{segment['start']:.2f}s - "
            f"{segment['end']:.2f}s] "
            f"{segment['text']}"
        )

    print("=========================================\n")

    return {
        "text": text,
        "segments": transcript_segments,
    }