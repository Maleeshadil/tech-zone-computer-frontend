import { FiCheck } from "react-icons/fi";

const steps = [
  { id: 1, label: "Shipping", sub: "Delivery Information" },
  { id: 2, label: "Payment", sub: "Select Payment Method" },
  { id: 3, label: "Review", sub: "Review Your Order" },
  { id: 4, label: "Complete", sub: "Order Completed" },
];

const CheckoutStepper = ({ currentStep = 1 }) => {
  return (
    <div className="flex items-start justify-between w-full mb-8">
      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isDone = step.id < currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div key={step.id} className="flex items-start flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold transition
                  ${isActive ? "border-purple-500 bg-purple-600 text-white"
                    : isDone ? "border-purple-500 bg-purple-600 text-white"
                    : "border-[#2a2a3e] bg-[#13132a] text-gray-500"}`}
              >
                {isDone ? <FiCheck size={16} strokeWidth={3} /> : step.id}
              </div>
              <p className={`mt-2 text-sm font-semibold ${isActive || isDone ? "text-white" : "text-gray-500"}`}>
                {step.label}
              </p>
              <p className="text-xs text-gray-500 mt-0.5 text-center">{step.sub}</p>
            </div>

            {!isLast && (
              <div className="flex-1 mt-5 mx-3">
                <div className={`h-px w-full ${isDone ? "bg-purple-500" : "bg-[#2a2a3e]"}`} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CheckoutStepper;
