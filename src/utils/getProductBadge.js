export const getProductBadge = (product) => {
  if (!product.isAvailable) {
    return {
      text: "Out of Stock",
      className:
        "bg-rose-500/90 border border-rose-400/50 text-white font-inter tracking-wide",
    };
  }

  if (product.labelledPrice && product.labelledPrice > product.price) {
    const discount = Math.round(
      ((product.labelledPrice - product.price) / product.labelledPrice) * 100,
    );

    return {
      text: `${discount}% OFF`,
      className:
        "bg-gradient-to-r from-[#5b47fb] to-[#2563eb] border border-indigo-400/40 text-white font-inter tracking-wide",
    };
  }

  if (product.isNewArrival) {
    return {
      text: "NEW",
      className:
        "bg-emerald-500/90 border border-emerald-400/40 text-white font-inter tracking-wide",
    };
  }

  return null;
};
