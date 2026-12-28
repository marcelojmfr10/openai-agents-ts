import { Agent } from "@openai/agents";
import { readPolicies } from "../data/store.js";
import { MODEL } from "../config.js";

const policiesAgent = new Agent({
  name: "Policies Agent",
  instructions: async () => `
  Response preguntas sobre las políticas de la tienda usando solo este documento.
  Si la respuesta no está en el documento, dile.
  ${await readPolicies()}
  `,
  model: MODEL,
});

export const askPoliciesTool = policiesAgent.asTool({
  toolName: "ask_policies",
  toolDescription: `
  Responde dudas sobre envíos, devoluciones y garantías según las políticas oficiales.
  `,
});
