# mcp-tenor-api

A Model Context Protocol server for the Tenor GIF API.

## Development

Test the MCP server using the MCP inspector:

```bash
deno task dev
```

## Usage

Run directly from the Deno registry:

```bash
API_KEY=your-tenor-api-key deno run --allow-net --allow-env @hzrd149/mcp-tenor-api
```

Or run from a local clone:

```bash
API_KEY=your-tenor-api-key deno run --allow-net --allow-env mod.ts
```

Or use Docker:

```bash
docker run -i -it -e API_KEY=your-tenor-api-key ghcr.io/hzrd149/mcp-tenor-api
```
