export const getProductBadge = (product) => {
  if (!product.isAvailable) {
    return {
      text: "Out of Stock",
      className: "bg-red-500 text-white font-cormorant",
    };
  }

  if (product.labelledPrice && product.labelledPrice > product.price) {
    const discount = Math.round(
      ((product.labelledPrice - product.price) / product.labelledPrice) * 100,
    );

    return {
      text: `${discount}% OFF`,
      className: "bg-[#170970] text-white font-cormorant ",
    };
  }

  if (product.isNewArrival) {
    return {
      text: "NEW",
      className: "bg-[#13964e] text-white font-cormorant",
    };
  }

  return null;
};
