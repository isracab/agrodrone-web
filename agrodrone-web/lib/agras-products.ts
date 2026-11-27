import products from "@/data/agras-products.json";
export const agrasProducts = products;
export function formatKitPrice(price: number | null) {
  return price === null
    ? "Consultar precio"
    : new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        maximumFractionDigits: 0,
      }).format(price) + " MXN";
}
