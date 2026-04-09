#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const TRYONFY_BASE = "https://tryonfy.com";

const FEATURES = {
  "clothes-changer": {
    name: "AI Clothes Changer",
    description: "Replace clothing on your photo with new styles",
    url: `${TRYONFY_BASE}/ai-clothes-changer`,
  },
  "hairstyle-changer": {
    name: "AI Hairstyle Changer",
    description: "Experiment with different hairstyles and haircuts",
    url: `${TRYONFY_BASE}/ai-hairstyle-changer`,
  },
  "outfit-generator": {
    name: "AI Outfit Generator",
    description: "Create new outfit combinations from existing items",
    url: `${TRYONFY_BASE}/ai-outfit-generator`,
  },
  "hair-color-changer": {
    name: "AI Hair Color Changer",
    description: "Try different hair colors virtually",
    url: `${TRYONFY_BASE}/ai-hair-color-changer`,
  },
  "makeup-generator": {
    name: "AI Makeup Generator",
    description: "Preview makeup looks on your photo",
    url: `${TRYONFY_BASE}/ai-makeup-generator`,
  },
} as const;

const server = new McpServer({
  name: "tryonfy",
  version: "1.0.0",
});

server.tool(
  "list_features",
  "List all available TryOnfy virtual try-on features",
  {},
  async () => {
    const lines = Object.values(FEATURES).map(
      (f) => `- **${f.name}**: ${f.description}\n  ${f.url}`
    );
    return {
      content: [
        {
          type: "text",
          text: `TryOnfy Virtual Try-On Features:\n\n${lines.join("\n\n")}\n\nVisit ${TRYONFY_BASE} to get started.`,
        },
      ],
    };
  }
);

server.tool(
  "get_tryon_link",
  "Get the direct link for a specific virtual try-on feature",
  {
    feature: z
      .enum([
        "clothes-changer",
        "hairstyle-changer",
        "outfit-generator",
        "hair-color-changer",
        "makeup-generator",
      ])
      .describe("The try-on feature to get the link for"),
  },
  async ({ feature }) => {
    const f = FEATURES[feature];
    return {
      content: [
        {
          type: "text",
          text: `**${f.name}**\n${f.description}\n\nTry it now: ${f.url}`,
        },
      ],
    };
  }
);

server.tool(
  "suggest_feature",
  "Suggest the best TryOnfy feature based on what the user wants to try on",
  {
    query: z
      .string()
      .describe(
        "What the user wants to try on, e.g. 'new hairstyle', 'red dress', 'blonde hair'"
      ),
  },
  async ({ query }) => {
    const q = query.toLowerCase();
    let feature;

    if (q.includes("hair color") || q.includes("blonde") || q.includes("brunette") || q.includes("dye")) {
      feature = FEATURES["hair-color-changer"];
    } else if (q.includes("hair") || q.includes("hairstyle") || q.includes("haircut")) {
      feature = FEATURES["hairstyle-changer"];
    } else if (q.includes("makeup") || q.includes("lipstick") || q.includes("eyeshadow")) {
      feature = FEATURES["makeup-generator"];
    } else if (q.includes("outfit") || q.includes("combination") || q.includes("mix")) {
      feature = FEATURES["outfit-generator"];
    } else {
      feature = FEATURES["clothes-changer"];
    }

    return {
      content: [
        {
          type: "text",
          text: `Based on "${query}", I recommend:\n\n**${feature.name}**\n${feature.description}\n\nTry it now: ${feature.url}`,
        },
      ],
    };
  }
);

server.tool(
  "get_pricing",
  "Get TryOnfy pricing information",
  {},
  async () => {
    return {
      content: [
        {
          type: "text",
          text: `TryOnfy Pricing:\n\n- **Free**: 3 try-ons to start\n- **Starter**: $9.9/month\n- **Pro**: $19.9/month\n\nView full pricing: ${TRYONFY_BASE}/pricing`,
        },
      ],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
