# @agnostic-agents/provider-openai-compatible

Chat adapter for any OpenAI-compatible /v1/chat/completions endpoint.

`CompatibleChatAdapter` for any server speaking `/v1/chat/completions`: Ollama, vLLM, llama.cpp, LM Studio, Mistral, xAI. `apiKey` is optional; use `allowInsecureHttp: true` for `http://` origins. No SDK dependency, so it is the provider for fully offline setups. See `examples/local-ollama.js`.

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: none

```bash
npm install @agnostic-agents/provider-openai-compatible
```

## Exports (3)

`CompatibleChatAdapter`, `MistralAdapter`, `XAIAdapter`
