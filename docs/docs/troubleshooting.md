---
title: Troubleshooting
---

# Troubleshooting

**"GOOGLE_API_KEY not found."**
There is no key in the environment. Check that `.env` is in the project's folder and holds `GOOGLE_API_KEY=` with your key.

**"Critical NLTK data is missing."**
The first run downloads NLTK's tokenizer and stop words. If your network blocks that, get them by hand:

```bash
python -m nltk.downloader punkt punkt_tab stopwords
```

**"No new documents were fetched."**
arXiv found nothing for the search, or the web page couldn't be read. Pages that need a sign-in, build their text with JavaScript or are over 10 MB give no text. The log says which it was.

**"Embedding generation failed or returned mismatched count."**
A Gemini call failed, often because the free quota ran out. Wait a while, or add fewer papers at once.

**The answer says the context isn't enough.**
The knowledge base has little on the subject. Add papers with a closer search, or turn on **Hybrid Mode** (`--general`).

**The web app shows an empty knowledge base after a restart on Streamlit Cloud.**
Streamlit Cloud doesn't keep files between restarts, so fetch again.
