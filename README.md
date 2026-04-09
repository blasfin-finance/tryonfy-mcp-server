# TryOnfy MCP Server

A [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server for [TryOnfy](https://tryonfy.com) — an AI-powered virtual try-on platform that lets you preview clothing, hairstyles, and accessories instantly.

## Features

This MCP server provides tools to interact with TryOnfy's virtual try-on capabilities:

- **list_features** — List all available virtual try-on features
- **get_tryon_link** — Get the direct link for a specific try-on feature
- **suggest_feature** — Get a feature recommendation based on what you want to try on
- **get_pricing** — View TryOnfy pricing plans

## Installation

```bash
npm install -g tryonfy-mcp-server
```

## Usage with Claude Desktop

Add to your Claude Desktop config (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "tryonfy": {
      "command": "npx",
      "args": ["-y", "tryonfy-mcp-server"]
    }
  }
}
```

## Usage with Claude Code

```bash
claude mcp add tryonfy -- npx -y tryonfy-mcp-server
```

## Available Tools

### list_features

Lists all TryOnfy virtual try-on features with descriptions and direct links.

### get_tryon_link

Returns the direct URL for a specific feature:

- `clothes-changer` — AI Clothes Changer
- `hairstyle-changer` — AI Hairstyle Changer
- `outfit-generator` — AI Outfit Generator
- `hair-color-changer` — AI Hair Color Changer
- `makeup-generator` — AI Makeup Generator

### suggest_feature

Suggests the best TryOnfy feature based on a natural language query. For example:

- "I want to try a new hairstyle" → AI Hairstyle Changer
- "Show me in a red dress" → AI Clothes Changer
- "What would I look like with blonde hair" → AI Hair Color Changer

### get_pricing

Returns current TryOnfy pricing information.

## About TryOnfy

[TryOnfy](https://tryonfy.com) is an AI virtual try-on platform. Upload your photo and instantly preview how you'd look in different clothes, hairstyles, hair colors, outfits, and makeup — no physical fitting required.

## License

MIT
