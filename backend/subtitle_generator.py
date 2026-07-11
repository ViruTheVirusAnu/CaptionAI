from pathlib import Path
from typing import List, Tuple

import cv2


def build_simple_subtitles(video_path: str | Path, transcript: str, output_path: str | Path) -> Path:
    """Create a simple subtitled video by overlaying transcript text at the bottom of the video."""
    video_path = Path(video_path).expanduser().resolve()
    output_path = Path(output_path).expanduser().resolve()

    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise ValueError(f"Could not open video: {video_path}")

    fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    fourcc = cv2.VideoWriter_fourcc(*"mp4v")

    writer = cv2.VideoWriter(str(output_path), fourcc, fps, (width, height))
    if not writer.isOpened():
        cap.release()
        raise RuntimeError("Could not initialize video writer")

    lines = [line.strip() for line in transcript.splitlines() if line.strip()]
    if not lines:
        lines = ["No transcript available."]

    frame_index = 0
    while True:
        success, frame = cap.read()
        if not success:
            break

        text = lines[frame_index % len(lines)]
        font = cv2.FONT_HERSHEY_SIMPLEX
        font_scale = max(0.6, min(1.2, width / 900))
        thickness = 2
        text_size, _ = cv2.getTextSize(text, font, font_scale, thickness)
        x = max(20, (width - text_size[0]) // 2)
        y = height - 30

        cv2.rectangle(frame, (10, height - 50), (width - 10, height - 8), (0, 0, 0), -1)
        cv2.putText(frame, text, (x, y), font, font_scale, (255, 255, 255), thickness, cv2.LINE_AA)

        writer.write(frame)
        frame_index += 1

    cap.release()
    writer.release()
    return output_path
