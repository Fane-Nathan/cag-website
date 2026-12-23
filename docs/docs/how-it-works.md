---
title: How it works
---

# How it works

## Filling the knowledge base

1. **Fetch.** arXiv returns each paper's title, authors and abstract. Web pages are downloaded and stripped to their main text, and PDFs are read page by page. Addresses on private networks are refused.
2. **Split.** The text is cut into chunks of five sentences. Each chunk repeats the last sentence of the one before.
3. **Embed.** Gemini turns every chunk into a vector, in batches of 100.
4. **Index.** The words of every chunk, without stop words, go into a BM25 index.
5. **Save.** Everything goes into the `data_hybrid` folder: the chunks as JSON, the vectors as a NumPy file, and the BM25 index as a pickle.

## Answering a question

1. **Expand.** Up to three WordNet synonyms are added for each important word, if NLTK's WordNet data is installed. Otherwise the question is used as it is.
2. **Search twice.** Cosine similarity picks the 150 closest chunks by meaning, and BM25 picks 150 by keyword.
3. **Merge.** Reciprocal rank fusion scores each chunk by its place in both lists:

   ```text
   score = 1 / (60 + rank by meaning) + 1 / (60 + rank by keyword)
   ```

   Only ranks count, so the two kinds of score never have to be put on one scale.
4. **Answer.** The top chunks and the question go to Gemini. If a model fails, the next in the list is tried, and then Groq's models if there is a Groq key.

## Where things are

| Path | What it holds |
| --- | --- |
| `app.py` | The Streamlit web app |
| `scripts/cli.py` | The two commands, and the steps the web app shares with them |
| `hybrid_search_rag/config.py` | [Settings](configuration.md) |
| `hybrid_search_rag/data_handling/` | Fetching, saving and loading |
| `hybrid_search_rag/embedding_services/` | Gemini embeddings |
| `hybrid_search_rag/retrieval_algorithm/` | The two searches, fusion and reranking |
| `hybrid_search_rag/llm_services/` | Gemini and Groq calls, with fallback |
| `hybrid_search_rag/evaluation/` | Search metrics |
| `tests/` | Tests that need no key and no internet |
