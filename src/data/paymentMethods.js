export const getMaskedCard = (cardNumber = "", fallback = "Not provided") => {
  const digits = cardNumber.replace(/\D/g, "");
  return digits.length >= 4 ? `**** **** **** ${digits.slice(-4)}` : fallback;
};

export const getCardBrand = (cardNumber = "") => {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.startsWith("5") || digits.startsWith("2")) return "MC";
  if (digits.startsWith("3")) return "AMEX";
  return "VISA";
};
