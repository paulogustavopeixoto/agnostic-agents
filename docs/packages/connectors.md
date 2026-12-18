# @agnostic-agents/connectors

[![npm](https://img.shields.io/npm/v/@agnostic-agents/connectors/next?label=next&color=blue)](https://www.npmjs.com/package/@agnostic-agents/connectors) ![node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

MCP, OpenAPI/Postman/curl loaders and tool adapters.

MCP client and tool, OpenAPI / Postman / curl loaders, plugin loader, tool registry, trigger manager and webhook server.

Part of the [agnostic-agents](https://github.com/paulogustavopeixoto/agnostic-agents) monorepo. Pre-release: `2.0.0-alpha`, published under the `next` tag.

## Install

```bash
npm install @agnostic-agents/connectors@next
```

## Usage

```js
const { MCPClient, MCPTool, OpenAPILoader, ApiLoader } = require('@agnostic-agents/connectors');
```

## Package facts

- Node: `>=20`
- Depends on: `@agnostic-agents/core`
- External dependencies: `axios`, `express`, `js-yaml`, `ws`

## Exports (13)

`ApiLoader`, `ApiTool`, `BaseAppSpec`, `CurlLoader`, `MCPClient`, `MCPDiscoveryLoader`, `MCPTool`, `OpenAPILoader`, `PluginLoader`, `PostmanLoader`, `ToolRegistry`, `TriggerManager`, `WebhookServer`

## More

[Architecture](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/architecture.md) · [Migration from 1.x](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/docs/migration-v2.md) · [All packages](https://github.com/paulogustavopeixoto/agnostic-agents/blob/main/README.md#packages)

MIT licensed.
