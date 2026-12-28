import { Agent } from "@openai/agents";
import { RECOMMENDED_PROMPT_PREFIX } from "@openai/agents-core/extensions";
import { ORDERS_INSTRUCTIONS } from "../shared/instructions.js";
import { MODEL } from "../config.js";
import { getOrderTool, listMyOrdersTool } from "../tools/orders.js";
import type { StoreContext } from "../context.js";

export const ordersAgent = new Agent<StoreContext>({
  name: "Orders Agent",
  handoffDescription: `Estado de pedidos, fechas de entrega y transportistas`,
  instructions: `${RECOMMENDED_PROMPT_PREFIX}\n${ORDERS_INSTRUCTIONS}`,
  model: MODEL,
  modelSettings: { toolChoice: "required" },
  tools: [getOrderTool, listMyOrdersTool],
});
