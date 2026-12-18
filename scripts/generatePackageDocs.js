#!/usr/bin/env node
// Generates packages/<pkg>/README.md (shown on npm) and docs/packages/<pkg>.md from each
// package.json and its actual exports, plus the meta package README from the root README.
//   node scripts/generatePackageDocs.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const GH = 'https://github.com/paulogustavopeixoto/agnostic-agents/blob/main';

const dirs = fs.readdirSync(path.join(root, 'packages')).map(n => `packages/${n}`).concat('labs');
const about = {
  core: 'The foundation every other package builds on. It depends on no other `@agnostic-agents` package (enforced in CI). Holds the error types, the `Tool` base class and validator, `Run` and its stores, the event bus, policies and budgets, memory controllers, the bounded HTTP client, and the provider and vector contracts (`BaseProvider`, `EmbeddingContract`, `VectorContract`, `FallbackRouter`, `GuardedProvider`).',
  agent: 'The `Agent` class with memory layers, the planner, the orchestrator (`Task`, `Orchestrator`) and the workflow engine (`Workflow`, `WorkflowRunner`, `DelegationRuntime`). Depends on `retrieval` and `connectors` because tasks can use RAG and MCP tools.',
  'provider-openai-compatible': '`CompatibleChatAdapter` for any server speaking `/v1/chat/completions`: Ollama, vLLM, llama.cpp, LM Studio, Mistral, xAI. `apiKey` is optional, and `http://` origins need `allowInsecureHttp: true`. It has no SDK dependency, so it is the provider for fully offline setups.',
  'provider-openai': '`OpenAIAdapter` and `DeepSeekAdapter` (DeepSeek uses the OpenAI SDK). Requires Node 22+.',
  'provider-anthropic': '`AnthropicAdapter`. The default model is `claude-sonnet-5-5`.',
  'provider-gemini': '`GeminiAdapter` on the `@google/genai` SDK. Requires Node 22+. SDK retries are disabled so `RetryManager` owns them.',
  'provider-huggingface': '`HFAdapter` on `@huggingface/inference` (`InferenceClient`).',
  retrieval: 'RAG, retrievers and the vector stores that need no SDK: local, file, pgvector and Qdrant.',
  'store-pinecone': '`PineconeVectorStore` and `PineconeManager`. Separate so `retrieval` carries no cloud SDK. Requires Node 22+.',
  connectors: 'MCP client and tool, OpenAPI / Postman / curl loaders, plugin loader, tool registry, trigger manager and webhook server.',
  governance: 'Approval, escalation, recovery and compensation policy suites, policy packs, simulators and audit sinks. Depends on `core` only.',
  coordination: 'Multi-agent coordination: critique protocol, role-aware planning, verification, disagreement resolution and the safety guard.',
  labs: 'Experimental and rarely used modules: fleet, federation, proof, outcome, autonomy, certification kits, benchmark suites, enterprise models, learning and improvement loops. **No stability guarantees between releases.** The `agnostic-agents` meta package re-exports it for 1.x compatibility.',
};
const usage = {
  core: "const { Tool, Run, InMemoryRunStore, ToolPolicy } = require('@agnostic-agents/core');",
  agent: "const { Agent } = require('@agnostic-agents/agent');\nconst { CompatibleChatAdapter } = require('@agnostic-agents/provider-openai-compatible');\n\nconst provider = new CompatibleChatAdapter({ origin: 'http://localhost:11434', model: 'llama3.2', allowInsecureHttp: true });\nconst agent = new Agent(provider, { name: 'local-agent' });\nconsole.log(await agent.sendMessage('Hello'));",
  'provider-openai-compatible': "const { CompatibleChatAdapter } = require('@agnostic-agents/provider-openai-compatible');\n\n// Local server (Ollama, vLLM, llama.cpp, LM Studio): no API key\nconst local = new CompatibleChatAdapter({ origin: 'http://localhost:11434', model: 'llama3.2', allowInsecureHttp: true });\n\n// Hosted service: https origin plus a key\nconst hosted = new CompatibleChatAdapter({ origin: 'https://api.mistral.ai', model: 'mistral-large-latest', apiKey: process.env.MISTRAL_API_KEY });",
  'provider-openai': "const { OpenAIAdapter, DeepSeekAdapter } = require('@agnostic-agents/provider-openai');\nconst { Agent } = require('@agnostic-agents/agent');\n\nconst agent = new Agent(new OpenAIAdapter(process.env.OPENAI_API_KEY), { name: 'assistant' });",
  'provider-anthropic': "const { AnthropicAdapter } = require('@agnostic-agents/provider-anthropic');\nconst { Agent } = require('@agnostic-agents/agent');\n\nconst agent = new Agent(new AnthropicAdapter(process.env.ANTHROPIC_API_KEY), { name: 'assistant' });",
  'provider-gemini': "const { GeminiAdapter } = require('@agnostic-agents/provider-gemini');\nconst { Agent } = require('@agnostic-agents/agent');\n\nconst agent = new Agent(new GeminiAdapter(process.env.GEMINI_API_KEY), { name: 'assistant' });",
  'provider-huggingface': "const { HFAdapter } = require('@agnostic-agents/provider-huggingface');\nconst { Agent } = require('@agnostic-agents/agent');\n\nconst agent = new Agent(new HFAdapter(process.env.HUGGINGFACE_API_KEY), { name: 'assistant' });",
  retrieval: "const { RAG, LocalVectorStore, FileVectorStore, ScopedVectorStore } = require('@agnostic-agents/retrieval');",
  'store-pinecone': "const { PineconeVectorStore, PineconeManager } = require('@agnostic-agents/store-pinecone');",
  connectors: "const { MCPClient, MCPTool, OpenAPILoader, ApiLoader } = require('@agnostic-agents/connectors');",
  governance: "const { PolicyPack, ApprovalEscalationPolicySuite, FileAuditSink } = require('@agnostic-agents/governance');",
  coordination: "const { CritiqueProtocol, CoordinationLoop, TrustRegistry } = require('@agnostic-agents/coordination');",
  labs: "const { FleetRolloutPlan, OutcomeScorecard } = require('@agnostic-agents/labs');",
};

for (const d of dirs) {
  const key = d === 'labs' ? 'labs' : d.replace('packages/', '');
  const pj = JSON.parse(fs.readFileSync(path.join(root, d, 'package.json'), 'utf8'));
  const exp = Object.keys(require(path.join(root, d))).sort();
  const internal = Object.keys(pj.dependencies).filter(x => x.startsWith('@agnostic-agents/'));
  const external = Object.keys(pj.dependencies).filter(x => !x.startsWith('@agnostic-agents/'));
  const md = `# ${pj.name}

[![npm](https://img.shields.io/npm/v/${pj.name}/next?label=next&color=blue)](https://www.npmjs.com/package/${pj.name}) ![node](https://img.shields.io/badge/node-${encodeURIComponent(pj.engines.node)}-brightgreen)

${pj.description}

${about[key]}

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: \`2.0.0-alpha\`, published under the \`next\` tag.

## Install

\`\`\`bash
npm install ${pj.name}@next
\`\`\`

## Usage

\`\`\`js
${usage[key]}
\`\`\`

## Package facts

- Node: \`${pj.engines.node}\`
- Depends on: ${internal.length ? internal.map(x => '`' + x + '`').join(', ') : 'no other @agnostic-agents package'}
- External dependencies: ${external.length ? external.map(x => '`' + x + '`').join(', ') : 'none'}

## Exports (${exp.length})

${exp.map(e => '`' + e + '`').join(', ')}

## More

[Architecture](${GH}/docs/architecture.md) · [Migration from 1.x](${GH}/docs/migration-v2.md) · [All packages](${GH}/README.md#packages)

MIT licensed.
`;
  fs.writeFileSync(path.join(root, d, 'README.md'), md);
  fs.writeFileSync(path.join(root, 'docs/packages', `${key}.md`), md);
}

// meta package README = root README with repo-relative links made absolute
let readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
readme = readme.replace(/\]\((?!https?:|#)([^)]+)\)/g, (m, p) => `](${GH}/${p})`);
fs.writeFileSync(path.join(root, 'agnostic-agents/README.md'), readme);
console.log(`wrote ${dirs.length} package READMEs and the meta README`);
