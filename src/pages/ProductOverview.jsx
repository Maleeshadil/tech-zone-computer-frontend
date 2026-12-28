import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useRealtimeEvent } from "../utils/useRealtimeEvent.js";
import { FiHeart, FiShare2, FiShoppingCart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
import { HiMinus, HiPlus } from "react-icons/hi";
import api from "../utils/api";
import toast from "react-hot-toast";
import ThreeDotsAnimation from "../components/ThreeDotsAnimation";
import { getFormattedPrice } from "../utils/price-format";
import { useCart } from "../context/useCart.js";
import { useWishlist } from "../context/useWishlist.js";

const ProductOverview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [productReviews, setProductReviews] = useState({
    reviews: [],
    totalReviews: 0,
    averageRating: 0,
  });
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");

  const fetchProductAndRelated = useCallback(async () => {
    try {
      // Fetch current product
      const productRes = await api.get(`/products/id/${id}`);
      const productData = productRes.data.data;
      setProduct(productData);
      if (productData.images && productData.images.length > 0) {
        setActiveImage((prev) =>
          prev && productData.images.includes(prev)
            ? prev
            : productData.images[0],
        );
      }

      // Fetch all products to find related ones
      const allProductsRes = await api.get("/products");
      const allProducts = allProductsRes.data.data || [];

      const filtered = allProducts.filter(
        (p) => p.category === productData.category && p._id !== productData._id,
      );
      setRelatedProducts(filtered.slice(0, 4));

      try {
        const revRes = await api.get(`/reviews/product/${id}`);
        if (revRes.data?.data) {
          setProductReviews(revRes.data.data);
        }
      } catch {
        setProductReviews({ reviews: [], totalReviews: 0, averageRating: 0 });
      }
    } catch (error) {
      console.error("Failed to fetch product details:", error);
      toast.error("Failed to load product details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    setLoading(true);
    fetchProductAndRelated();
  }, [fetchProductAndRelated]);

  useRealtimeEvent("products:updated", fetchProductAndRelated);
  useRealtimeEvent("reviews:updated", async () => {
    try {
      const revRes = await api.get(`/reviews/product/${id}`);
      if (revRes.data?.data) {
        setProductReviews(revRes.data.data);
      }
    } catch {
      // Ignore
    }
  });

  if (loading) {
    return (
      <div className="bg-[#050B1F] text-white min-h-screen flex justify-center items-center">
        <ThreeDotsAnimation />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#050B1F] text-white min-h-screen flex flex-col justify-center items-center gap-4">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <Link to="/products" className="px-4 py-2 bg-purple-600 rounded-lg">
          Back to Products
        </Link>
      </div>
    );
  }

  const discount =
    product.labelledPrice && product.labelledPrice > product.price
      ? Math.round(((product.labelledPrice - product.price) / product.labelledPrice) * 100)
      : 0;

  const handleDecreaseQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncreaseQty = () => {
    setQuantity(quantity + 1);
  };

  const handleBuyNow = () => {
    if (!product.isAvailable) {
      toast.error("This product is currently out of stock.");
      return;
    }

    navigate("/checkout", {
      state: {
        buyNowItem: {
          id: product._id,
          name: product.name,
          image:
            product.images?.[0] ||
            activeImage ||
            "/images/default-product-01.png",
          price: product.price,
          qty: quantity,
          stock: product.isAvailable,
        },
      },
    });
  };

  const wishlisted = isWishlisted(product._id);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: product.name,
      text: `Check out ${product.name} (${getFormattedPrice(product.price)}) on Tech Zone`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Product link copied to clipboard!");
    } catch {
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(input);
      if (copied) {
        toast.success("Product link copied to clipboard!");
      } else {
        toast.error("Unable to copy product link.");
      }
    }
  };

  return (
    <div className="bg-[#050B1F] text-white min-h-screen">
      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side (Image Gallery) */}
          <div className="bg-[#0A1029] rounded-3xl p-6 border border-purple-500/20">
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#111827] flex items-center justify-center">
              <img
                src={activeImage || "/images/default-product-01.png"}
                alt={product.name}
                className="w-full h-full object-contain p-4"
              />
            </div>

            {product.images && product.images.length > 1 && (
              <div className="flex justify-center-safe gap-4 mt-5 overflow-x-auto pb-2 dark-scrollbar">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-24 h-24 rounded-xl border bg-[#0F172A] overflow-hidden flex-shrink-0 p-2 transition-all  ${
                      activeImage === imgUrl ? "border-purple-500 scale-95" : "border-purple-500/20"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} gallery ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side (Product Details) */}
          <div>
            <span
              className={`text-xs px-3 py-1 rounded-full ${
                product.isAvailable ? "bg-purple-600" : "bg-red-600"
              }`}
            >
              {product.isAvailable ? "In Stock" : "Out of Stock"}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <AiFillStar
                  key={star}
                  className={
                    star <= Math.round(productReviews.averageRating || 0)
                      ? "text-yellow-400"
                      : "text-gray-600"
                  }
                />
              ))}
              <span className="text-gray-400">
                ({productReviews.totalReviews}{" "}
                {productReviews.totalReviews === 1 ? "Review" : "Reviews"})
              </span>
            </div>

            {/* Price */}
            <div className="mt-6">
              <h2 className="text-4xl md:text-5xl font-bold text-purple-400">
                {getFormattedPrice(product.price)}
              </h2>

              {discount > 0 && (
                <div className="flex gap-3 mt-2 items-center">
                  <span className="line-through text-gray-500">
                    {getFormattedPrice(product.labelledPrice)}
                  </span>

                  <span className="bg-red-500 text-xs px-2 py-1 rounded">
                    -{discount}%
                  </span>
                </div>
              )}
            </div>

            <div className="mt-8 border-y border-white/10 py-6">
              <p className="text-gray-300 leading-8 whitespace-pre-line">
                {product.description || "No description available for this product."}
              </p>
            </div>

            {/* Features (Static design matching placeholder) */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[
                "1 Year Warranty",
                "100% Original",
                "Fast Delivery",
                "Secure Payment",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-[#0A1029] rounded-xl p-4 border border-purple-500/20 text-sm font-medium"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <div className="flex items-center justify-between bg-[#0A1029] rounded-xl overflow-hidden border border-purple-500/20">
                <button onClick={handleDecreaseQty} className="px-4 py-4 hover:bg-white/5">
                  <HiMinus />
                </button>

                <span className="px-6 font-semibold">{quantity}</span>

                <button onClick={handleIncreaseQty} className="px-4 py-4 hover:bg-white/5">
                  <HiPlus />
                </button>
              </div>

               <button
                onClick={() => addToCart(product, quantity)}
                className="flex-1 bg-green-500 hover:bg-green-600 rounded-xl py-4 font-semibold flex items-center justify-center gap-2 transition"
              >
                <FiShoppingCart />
                Add To Cart
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!product.isAvailable}
                className={`flex-1 rounded-xl py-4 font-semibold transition ${
                  product.isAvailable
                    ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                    : "bg-blue-600/40 cursor-not-allowed opacity-60"
                }`}
              >
                Buy Now
              </button>
            </div>

            {/* Actions */}
            <div className="flex gap-6 mt-6 text-gray-400">
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-pressed={wishlisted}
                className={`flex items-center gap-2 transition cursor-pointer ${
                  wishlisted ? "text-rose-400 hover:text-rose-300" : "hover:text-white"
                }`}
              >
                {wishlisted ? <FaHeart className="text-rose-500" /> : <FiHeart />}
                {wishlisted ? "Wishlisted" : "Wishlist"}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-2 hover:text-white transition cursor-pointer"
              >
                <FiShare2 />
                Share
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex gap-6 md:gap-10 border-b border-white/10 overflow-x-auto">
          {[
            { id: "overview", label: "Overview" },
            { id: "specifications", label: "Specifications" },
            { id: "reviews", label: "Reviews" },
            { id: "shipping", label: "Shipping & Returns" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-sm md:text-base font-medium transition whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-b-2 border-purple-500 text-purple-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="py-10">
          {activeTab === "overview" && (
            <div className="max-w-3xl">
              <p className="text-gray-300 leading-8">
                {product.description || "No overview details available."}
              </p>
            </div>
          )}

          {activeTab === "specifications" && (
            <div className="max-w-3xl">
              {product.specifications && product.specifications.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specifications.map((spec, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0A1029]/50 border border-purple-500/10 rounded-xl p-4 flex justify-between items-center"
                    >
                      <span className="text-gray-400 text-sm">{spec.name}</span>
                      <span className="text-purple-300 font-semibold text-sm">{spec.value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No specifications listed for this product.</p>
              )}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="max-w-3xl space-y-4">
              {productReviews.reviews.length === 0 ? (
                <p className="text-gray-400 leading-8">
                  There are no approved reviews for this product yet.
                </p>
              ) : (
                productReviews.reviews.map((rev) => {
                  const reviewerName =
                    `${rev.userId?.firstName || ""} ${rev.userId?.lastName || ""}`.trim() ||
                    "Verified Buyer";
                  return (
                    <div
                      key={rev._id}
                      className="rounded-2xl border border-purple-500/20 bg-[#0A1029]/60 p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-white text-sm">
                          {reviewerName}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(rev.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <AiFillStar
                            key={star}
                            className={
                              star <= rev.rating
                                ? "text-yellow-400"
                                : "text-gray-600"
                            }
                          />
                        ))}
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="max-w-2xl text-gray-400 space-y-4 leading-8">
              <p>
                We offer fast and reliable shipping across the country. All orders are processed
                within 1-2 business days.
              </p>
              <p>
                If you are not entirely satisfied with your purchase, we're here to help. You can
                return eligible items within 7 days of delivery.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-20">
          <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((related) => (
              <div
                key={related._id}
                className="bg-[#0A1029] rounded-2xl p-4 border border-purple-500/10 hover:border-purple-500/40 transition flex flex-col justify-between"
              >
                <Link to={`/overview/${related._id}`} className="block group">
                  <div className="aspect-square bg-[#111827] rounded-xl mb-4 overflow-hidden flex items-center justify-center">
                    <img
                      src={related.images[0] || "/images/default-product-01.png"}
                      alt={related.name}
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  <h3 className="font-semibold text-white line-clamp-2 min-h-[3rem]">
                    {related.name}
                  </h3>

                  <p className="text-purple-400 font-bold mt-2">
                    {getFormattedPrice(related.price)}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductOverview;
