export const DELIVERY_METHODS = [
  {
    id: "standard",
    label: "Standard Delivery",
    sub: "Delivery within 2-3 working days",
    eta: "2-3 working days",
    price: 490,
  },
  {
    id: "express",
    label: "Express Delivery",
    sub: "Delivery within 1 working day",
    eta: "1 working day",
    price: 990,
  },
];

export const DEFAULT_DELIVERY_METHOD = DELIVERY_METHODS[0];
