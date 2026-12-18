export const addWorkingDays = (startDate, workingDays) => {
  const result = new Date(startDate);
  let remaining = workingDays;
  while (remaining > 0) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) {
      remaining -= 1;
    }
  }
  return result;
};

export const getEstimatedDeliveryDates = (orderDate, deliveryMethodId = "standard") => {
  const isExpress = deliveryMethodId === "express";
  return {
    start: addWorkingDays(orderDate, isExpress ? 1 : 2),
    end: addWorkingDays(orderDate, isExpress ? 1 : 3),
  };
};

export const formatOrderDate = (dateValue) => {
  if (!dateValue) return "";
  return new Date(dateValue).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const formatEstimatedDelivery = (startValue, endValue) => {
  if (!startValue) return "";
  const start = new Date(startValue);
  const end = endValue ? new Date(endValue) : start;

  const startStr = formatOrderDate(start);
  const endStr = formatOrderDate(end);

  if (startStr === endStr) {
    return startStr;
  }

  if (
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth()
  ) {
    const startShort = start.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    return `${startShort} - ${endStr}`;
  }

  return `${startStr} - ${endStr}`;
};
