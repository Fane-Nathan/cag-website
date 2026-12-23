---
title: Evaluation
---

# Evaluation

The **Evaluation** tab of the web app runs a set of questions through the search and scores what comes back. The knowledge base must not be empty.

For each question it retrieves 20 chunks, reorders them with the cross-encoder `ms-marco-MiniLM-L-6-v2`, and scores the top 10. That reranking step is part of the evaluation only: answers use the fused ranking directly.

## Where the questions come from

- **Your own set:** `data_store/evaluation_sets/evaluation_dataset_llm_labeled.json`, a list like this:

  ```json
  [
    {
      "query_text": "How do delayed sensors affect control?",
      "relevant_doc_ids": ["http://arxiv.org/abs/2401.00001v1_chunk_0"]
    }
  ]
  ```

- **Without that file:** up to 10 chunks are picked at random, and each chunk's title becomes the question. Finding a chunk by its own title is easy, so read those scores as a check that the search works, not as a measure of quality.

## The scores

| Score | What it says |
| --- | --- |
| Hit rate | Share of questions with at least one right chunk in the top 10 |
| MRR | How high the first right chunk is, on average |
| nDCG | How high all right chunks are |
| Precision | Share of the returned chunks that are right |
| Recall | Share of the right chunks that were returned |
| F1 | Precision and recall in one number |

When a question has only one right chunk, precision can't go above 0.1, because 10 chunks come back.
