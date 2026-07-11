import json
from pathlib import Path
from typing import Any


def ensure_dir_exists(path: str | Path) -> Path:
    """Create a directory if it does not exist."""
    path = Path(path).expanduser().resolve()
    path.mkdir(parents=True, exist_ok=True)
    return path


def save_json(path: str | Path, payload: Any) -> None:
    """Save a JSON payload to disk with pretty formatting."""
    path = Path(path).expanduser().resolve()
    ensure_dir_exists(path.parent)
    with path.open("w", encoding="utf-8") as handle:
        json.dump(payload, handle, indent=2)
        handle.write("\n")


def write_text(path: str | Path, content: str) -> None:
    """Write text content to disk."""
    path = Path(path).expanduser().resolve()
    ensure_dir_exists(path.parent)
    with path.open("w", encoding="utf-8") as handle:
        handle.write(content)