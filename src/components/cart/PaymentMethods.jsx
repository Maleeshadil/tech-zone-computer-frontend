import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCcPaypal } from "react-icons/fa";

const methods = [
  {
    id: 1,
    icon: <FaCcVisa size={32} />,
    name: "Visa",
  },
  {
    id: 2,
    icon: <FaCcMastercard size={32} />,
    name: "MasterCard",
  },
  {
    id: 3,
    icon: <FaCcAmex size={32} />,
    name: "Amex",
  },
];

const PaymentMethods = () => {
  return (
    <div>
      <h3 className="font-semibold text-white mb-5">
        Accepted Payment Methods
      </h3>

      <div className="grid grid-cols-4 gap-3">
        {methods.map((method) => (
          <div
            key={method.id}
            className="flex h-9 w-14 items-center justify-center rounded-xl border border-[#173154] bg-[#0D1A33] text-gray-300 transition duration-300 hover:border-purple-500 hover:text-white hover:bg-[#132542]"
          >
            {method.icon}
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs leading-6 text-gray-500">
        We accept all major debit cards, credit cards and secure online
        payments.
      </p>
    </div>
  );
};

export default PaymentMethods;
