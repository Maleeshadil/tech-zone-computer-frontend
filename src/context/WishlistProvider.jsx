import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { WishlistContext } from "./wishlistContext.js";

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed)
          ? parsed.filter((item) => item.id && item.name)
          : [];
      } catch (e) {
        console.error("Failed to parse wishlist from localStorage", e);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const isWishlisted = (productId) => {
    if (!productId) return false;
    return wishlistItems.some((item) => item.id === productId);
  };

  const toggleWishlist = (product) => {
    if (!product) {
      toast.error("Invalid product");
      return;
    }
    const productId = product._id || product.id;
    if (!productId) {
      toast.error("Invalid product ID");
      return;
    }

    const shortName = (product.name || "Product")
      .split(" ")
      .slice(0, 3)
      .join(" ");
    const exists = wishlistItems.some((item) => item.id === productId);

    if (exists) {
      setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
      toast.success(`${shortName} removed from wishlist`);
    } else {
      const nextItem = {
        id: productId,
        name: product.name || "",
        image:
          product.images?.[0] ||
          product.image ||
          "/images/default-product-01.png",
        price: product.price,
        labelledPrice: product.labelledPrice || product.price,
        category: product.category || "",
        brand: product.brand || "",
        isAvailable:
          product.isAvailable !== undefined ? product.isAvailable : true,
      };
      setWishlistItems((prev) => [...prev, nextItem]);
      toast.success(`${shortName} added to wishlist!`);
    }
  };

  const removeFromWishlist = (productId) => {
    const itemToRemove = wishlistItems.find((item) => item.id === productId);
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId));
    if (itemToRemove) {
      toast.success(
        `${itemToRemove.name.split(" ").slice(0, 3).join(" ")} removed from wishlist`,
      );
    }
  };

  const clearWishlist = () => {
    setWishlistItems([]);
    toast.success("Wishlist cleared!");
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
