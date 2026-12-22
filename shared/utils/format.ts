export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function getEffectivePrice(price: number, salePrice?: number | null): number {
  if (salePrice !== null && salePrice !== undefined && salePrice > 0 && salePrice < price) {
    return salePrice;
  }
  return price;
}
