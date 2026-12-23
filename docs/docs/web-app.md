---
title: Web app
---

# Web app

```bash
streamlit run app.py
```

Streamlit prints the address, normally `http://localhost:8501`. The knowledge base starts empty, so begin with **Update KB**.

## The tabs

- **Recommend:** ask a question. The answer appears as it's written, with the passages it came from below it.
- **Update KB:** add up to 50 arXiv papers for a search, one web address, or both.
- **Search arXiv:** look papers up without adding them.
- **Evaluation:** score the search on your knowledge base. See [evaluation](evaluation.md).
- **How It Works:** a short summary.

## The sidebar

- **Hybrid Mode**, on by default, lets the model use its own knowledge beside the passages. Turn it off to keep answers strictly to what was found.
- **Concise Prompting**, on by default, asks for a short summary instead of a detailed answer.
- **Reload RAG Components** reads the knowledge base from disk again.
