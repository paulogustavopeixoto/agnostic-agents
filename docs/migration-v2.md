# Migrating from 1.x to 2.0

## Nothing to change if you only use the root import

`require('agnostic-agents')` still exports every name it exported in 1.x (261 names). The meta
package re-exports all `@agnostic-agents/*` packages.

## Smaller installs

Depend on the scoped packages you need. See the package table in the [README](../README.md).
A fully offline setup needs only `core`, `agent`, `provider-openai-compatible` (and `retrieval`
for RAG); none of them pull in a cloud SDK.

## Breaking changes

- **Deep imports are gone.** `require('agnostic-agents/src/...')` no longer exists. Use the root
  import or the package that now owns the module (mapping in [architecture.md](architecture.md)).
- **Node versions.** Node 20+ for the project; `provider-openai`, `provider-gemini`,
  `store-pinecone` and the meta package need Node 22+ because their SDKs do.
- **SDK upgrades.** `openai` 7, `@anthropic-ai/sdk` 1.x, `@huggingface/inference` 4,
  `@pinecone-database/pinecone` 10. Gemini moved from `@google/generative-ai` to `@google/genai`.
  If you pass your own SDK client objects or mocks, they need the new method shapes
  (for example Pinecone `upsert({ records })` and `deleteMany({ ids })`).
- **Default models.** Anthropic now defaults to `claude-sonnet-5-5` (the old default is retired),
  Gemini to `gemini-2.5-pro` and `gemini-embedding-001`. Pass `model` to pin your own.
- **Gemini `analyzeImage`** sends `fileData.fileUri` (the old `uri` key was not valid).
- Removed the placeholder `fs`, `path` and `readline` npm dependencies (they are Node built-ins).

## New

- `CompatibleChatAdapter` works without an API key. Use `allowInsecureHttp: true` for `http://`
  origins (Ollama, vLLM, llama.cpp, LM Studio).
- `@agnostic-agents/governance` packages the approval, escalation, recovery and compensation
  policy suites, policy packs and audit sinks.
- Architecture rules are enforced in CI (`npm run deps:report`).

## Status

Alpha (`2.0.0-alpha.0`), published under the `next` npm dist-tag. All packages are versioned in
lockstep. `@agnostic-agents/labs` is published too, marked experimental with no stability
guarantees, so the meta package can keep re-exporting every 1.x name. If you want a lean install,
depend on the scoped packages and skip `labs`.
