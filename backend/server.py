from pathlib import Path
import shutil

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from main import run_pipeline


app = FastAPI(title="Video Caption API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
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
    filename = file.filename or "uploaded_video.mp4"

    save_path = UPLOAD_FOLDER / filename

    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer,
        )

    result = await run_pipeline(save_path)

    return result