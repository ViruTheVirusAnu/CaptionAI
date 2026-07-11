from pathlib import Path

from moviepy import VideoFileClip

from utils import ensure_dir_exists


def extract_audio(video_path: str | Path, output_dir: str | Path) -> Path:
    """
    Extract the audio track from the video and save it as a WAV file.

    Returns the path to the extracted audio file.
    """
    video_path = Path(video_path).expanduser().resolve()
    output_dir = Path(output_dir).expanduser().resolve()
    ensure_dir_exists(output_dir)

    output_path = output_dir / f"{video_path.stem}.wav"
    clip = VideoFileClip(str(video_path))

    if clip.audio is None:
        clip.close()
        raise ValueError("The video contains no audio track.")

    clip.audio.write_audiofile(
        str(output_path),
        codec="pcm_s16le",
        logger=None,
    )
    clip.close()

    return output_path