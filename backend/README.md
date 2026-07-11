# Video Captioning Agent

A modular Streamlit app for uploading an MP4 video, extracting frames and audio, transcribing speech, analyzing frames with Gemini, and generating baseline and stylized captions.

## Project Structure

- app.py
- main.py
- config.py
- video_reader.py
- frame_extractor.py
- audio_extractor.py
- speech_to_text.py
- caption_agent.py
- prompt_manager.py
- styles.py
- utils.py
- requirements.txt
- Dockerfile
- docker-compose.yml
- .env.example
- videos/
- outputs/
- frames/

## Setup

1. Create a .env file from .env.example.
2. Install requirements:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the app:
   ```bash
   streamlit run app.py
   ```
