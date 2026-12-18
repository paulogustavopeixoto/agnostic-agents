# Architecture

npm workspaces monorepo. CommonJS, plain JavaScript with `index.d.ts` typings; no build step.

```
                          agnostic-agents (meta: re-exports everything)
                                   │
        ┌──────────┬───────────────┼─────────────┬─────────────┬────────┐
      labs      coordination   governance   store-pinecone  provider-*  agent
   (private)                                                               │
        │                                                          ┌───────┴───────┐
        └──────────────► agent                                 retrieval      connectors
                                                                   │               │
   every arrow ends at ────────────────────────────────────────►  core  ◄──────────┘
```

## Packages and what they may depend on

| package | may depend on |
|---|---|
| `core` | nothing in this repo (npm: `ajv` only) |
| `provider-*`, `store-pinecone`, `governance`, `coordination`, `retrieval`, `connectors` | `core` |
| `agent` | `core`, `retrieval`, `connectors` |
| `labs` (experimental, published) | anything below it |
| `agnostic-agents` (meta) | all packages including `labs` |

## Rules (enforced by `npm run deps:report`, which runs in CI)

1. No circular dependencies.
2. `core` requires nothing outside `core`.
3. Nothing under `packages/` requires `labs`.
4. Nothing requires the meta package.
5. Cloud SDKs (`openai`, `@anthropic-ai/sdk`, `@google/*`, `@huggingface/*`, `@pinecone-database/*`)
   appear only in their own provider or store package. `npm run check:offline` verifies that
   `core`, `agent`, `provider-openai-compatible` and `retrieval` pull in none.

## Conventions

- Across packages, require the package name (`require('@agnostic-agents/core')`). Each package
  `index.js` merges the exports of all of its modules. Inside a package, use relative paths.
- Tests live in `packages/<pkg>/tests` when they only touch one package. Tests spanning several
  packages, repo files or examples live in the root `tests/` (jest project `integration`).
- The root `package.json` is a private workspace root. `require('.')` resolves to the meta package.
- `docs/archive/` holds the documentation written before the restructure.

## Where things came from

The old single `src/` tree maps as follows: `src/core`, `src/errors`, `src/utils`, the provider
base and vector contracts, then `core`; `src/agent`, `planner`, `workflow`, `runtime/workflow`
then `agent`; `src/llm/<provider>` then `provider-*`; `src/rag`, `src/db` then `retrieval`
(Pinecone then `store-pinecone`); `src/mcp`, `src/api`, `src/tools` then `connectors`; policy and
approval suites from `src/runtime` then `governance`; the rest of `src/runtime` then `labs`.

## Release

Versions move in lockstep (`npm run check:versions`). Pushing a tag `vX.Y.Z` runs
`.github/workflows/release.yml`: it re-runs the checks and tests, then
`npm publish --workspaces --access public`. Tags containing `-` (pre-releases) are published
under the `next` dist-tag, others under `latest`. The workflow uses the `NPM_TOKEN` repository
secret, which the maintainer adds in GitHub settings. CI (`ci.yml`) runs on every pull request and
on pushes to `main`: Node 20 and 22, architecture rules, offline-install check, version check,
type check, tests, and `npm pack --dry-run` for every package. `live.yml` runs the live provider
tests weekly or on demand and skips itself when no provider keys are configured.
