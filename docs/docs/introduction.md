---
slug: /
title: Introduction
---

# Research Assistant

Research Assistant answers questions about research papers. You fill a knowledge base with arXiv abstracts and web pages, then ask. It finds the best passages by keyword and by meaning, and gives them to a language model to answer from.

**Try it:** the [demo](https://research-assistant-docs.streamlit.app/) goes to sleep when nobody uses it. Press the button on the page to wake it.

## What it can do

- Collect papers from arXiv, and web pages or PDFs from addresses you give it.
- Answer a question from what it collected, and list the passages it used.
- Search arXiv directly, without the knowledge base.
- Measure its own search with hit rate, MRR, nDCG, precision, recall and F1.

## What it doesn't do

- It doesn't read the full text of arXiv papers. It indexes their abstracts.
- It doesn't crawl. It reads the pages you name and follows no links.
- It has no accounts and no public API. You use it as a web app or from the command line.

Start with [installation](installation.md), or read [how it works](how-it-works.md).
