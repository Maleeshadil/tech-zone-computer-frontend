export const productValidation = (productData) => {
  const errors = {};

  if (!productData.name.trim()) {
    errors.name = "Product name is required";
  }

  if (productData.altNames && !Array.isArray(productData.altNames)) {
    errors.altNames = "Alternative names must be an array of strings";
  }

  if (!productData.price) {
    errors.price = "Price is required";
  } else if (isNaN(productData.price) || productData.price <= 0) {
    errors.price = "Price must be a positive number";
  }

  if (!productData.labelledPrice) {
    errors.labelledPrice = "Labelled price is required";
  } else if (
    isNaN(productData.labelledPrice) ||
    productData.labelledPrice <= 0
  ) {
    errors.labelledPrice = "Labelled price must be a positive number";
  }

  if (!productData.description.trim()) {
    errors.description = "Description is required";
  }

  if (!productData.images || productData.images.length === 0) {
    errors.images = "At least one image is required";
  } else if (!Array.isArray(productData.images)) {
    errors.images = "Images must be an array of strings";
  }

  if (!productData.brand.trim()) {
    errors.brand = "Brand is required";
  }

  if (!productData.model.trim()) {
    errors.model = "Model is required";
  }

  if (productData.stock.toString().trim() === "") {
    errors.stock = "Stock is required";
  } else if (isNaN(productData.stock) || productData.stock < 0) {
    errors.stock = "Stock must be a non-negative number";
  }

  if (!productData.category) {
    errors.category = "Category is required";
  }

  if (!productData.isNewArrival) {
    errors.isNewArrival = "New arrival status is required";
  } else if (typeof productData.isNewArrival !== "boolean") {
    errors.isNewArrival = "New arrival status must be a boolean";
  }

  return errors;
};
