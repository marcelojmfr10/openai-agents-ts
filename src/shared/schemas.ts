import z from "zod";

export const GetOrderParams = z.object({
  orderNumber: z.string().describe(`Número de pedido, por ejemplo: "1042"`),
});

export const SearchProductsParams = z.object({
  text: z
    .string()
    .nullable()
    .describe("Palabras a buscar en el nombre o la descripción"),
  category: z
    .enum(["audio", "accessories", "wearables"])
    .nullable()
    .describe("Categoría del catálogo"),
  maxPrice: z
    .number()
    .positive()
    .nullable()
    .describe("Precio máximo en dólares"),
  inStockOnly: z
    .boolean()
    .describe("True para mostrar solo productos disponibles"),
});

export const CreateComplaintParams = z.object({
  orderNumber: z.string().describe(""),
  reason: z.enum([
    "damaged_product",
    "wrong_product",
    "not_delivered",
    "other",
  ]),
  details: z.string().describe(""),
});
