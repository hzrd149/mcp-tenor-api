#!/usr/bin/env -S deno run --allow-net --allow-env
import { McpServer } from "npm:@modelcontextprotocol/sdk@1.25.3/server/mcp.js";
import { StdioServerTransport } from "npm:@modelcontextprotocol/sdk@1.25.3/server/stdio.js";
import { z } from "npm:zod@4.3.6";

import { ContentFilter, type TenorImage } from "./types.ts";
import TenorManager from "./manager.ts";

const API_KEY = Deno.env.get("API_KEY");
if (!API_KEY) {
  throw new Error("API_KEY environment variable is required");
}

function formatResult(image: TenorImage): { type: "text"; text: string } {
  return {
    type: "text",
    text: Object.entries({
      url: image.url,
      description: image.description,
      tags: image.tags.join(", "),
    })
      .map((e) => e.join(": "))
      .join("\n"),
  };
}

const CLIENT_KEY = Deno.env.get("CLIENT_KEY") || "mcp-tenor-api";
const LOCALE = Deno.env.get("LOCALE") || "en_US";
const COUNTRY = Deno.env.get("COUNTRY") || "US";

const tenorManager = new TenorManager(
  API_KEY,
  CLIENT_KEY,
  COUNTRY,
  LOCALE,
  ContentFilter.MEDIUM,
);

const server = new McpServer({
  name: "Tenor API",
  version: "1.0.0",
});

server.tool(
  "search",
  "Search for GIFs",
  {
    searchTerm: z.string().min(1).describe("The search term to find GIFs"),
    limit: z
      .number()
      .min(1)
      .max(50)
      .default(10)
      .describe("Maximum number of results to return"),
  },
  async ({ searchTerm, limit }) => {
    const results = await tenorManager.search(searchTerm, limit);
    return {
      content: results.images.map(formatResult),
    };
  },
);

server.tool("categories", "Get Tenor categories", async () => {
  const categories = await tenorManager.categories();
  return {
    content: [
      {
        type: "text",
        text: categories.map((c) => c.name).join(", "),
      },
    ],
  };
});

server.tool("trending", "Get Tenor trending GIFs", async () => {
  const results = await tenorManager.trending();
  return {
    content: results.images.map(formatResult),
  };
});

// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();
await server.connect(transport);
