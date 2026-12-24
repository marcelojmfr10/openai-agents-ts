import { tool, type RunContext } from "@openai/agents";
import z from "zod";
import type { StoreContext } from "../context.js";
import { findOrder, saveComplaint } from "../data/store.js";

export const createComplaintTool = tool({
  name: "create_complaint",
  description: `Registra un reclamo sobre un pedido del cliente actual 
  y devuelve el número de caso.`,
  parameters: z.object({
    orderNumber: z.string().describe(""),
    reason: z.enum([
      "damaged_product",
      "wrong_product",
      "not_delivered",
      "other",
    ]),
    details: z.string().describe(""),
  }),
  execute: async (
    { orderNumber, reason, details },
    runContext?: RunContext<StoreContext>,
  ) => {
    const customerId = runContext?.context.customerId ?? "";
    const order = await findOrder(orderNumber);
    if (!order || order.customerId !== customerId)
      return `No encontré el pedido: ${orderNumber} entre los pedidos de este cliente.`;

    const complaint = await saveComplaint({
      customerId,
      orderNumber,
      reason,
      details,
    });

    return {
      complaintId: complaint.id,
      status: complaint.status,
      orderTotal: order.total,
    };
  },
});
