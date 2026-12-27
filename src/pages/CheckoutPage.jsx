import { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import CheckoutStepper from "../components/checkout/CheckoutStepper";
import ShippingForm from "../components/checkout/ShippingForm";
import DeliveryMethod from "../components/checkout/DeliveryMethod";
import PaymentMethod from "../components/checkout/PaymentMethod";
import OrderReview from "../components/checkout/OrderReview";
import OrderComplete from "../components/checkout/OrderComplete";
import OrderSummary from "../components/checkout/OrderSummary";
import CheckoutFeatures from "../components/checkout/CheckoutFeatures";
import {
  DELIVERY_METHODS,
  DEFAULT_DELIVERY_METHOD,
} from "../data/deliveryMethods.js";
import { getMaskedCard, getCardBrand } from "../data/paymentMethods.js";
import { useCart } from "../context/useCart.js";
import { useAuthContext } from "../context/useAuthContext.js";
import { useStoreSettings } from "../context/useStoreSettings.js";
import api from "../utils/api.js";

const REQUIRED_SHIPPING_FIELDS = [
  ["firstName", "First Name"],
  ["lastName", "Last Name"],
  ["email", "Email Address"],
  ["phone", "Phone Number"],
  ["streetAddress", "Street Address"],
  ["province", "Province"],
  ["district", "District"],
  ["city", "City"],
  ["postalCode", "Postal Code"],
];

const CheckoutPage = () => {
  const location = useLocation();
  const buyNowItem = location.state?.buyNowItem || null;
  const { selectedItems, subtotal: cartSubtotal, clearCart } = useCart();
  const { user } = useAuthContext();
  const { settings } = useStoreSettings();

  const checkoutItems = useMemo(
    () => (buyNowItem ? [buyNowItem] : selectedItems),
    [buyNowItem, selectedItems],
  );
  const checkoutSubtotal = buyNowItem
    ? Number(buyNowItem.price || 0) * Number(buyNowItem.qty || 1)
    : cartSubtotal;

  const [step, setStep] = useState(1);
  const [deliveryMethodId, setDeliveryMethodId] = useState(
    DEFAULT_DELIVERY_METHOD.id
  );
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    saveCard: true,
  });
  const [shippingInfo, setShippingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    streetAddress: "",
    apartment: "",
    provinceId: "",
    province: "",
    districtId: "",
    district: "",
    cityId: "",
    city: "",
    postalCode: "",
    notes: "",
  });
  const [placingOrder, setPlacingOrder] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [automaticDiscountInfo, setAutomaticDiscountInfo] = useState({
    totalAutomaticDiscount: 0,
    appliedDiscounts: [],
  });

  useEffect(() => {
    if (!checkoutItems || checkoutItems.length === 0) {
      setAutomaticDiscountInfo({
        totalAutomaticDiscount: 0,
        appliedDiscounts: [],
      });
      return;
    }

    let cancelled = false;
    const evaluateAuto = async () => {
      try {
        const res = await api.post("/automatic-discounts/evaluate", {
          subtotal: checkoutSubtotal,
          items: checkoutItems.map((item) => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            qty: item.qty,
          })),
        });
        if (!cancelled && res.data?.data) {
          setAutomaticDiscountInfo(res.data.data);
        }
      } catch {
        // Ignore evaluation error
      }
    };

    evaluateAuto();
    return () => {
      cancelled = true;
    };
  }, [checkoutItems, checkoutSubtotal]);

  useEffect(() => {
    if (!user) return;
    setShippingInfo((prev) => ({
      ...prev,
      firstName: prev.firstName || user.name || "",
      email: prev.email || user.email || "",
    }));
  }, [user]);

  const shippingCfg = settings?.shipping || {};
  const paymentCfg = settings?.payment || {};

  // Auto-select enabled delivery method if current is disabled
  useEffect(() => {
    const stdEnabled = shippingCfg.standardEnabled !== false;
    const expEnabled = shippingCfg.expressEnabled !== false;
    if (deliveryMethodId === "standard" && !stdEnabled && expEnabled) {
      setDeliveryMethodId("express");
    } else if (deliveryMethodId === "express" && !expEnabled && stdEnabled) {
      setDeliveryMethodId("standard");
    }
  }, [
    deliveryMethodId,
    shippingCfg.standardEnabled,
    shippingCfg.expressEnabled,
  ]);

  // Auto-select enabled payment method if current is disabled
  useEffect(() => {
    const enabledMap = {
      card: paymentCfg.cardEnabled !== false,
      ezcash: paymentCfg.ezcashEnabled !== false,
      bank: paymentCfg.bankTransferEnabled !== false,
      cod: paymentCfg.codEnabled !== false,
    };
    if (!enabledMap[paymentMethod]) {
      const firstEnabled = Object.keys(enabledMap).find((k) => enabledMap[k]);
      if (firstEnabled) setPaymentMethod(firstEnabled);
    }
  }, [
    paymentMethod,
    paymentCfg.cardEnabled,
    paymentCfg.ezcashEnabled,
    paymentCfg.bankTransferEnabled,
    paymentCfg.codEnabled,
  ]);

  const baseDeliveryMethod =
    DELIVERY_METHODS.find((m) => m.id === deliveryMethodId) ||
    DEFAULT_DELIVERY_METHOD;

  const isFreeStandard =
    baseDeliveryMethod.id === "standard" &&
    Boolean(shippingCfg.freeShippingEnabled) &&
    checkoutSubtotal >= Number(shippingCfg.freeShippingThreshold || 0);

  const selectedDeliveryMethod = {
    ...baseDeliveryMethod,
    label:
      baseDeliveryMethod.id === "express"
        ? shippingCfg.expressLabel || baseDeliveryMethod.label
        : shippingCfg.standardLabel || baseDeliveryMethod.label,
    sub:
      baseDeliveryMethod.id === "express"
        ? shippingCfg.expressEta || baseDeliveryMethod.sub
        : shippingCfg.standardEta || baseDeliveryMethod.sub,
    price:
      baseDeliveryMethod.id === "express"
        ? Number(shippingCfg.expressFee ?? baseDeliveryMethod.price)
        : isFreeStandard
        ? 0
        : Number(shippingCfg.standardFee ?? baseDeliveryMethod.price),
  };

  const validateShipping = () => {
    for (const [key, label] of REQUIRED_SHIPPING_FIELDS) {
      if (!String(shippingInfo[key] || "").trim()) {
        toast.error(`Please enter your ${label}`);
        return false;
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.email.trim())) {
      toast.error("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleApplyCoupon = async (code) => {
    const trimmed = String(code || "").trim().toUpperCase();
    if (!trimmed) {
      toast.error("Please enter a coupon code");
      return;
    }
    if (checkoutItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      setValidatingCoupon(true);
      const res = await api.post("/coupons/validate", {
        code: trimmed,
        email: shippingInfo.email,
        items: checkoutItems.map((item) => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty,
        })),
      });
      const couponData = res.data?.data;
      setAppliedCoupon(couponData);
      toast.success(
        `Coupon ${couponData.code} applied! Saved Rs. ${Number(couponData.discountAmount || 0).toLocaleString()}`,
      );
    } catch (error) {
      setAppliedCoupon(null);
      toast.error(
        error.response?.data?.message || "Invalid or expired coupon code.",
      );
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    toast.success("Coupon removed");
  };

  const handleContinueToPayment = () => {
    if (!validateShipping()) return;
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    if (placingOrder) return;
    if (!validateShipping()) {
      setStep(1);
      return;
    }
    if (checkoutItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      setPlacingOrder(true);
      const payload = {
        shippingInfo,
        deliveryMethodId,
        paymentMethod,
        couponCode: appliedCoupon?.code || "",
        paymentSummary:
          paymentMethod === "card"
            ? {
                brand: getCardBrand(cardDetails.cardNumber),
                maskedCard: getMaskedCard(cardDetails.cardNumber, ""),
                cardHolder: cardDetails.cardHolder?.trim() || "",
              }
            : {},
        items: checkoutItems.map((item) => ({
          productId: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          qty: item.qty,
        })),
      };

      const res = await api.post("/orders", payload);
      const createdOrder = res.data.data;

      try {
        const existing = JSON.parse(localStorage.getItem("myOrders") || "[]");
        const nextOrders = [
          createdOrder,
          ...existing.filter((o) => o.orderNumber !== createdOrder.orderNumber),
        ];
        localStorage.setItem("myOrders", JSON.stringify(nextOrders));
      } catch {
        // Ignore storage write errors
      }

      setCompletedOrder(createdOrder);
      if (!buyNowItem) {
        clearCart({ silent: true });
      }
      window.dispatchEvent(new Event("admin-orders-updated"));
      setStep(4);
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast.success(
        createdOrder.emailSent
          ? `Order placed! Confirmation email sent to ${createdOrder.shippingInfo.email}`
          : "Order placed successfully!"
      );
    } catch (error) {
      console.error("Order placement failed:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to place order. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleSummaryBack = () => {
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
  };

  const handleSummaryNext = () => {
    if (step === 1) handleContinueToPayment();
    else if (step === 2) setStep(3);
    else if (step === 3) handlePlaceOrder();
  };

  return (
    <main className="min-h-screen bg-[#050B18] text-white">
      <div className="mx-auto max-w-[1550px] px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
        {/* Title + Breadcrumb */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Checkout</h1>
          <div className="mt-2 flex items-center gap-1 text-sm text-gray-400">
            <span>Home</span>
            <span className="mx-1">›</span>
            <span>Cart</span>
            <span className="mx-1">›</span>
            <span className="text-gray-300">Checkout</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid gap-8 xl:grid-cols-[minmax(0,2.25fr)_380px] items-start">
          {/* Left — scrolls normally */}
          <div className="min-w-0">
            {/* Stepper */}
            <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] px-6 py-6 mb-5">
              <CheckoutStepper currentStep={step} />
            </div>

            {/* Step 1 — Shipping */}
            {step === 1 && (
              <>
                <ShippingForm
                  shippingInfo={shippingInfo}
                  onChange={setShippingInfo}
                />
                <DeliveryMethod
                  selected={deliveryMethodId}
                  onSelect={setDeliveryMethodId}
                  onContinue={handleContinueToPayment}
                  subtotal={checkoutSubtotal}
                />
              </>
            )}

            {/* Step 2 — Payment */}
            {step === 2 && (
              <PaymentMethod
                selected={paymentMethod}
                onSelect={setPaymentMethod}
                cardDetails={cardDetails}
                onCardDetailsChange={setCardDetails}
                onBack={() => setStep(1)}
                onContinue={() => setStep(3)}
              />
            )}

            {/* Step 3 — Review */}
            {step === 3 && (
              <OrderReview
                items={checkoutItems}
                subtotal={checkoutSubtotal}
                shippingInfo={shippingInfo}
                deliveryMethod={selectedDeliveryMethod}
                paymentMethod={paymentMethod}
                cardDetails={cardDetails}
                placingOrder={placingOrder}
                onEditShipping={() => setStep(1)}
                onEditPayment={() => setStep(2)}
                onBack={() => setStep(2)}
                onPlaceOrder={handlePlaceOrder}
              />
            )}

            {/* Step 4 — Complete */}
            {step === 4 && <OrderComplete order={completedOrder} />}

            {/* Features strip — hidden on review + complete steps */}
            {step < 3 && <CheckoutFeatures />}
          </div>

          {/* Right — sticky sidebar */}
          <div className="min-w-0 sticky top-24 self-start">
            <OrderSummary
              step={step}
              items={checkoutItems}
              subtotal={checkoutSubtotal}
              deliveryMethod={selectedDeliveryMethod}
              paymentMethod={paymentMethod}
              cardDetails={cardDetails}
              appliedCoupon={appliedCoupon}
              validatingCoupon={validatingCoupon}
              automaticDiscount={automaticDiscountInfo.totalAutomaticDiscount}
              appliedAutomaticDiscounts={automaticDiscountInfo.appliedDiscounts}
              onApplyCoupon={handleApplyCoupon}
              onRemoveCoupon={handleRemoveCoupon}
              completedOrder={completedOrder}
              placingOrder={placingOrder}
              onBack={handleSummaryBack}
              onNext={handleSummaryNext}
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
