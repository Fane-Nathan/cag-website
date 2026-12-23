---
title: Configuration
---

# Configuration

## Keys

Keys are read from the environment or `.env`, and on Streamlit Cloud from the app's secrets.

| Name | Needed | Used for |
| --- | --- | --- |
| `GOOGLE_API_KEY` | yes | Embeddings and answers |
| `GROQ_API_KEY` | no | Answers, when every Gemini model fails |

## Settings

These are constants in `hybrid_search_rag/config.py`. The ones you are most likely to change:

| Setting | Meaning | Value |
| --- | --- | --- |
| `LLM_PROVIDER_ORDER` | Which provider is tried first | Google, then Groq |
| `LLM_GOOGLE_MODELS` | Gemini models, in the order they're tried | see the file |
| `LLM_TEMPERATURE` | How much answers vary | 0.3 |
| `LLM_MAX_NEW_TOKENS` | Longest answer, in tokens | 4096 |
| `EMBEDDING_MODEL_NAME` | Embedding model | `models/gemini-embedding-001` |
| `SEMANTIC_CANDIDATES` | Chunks kept from the search by meaning | 150 |
| `KEYWORD_CANDIDATES` | Chunks kept from the search by keyword | 150 |
| `RANK_FUSION_K` | The constant in rank fusion | 60 |
| `TOP_N_RESULTS` | Passages the web app retrieves | 10 |
| `RAG_NUM_DOCS` | Most passages the model may see | 15 |

If you change the embedding model, delete the `data_hybrid` folder and fetch again. Vectors from two models can't be compared.
