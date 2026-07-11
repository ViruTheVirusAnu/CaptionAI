import asyncio
import logging
from pathlib import Path
from typing import Any, Callable, Optional

from audio_extractor import extract_audio
from caption_agent import generate_all_captions
from config import AUDIO_DIR, FRAMES_DIR, OUTPUTS_DIR
from frame_extractor import extract_frames
from speech_to_text import transcribe_audio
from subtitle_generator import build_simple_subtitles
from utils import save_json, write_text
from video_reader import get_video_metadata, validate_video_file


logger = logging.getLogger("video_caption_agent.main")


async def run_pipeline(
    video_path: str | Path,
    progress_callback: Optional[Callable[[float, str], None]] = None,
) -> dict[str, Any]:
    """
    Run the complete video captioning pipeline.

    Flow:
    1. Validate video
    2. Extract frames
    3. Extract audio
    4. Transcribe audio with Whisper
    5. Get full transcript and timestamped segments
    6. Generate AI captions using Gemini
    7. Save and return results
    """

    video_path = Path(video_path).expanduser().resolve()

    # Step 0: Validate video
    validate_video_file(video_path)

    if progress_callback:
        progress_callback(5, "Validating video")

    metadata = get_video_metadata(video_path)

    logger.info(
        "Processing video: %s | metadata=%s",
        video_path,
        metadata,
    )

    # Prepare directories
    frames_dir = FRAMES_DIR / video_path.stem
    audio_dir = AUDIO_DIR
    output_dir = OUTPUTS_DIR

    frames_dir.mkdir(parents=True, exist_ok=True)
    audio_dir.mkdir(parents=True, exist_ok=True)
    output_dir.mkdir(parents=True, exist_ok=True)

    # Step 1: Extract frames
    if progress_callback:
        progress_callback(15, "Extracting frames")

    frame_paths = extract_frames(
        video_path,
        frames_dir,
        interval_seconds=1,
    )

    if not frame_paths:
        raise ValueError(
            "No frames were extracted from the video."
        )

    logger.info(
        "Extracted %d frames.",
        len(frame_paths),
    )

    # Step 2: Extract audio
    if progress_callback:
        progress_callback(30, "Extracting audio")

    audio_path = extract_audio(
        video_path,
        audio_dir,
    )

    logger.info(
        "Audio extracted: %s",
        audio_path,
    )

    # Step 3: Transcribe speech with Whisper
    if progress_callback:
        progress_callback(50, "Transcribing speech")

    transcription_result = await asyncio.to_thread(
        transcribe_audio,
        audio_path,
    )

    # Get full transcript
    transcript = transcription_result["text"]

    # Get timestamped transcript segments
    transcript_segments = transcription_result["segments"]

    logger.info(
        "Transcript generated. Characters: %d | Segments: %d",
        len(transcript),
        len(transcript_segments),
    )

    # Step 4: Generate all AI captions with Gemini
    if progress_callback:
        progress_callback(
            75,
            "Generating AI captions",
        )

    captions = await generate_all_captions(
        frame_paths=frame_paths,
        transcript=transcript,
    )

    logger.info(
        "AI captions generated successfully."
    )

    # Step 5: Prepare output paths
    result_path = output_dir / "result.json"
    transcript_path = output_dir / "transcript.txt"
    text_path = output_dir / "captions.txt"

    subtitled_video_path = (
        output_dir
        / f"{video_path.stem}_subtitled.mp4"
    )

    # Step 6: Save outputs
    save_json(
        result_path,
        captions,
    )

    write_text(
        transcript_path,
        transcript,
    )

    write_text(
        text_path,
        "\n\n".join(
            f"{key}: {value}"
            for key, value in captions.items()
        ),
    )

    # Step 7: Generate subtitled video
    if transcript:
        build_simple_subtitles(
            video_path,
            transcript,
            subtitled_video_path,
        )

    if progress_callback:
        progress_callback(100, "Completed")

    # Return everything to frontend
    return {
        "results": captions,
        "transcript": transcript,
        "transcript_segments": transcript_segments,
        "frame_paths": [
            str(path)
            for path in frame_paths
        ],
        "output_json": str(result_path),
        "output_text": str(text_path),
        "output_video": str(subtitled_video_path),
    }