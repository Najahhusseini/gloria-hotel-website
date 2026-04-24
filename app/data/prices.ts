// Easy price management for hotel owners
// Just update the numbers below and the website will update automatically

export const roomPrices = {
  single: "Call for price",    // Change to number like 120 for price
  double: "Call for price",    // Example: 180
  twin: "Call for price",      // Example: 180
  triple: "Call for price",    // Example: 220
  family: "Call for price",    // Example: 280
};

// Helper function to format price
export function formatPrice(price: number | string): string {
  if (typeof price === "number") {
    return `$${price}`;
  }
  return price;
}