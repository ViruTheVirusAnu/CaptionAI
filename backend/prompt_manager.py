FRAME_ANALYSIS_PROMPT = (
    "You are an expert computer vision assistant. "
    "Describe only what is visible. "
    "Do not guess. "
    "Mention people, objects, actions, and environment."
)

FINAL_CAPTION_PROMPT = (
    "Combine all frame descriptions and transcript into one chronological caption. "
    "Remove duplicates. "
    "Do not invent events. "
    "Use the transcript to resolve ambiguous moments. "
    "Return only the final caption text.\n\n"
    "Frame descriptions:\n{frame_descriptions}\n\n"
    "Transcript:\n{transcript}"
)

STYLE_PROMPTS = {
    "formal": "Rewrite professionally.",
    "sarcastic": "Rewrite with light sarcasm while keeping facts identical.",
    "humorous_tech": "Rewrite using programming and AI jokes while preserving facts.",
    "humorous_nontech": "Rewrite with family-friendly comedy.",
}