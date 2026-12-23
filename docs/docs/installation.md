---
title: Installation
---

# Installation

You need Python 3.10 or newer and a [Gemini API key](https://aistudio.google.com/apikey).

## 1. Get the code

```bash
git clone https://github.com/Fane-Nathan/Research-Assistant.git
cd Research-Assistant
```

## 2. Install the packages

```bash
python -m venv .venv
source .venv/bin/activate      # on Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

`requirements.txt` includes `sentence-transformers`, which brings PyTorch and is a large download. Only the [evaluation](evaluation.md) uses it. For everything else you can install the smaller `requirements_streamlit.txt` instead.

## 3. Add your key

```bash
cp .env.example .env
```

Open `.env` and set `GOOGLE_API_KEY`. A `GROQ_API_KEY` is optional, and is used only when every Gemini model fails.

## 4. Check that it runs

```bash
python scripts/cli.py --help
```

Then open the [web app](web-app.md) or use the [command line](command-line.md).
