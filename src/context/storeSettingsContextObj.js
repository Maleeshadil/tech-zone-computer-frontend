import { createContext } from "react";

export const DEFAULT_PUBLIC_SETTINGS = {
  general: {
    storeName: "TECH ZONE",
    storeTagline: "Your Trusted Computer Store in Sri Lanka",
    storeDescription:
      "TECH ZONE offers a wide range of computers, laptops, components, and accessories at competitive prices with island-wide delivery.",
    storeEmail: "info@techzone.lk",
    storePhone: "+94 77 123 4567",
    storeLogo: "/footer_logo_1.png",
    favicon: "/favicon.png",
  },
  contact: {
    streetAddress: "123 Tech Street, Digital City",
    city: "Colombo",
    district: "Colombo",
    postalCode: "00300",
    supportEmail: "support@techzone.lk",
    salesEmail: "sales@techzone.lk",
    hotline: "+94 77 123 4567",
    whatsapp: "+94 77 123 4567",
    workingHours: "Mon-Sat : 9:00 AM - 6:00 PM",
  },
  shipping: {
    standardEnabled: true,
    standardLabel: "Standard Delivery",
    standardFee: 490,
    standardEta: "2-3 working days",
    expressEnabled: true,
    expressLabel: "Express Delivery",
    expressFee: 990,
    expressEta: "1 working day",
    freeShippingEnabled: false,
    freeShippingThreshold: 50000,
  },
  payment: {
    cardEnabled: true,
    ezcashEnabled: true,
    bankTransferEnabled: true,
    codEnabled: true,
    bankName: "Commercial Bank of Ceylon",
    accountName: "Tech Zone Computer Solutions",
    accountNumber: "100023456789",
    bankBranch: "Colombo Main Branch",
  },
  orders: {
    orderPrefix: "TZ",
    minimumOrderAmount: 0,
    allowOrderCancellation: true,
    returnWindowDays: 7,
    sendOrderConfirmationEmail: true,
  },
  reviews: {
    enableProductReviews: true,
    enableStoreReviews: true,
    requireApproval: true,
    verifiedBuyersOnly: true,
    requestEmailMinDays: 3,
    requestEmailMaxDays: 7,
    allowCustomerEditDelete: true,
  },
};

export const StoreSettingsContext = createContext({
  settings: DEFAULT_PUBLIC_SETTINGS,
  refreshSettings: async () => {},
});
