import { Agent, type AgentInputItem, run, user } from "@openai/agents";
import { MODEL } from "./config.js";
import * as readline from "node:readline/promises";

if (!process.env.OPENAI_API_KEY) {
  throw new Error(`Falta el OPENAI_API_KEY`);
}

const agent = new Agent({
  name: "Store Assistant",
  instructions: `Eres el asistente de soporte de una tienda online. 
  Responde en español en dos o tres frases con un tono cercano.
  Sí no sabes algo, lo dices: nunca inventes datos.`,
  model: MODEL,
  modelSettings: {
    text: { verbosity: "low" },
    // reasoning: { effort: "low" },
    // maxTokens: 300,
  },
});

const terminal = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let history: AgentInputItem[] = [];

while (true) {
  const message = (await terminal.question("Tú: ")).trim();
  if (!message) continue;
  if (message === "salir") break;

  const result = await run(agent, [...history, user(message)]);
  history = result.history;
  console.log(JSON.stringify(history, null, 2));
  console.log(
    `Tokens de entrada de este turno: ${result.state.usage.inputTokens}`,
  );

  console.log(`Asistente: ${result.finalOutput}\n`);
}

terminal.close();
