const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isPositivePrice(price: unknown): boolean {
  if (price === undefined || price === null || price === "") {
    return false;
  }

  const numericPrice = Number(price);
  return Number.isFinite(numericPrice) && numericPrice > 0;
}
