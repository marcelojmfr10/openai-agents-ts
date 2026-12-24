import { Agent } from "@openai/agents";
import { ORDERS_INSTRUCTIONS } from "./shared/instructions.js";
import { MODEL } from "../config.js";
import { getOrderTool, listMyOrdersTool } from "../tools/orders.js";
import type { StoreContext } from "../context.js";

export const ordersAgent = new Agent<StoreContext>({
  name: "Orders Agent",
  handoffDescription: `Estado de pedidos, fechas de entrega y transportistas`,
  instructions: ORDERS_INSTRUCTIONS,
  model: MODEL,
  tools: [getOrderTool, listMyOrdersTool],
});
