// Run an agent fully offline against a local OpenAI-compatible server
// (Ollama, vLLM, llama.cpp server, LM Studio). No API key, no cloud SDK.
//
//   ollama pull llama3.2 && ollama serve      # default http://localhost:11434
//   node examples/local-ollama.js
//
// Override with LOCAL_LLM_ORIGIN / LOCAL_LLM_MODEL (and optionally LOCAL_LLM_API_KEY).
const { Agent } = require('@agnostic-agents/agent');
const { CompatibleChatAdapter } = require('@agnostic-agents/provider-openai-compatible');

async function main() {
  const provider = new CompatibleChatAdapter({
    origin: process.env.LOCAL_LLM_ORIGIN || 'http://localhost:11434',
    model: process.env.LOCAL_LLM_MODEL || 'llama3.2',
    apiKey: process.env.LOCAL_LLM_API_KEY, // usually unset for local servers
    allowInsecureHttp: true,               // required for http:// origins
  });
  const agent = new Agent(provider, { name: 'local-agent' });
  console.log(await agent.sendMessage('In one sentence, why run models locally?'));
}

main().catch(error => { console.error(error.message); process.exit(1); });
