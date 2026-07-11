from pathlib import Path
import shutil

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from main import run_pipeline


app = FastAPI(title="Video Caption API")


# Allow frontend development servers to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


UPLOAD_FOLDER = Path("videos")
UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)


@app.get("/")
async def home():
    return {
        "message": "Video Caption API Running"
    }


@app.post("/upload")
async def upload_video(
    file: UploadFile = File(...)
):
    save_path = UPLOAD_FOLDER / (
        file.filename or "uploaded_video.mp4"
    )

    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer,
        )

    result = await run_pipeline(save_path)

    return result