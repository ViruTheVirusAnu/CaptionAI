from pathlib import Path
from typing import List

import cv2

from utils import ensure_dir_exists


def extract_frames(
    video_path: str | Path,
    output_dir: str | Path,
    interval_seconds: int = 1,
) -> list[Path]:
    """
    Extract one frame per second from the video and save them as JPEG files.

    This keeps memory usage low by writing frames directly to disk instead of
    keeping the whole frame set in memory.
    """
    video_path = Path(video_path).expanduser().resolve()
    output_dir = Path(output_dir).expanduser().resolve()
    ensure_dir_exists(output_dir)

    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise ValueError(f"Could not open video: {video_path}")

    fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
    frame_interval = max(1, int(round(fps * interval_seconds)))

    frame_paths: list[Path] = []
    frame_index = 0

    while True:
        success, frame = cap.read()
        if not success:
            break

        if frame_index % frame_interval == 0:
            output_path = output_dir / f"frame_{frame_index:06d}.jpg"
            success_write = cv2.imwrite(
                str(output_path),
                frame,
                [int(cv2.IMWRITE_JPEG_QUALITY), 85],
            )

            if not success_write:
                raise RuntimeError(f"Failed to write frame image: {output_path}")

            frame_paths.append(output_path)

        frame_index += 1

    cap.release()

    if not frame_paths:
        # Fallback: save the first frame if none were extracted.
        first_frame_path = output_dir / "frame_000000.jpg"
        success_write = cv2.imwrite(str(first_frame_path), frame)
        if success_write:
            frame_paths.append(first_frame_path)

    return frame_paths