---
title: Command line
---

# Command line

There are two commands. Run them from the project's folder.

## `fetch`: fill the knowledge base

```bash
python scripts/cli.py fetch --arxiv-query "sensor faults reinforcement learning" --num-arxiv 20
python scripts/cli.py fetch --web_urls https://example.com/one https://example.com/two.pdf
```

| Option | Meaning | Default |
| --- | --- | --- |
| `--arxiv-query` | What to search for on arXiv | none |
| `--num-arxiv` | How many papers to add | 10 |
| `--web_urls` | One or more web pages or PDFs | none |

You can use both kinds in one command. Chunks that are already stored are skipped, but every run embeds the whole knowledge base again, so a large one takes longer and uses more of your Gemini quota.

## `recommend`: ask a question

```bash
python scripts/cli.py recommend "Does replay reduce forgetting?" --concise
```

| Option | Meaning | Default |
| --- | --- | --- |
| `-n`, `--num-results` | How many passages to retrieve | 5 |
| `--general` | Let the model add its own knowledge | off |
| `--concise` | Ask for a short answer | off |

The answer is printed first, then the titles of its sources.
