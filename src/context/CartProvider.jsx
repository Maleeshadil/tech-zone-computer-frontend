import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { CartContext } from "./cartContext.js";

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      try {
        const parsed = JSON.parse(storedCart);
        return parsed.filter((item) => item.id && item.name);
      } catch (e) {
        console.error("Failed to parse cart from localStorage", e);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    if (!product) { toast.error("Invalid product"); return; }
    const productId = product._id || product.id;
    if (!productId) { toast.error("Invalid product ID"); return; }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productId);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === productId
            ? { ...item, qty: item.qty + quantity, selected: true }
            : item
        );
      }
      return [...prevItems, {
        id: productId,
        sku: product.productId || product.sku || "",
        name: product.name || "",
        subtitle: product.description ? product.description.split(".")[0] : (product.subtitle || ""),
        image: product.images?.[0] || product.image || "/images/default-product-01.png",
        brand: product.brand || "",
        category: product.category || "",
        price: product.price,
        oldPrice: product.labelledPrice || product.price,
        qty: quantity,
        stock: product.isAvailable !== undefined ? product.isAvailable : true,
        warranty: "1 Year Warranty",
        shipping: "Free Delivery",
        selected: true,
      }];
    });

    toast.success(`${product.name.split(" ").slice(0, 3).join(" ")} added to cart!`);
  };

  const removeFromCart = (productId) => {
    const itemToRemove = cartItems.find((item) => item.id === productId);
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    if (itemToRemove) {
      toast.success(`${itemToRemove.name.split(" ").slice(0, 3).join(" ")} removed from cart!`);
    }
  };

  const updateCartQty = (productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, qty: quantity } : item
      )
    );
  };

  const clearCart = (options = {}) => {
    const silent = options?.silent === true;
    setCartItems([]);
    if (!silent) {
      toast.success("Cart cleared!");
    }
  };

  const toggleSelectItem = (productId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, selected: item.selected === false }
          : item
      )
    );
  };

  const allSelected =
    cartItems.length > 0 && cartItems.every((item) => item.selected !== false);

  const toggleSelectAll = () => {
    const nextSelected = !allSelected;
    setCartItems((prevItems) =>
      prevItems.map((item) => ({ ...item, selected: nextSelected }))
    );
  };

  const selectedItems = cartItems.filter((item) => item.selected !== false);
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = selectedItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = subtotal > 0 ? 490 : 0;
  const total = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        selectedItems,
        allSelected,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleSelectItem,
        toggleSelectAll,
        cartCount,
        subtotal,
        deliveryFee,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
