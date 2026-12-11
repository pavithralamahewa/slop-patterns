# Slop Patterns

**AI products fail in patterns, not accidents.**

An open, sourced library of how AI-built products go wrong, in how they look and in how their agents act. 580 patterns, each with what it looks like, why the tools produce it, what to do instead, and its sources.

Browse it at [sloppatterns.com](https://sloppatterns.com).

[![Slop Patterns. AI products fail in patterns, not accidents.](og.png)](https://sloppatterns.com)

## What is in the library

- **580 patterns** with permanent codes: 295 about how a product looks (codes starting with `A`) and 285 about how it behaves (codes starting with `B`).
- **1,253 source links.** 458 entries cite published sources, 91 are marked practitioner-observed, and 26 are marked evidence needed. Every entry says which.
- **[Agent oversight](https://sloppatterns.com/#oversight):** 83 patterns on how people stay in control of AI agents, in the order a person meets them. Each stage opens with what to do instead.

  | Stage | The question | Patterns |
  |---|---|---|
  | Scope | What may the agent touch? | 11 |
  | Approve | When must it ask? | 19 |
  | Act | What does it do when it isn't sure? | 22 |
  | Watch and stop | Can a person see it and stop it? | 11 |
  | Receipt | What did it do? | 9 |
  | Undo and escalate | Can it be reversed, and who gets called? | 11 |

- **Research notes** with public methods and data: [The Same Page](https://sloppatterns.com/research/the-same-page) (4,725 Show HN launch pages, 2016 to 2026) and [Half the Hunt](https://sloppatterns.com/research/half-the-hunt) (1,248 top Product Hunt launches).

## Use it in your AI tools

Your coding agent calls `check_design` on the UI it writes and fixes what it finds before you see it. No account or key.

- **Any MCP client:** `npx add-mcp https://sloppatterns.com/mcp`, or add an HTTP server with that URL. It is in the official MCP Registry as `com.sloppatterns/slop-patterns`.
- **Claude Code (plugin, MCP plus a skill):**
  ```
  /plugin marketplace add pavithralamahewa/slop-patterns
  /plugin install slop-patterns@slop-patterns
  ```
- **Cursor:** add the server in Settings → MCP (type HTTP, URL above), then copy [`cursor/slop-patterns.mdc`](cursor/slop-patterns.mdc) into `.cursor/rules/`.

## Use the data

Every pattern has a stable code (for example `A10`) and a stable URL (`https://sloppatterns.com/#gradient-text-headline`). Codes never change meaning. When an entry is revised, its `version` and `updated` fields change.

- **All patterns as data:** [`taxonomy.json`](https://sloppatterns.com/taxonomy.json) and [`patterns.json`](patterns.json).
- **What to do instead:** [`deslop.json`](deslop.json), 57 moves from our study of 289 websites, each with evidence and a prompt line. Browse them at [sloppatterns.com/deslop](https://sloppatterns.com/deslop).
- **What is checked automatically:** 102 patterns are marked as checkable from code, using the 104 rules in [`api/rules.js`](api/rules.js). In an October 2026 audit, 57 of those rules were right at least 80% of the time on fresh pages. Only those report as detected on whole pages; the rest report as worth a look. The other 478 patterns need a person to judge.
- **Command line:** `npx slop-patterns check ./dist` checks local HTML with no network. `npx slop-patterns list` prints every pattern. See [`cli/`](cli/).
- **Changes:** [`CHANGELOG.md`](CHANGELOG.md). The library version is semantic; pattern codes and ids are permanent.

## What is open and what is not

- **Open, MIT** ([LICENSE](LICENSE)): the pattern library, the pattern text and sources, this site, and the MCP server in `api/`.
- **Not open:** the Slop Score scanner at [sloppatterns.com/score](https://sloppatterns.com/score) (browser capture, live checks and grading). It is a separate project and is not in this repo.

## Cite it

See [`CITATION.cff`](CITATION.cff). GitHub shows a "Cite this repository" button from it. Each pattern page on the site also has a "Cite this" button that gives the entry version and date.

## Contribute

- Seen a pattern in a shipped product? [Submit it](https://sloppatterns.com/#submit) or open an issue. A source link helps most.
- Think an entry is wrong or thinly sourced? Open an issue with the code. Entries get corrected in public, with a changelog line.
- If the library is useful to you, a star helps other people find it.

Maintained by Pavithra Lamahewa at [Precious Studio](https://precious.studio).
