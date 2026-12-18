import { FiHeart, FiTrash2 } from "react-icons/fi";
import QuantitySelector from "./QuantitySelector";
import { useCart } from "../../context/useCart.js";

const formatPrice = (price) => `Rs. ${price.toLocaleString()}`;

const CartItem = ({ item }) => {
  const { updateCartQty, removeFromCart, toggleSelectItem } = useCart();
  const quantity = item.qty;
  const total = item.price * quantity;
  const isSelected = item.selected !== false;

  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:grid grid-cols-[auto_2.5fr_1fr_1.2fr_1fr_90px] items-center gap-4 border-b border-[#1a1a2e] px-6 py-5 hover:bg-[#0f0f20] transition">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => toggleSelectItem(item.id)}
          aria-label={`Select ${item.name}`}
          className="h-4 w-4 accent-purple-600 mr-4 cursor-pointer"
        />

        {/* Product */}
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-24 items-center justify-center rounded-xl bg-[#13132a] p-2 flex-shrink-0">
            <img src={item.image} alt={item.name} className="max-h-full object-contain" />
          </div>
          <div>
            <h3 className="font-semibold text-white leading-snug">{(item.name || "").split(" ").slice(0, 3).join(" ")}</h3>
            <p className="text-sm text-gray-400 mt-0.5">{(item.name || "").split(" ").slice(3).join(" ")}</p>
            <p className="mt-2 text-xs font-medium text-green-400">{item.stock ? "In Stock" : "Out of Stock"}</p>
          </div>
        </div>

        {/* Price */}
        <div className="text-sm font-medium text-gray-200">{formatPrice(item.price)}</div>

        {/* Quantity */}
        <QuantitySelector
          quantity={quantity}
          onIncrease={() => updateCartQty(item.id, quantity + 1)}
          onDecrease={() => quantity > 1 && updateCartQty(item.id, quantity - 1)}
        />

        {/* Total */}
        <div className="text-base font-semibold text-purple-400">{formatPrice(total)}</div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-purple-400 transition"><FiHeart size={19} /></button>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-gray-400 hover:text-red-400 transition"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div className="border-b border-[#1a1a2e] p-4 lg:hidden">
        <div className="flex gap-3">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => toggleSelectItem(item.id)}
            aria-label={`Select ${item.name}`}
            className="mt-1 h-4 w-4 accent-purple-600 cursor-pointer"
          />
          <div className="flex-1">
            <div className="flex gap-3">
              <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-xl bg-[#13132a] p-2">
                <img src={item.image} alt={item.name} className="max-h-full object-contain" />
              </div>
              <div>
                <h3 className="font-semibold text-sm leading-snug">{item.name}</h3>
                <p className="mt-1.5 text-xs font-medium text-green-400">In Stock</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Price</span>
                <span>{formatPrice(item.price)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Quantity</span>
                <QuantitySelector
                  quantity={quantity}
                  onIncrease={() => updateCartQty(item.id, quantity + 1)}
                  onDecrease={() => quantity > 1 && updateCartQty(item.id, quantity - 1)}
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Total</span>
                <span className="font-semibold text-purple-400">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-end gap-3 pt-1">
                <button className="p-2 text-gray-400 hover:text-purple-400"><FiHeart size={18} /></button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-gray-400 hover:text-red-400"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartItem;
