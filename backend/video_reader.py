from pathlib import Path
from typing import Any

import cv2


def validate_video_file(video_path: str | Path) -> Path:
    """Validate the uploaded video file and return a Path object."""
    path = Path(video_path).expanduser().resolve()

    if not path.exists():
        raise FileNotFoundError(f"Video file not found: {path}")

    if not path.is_file():
        raise ValueError(f"Path is not a file: {path}")

    if path.suffix.lower() != ".mp4":
        raise ValueError("Only .mp4 files are supported.")

    return path


def get_video_metadata(video_path: str | Path) -> dict[str, Any]:
    """Return basic video metadata using OpenCV."""
    path = validate_video_file(video_path)

    cap = cv2.VideoCapture(str(path))
    if not cap.isOpened():
        raise ValueError(f"Could not read video: {path}")

    fps = cap.get(cv2.CAP_PROP_FPS)
    frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duration_seconds = frame_count / fps if fps > 0 else 0.0

    cap.release()

    return {
        "path": str(path),
        "frame_count": frame_count,
        "fps": fps,
        "duration_seconds": duration_seconds,
    }