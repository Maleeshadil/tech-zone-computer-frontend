import { FiMapPin } from "react-icons/fi";

const inputClass =
  "w-full rounded-xl border border-[#2a2a3e] bg-[#13132a] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-purple-500 transition";

const labelClass = "block text-xs text-gray-500 mb-1";

const ShippingForm = ({ shippingInfo = {}, onChange }) => {
  const handleChange = (field) => (e) => {
    if (onChange) {
      onChange({ ...shippingInfo, [field]: e.target.value });
    }
  };

  return (
    <div className="rounded-2xl border border-[#1a1a2e] bg-[#0d0d1a] p-6 mb-5">
      <div className="flex items-center gap-2 mb-6">
        <FiMapPin className="text-purple-400" size={18} />
        <h2 className="text-base font-bold text-white">Shipping Information</h2>
      </div>

      <div className="space-y-4">
        {/* Row 1: First + Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>First Name <span className="text-red-400">*</span></label>
            <input
              type="text"
              placeholder="Sadeepa"
              value={shippingInfo.firstName || ""}
              onChange={handleChange("firstName")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Last Name <span className="text-red-400">*</span></label>
            <input
              type="text"
              placeholder="Perera"
              value={shippingInfo.lastName || ""}
              onChange={handleChange("lastName")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Row 2: Email + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Email Address <span className="text-red-400">*</span></label>
            <input
              type="email"
              placeholder="sadeepa@example.com"
              value={shippingInfo.email || ""}
              onChange={handleChange("email")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Phone Number <span className="text-red-400">*</span></label>
            <input
              type="tel"
              placeholder="071 234 5678"
              value={shippingInfo.phone || ""}
              onChange={handleChange("phone")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Row 3: Street + Apartment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Street Address <span className="text-red-400">*</span></label>
            <input
              type="text"
              placeholder="123, Galle Road"
              value={shippingInfo.streetAddress || ""}
              onChange={handleChange("streetAddress")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Apartment, suite, unit etc. (optional)</label>
            <input
              type="text"
              placeholder="Apartment 4B"
              value={shippingInfo.apartment || ""}
              onChange={handleChange("apartment")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Row 4: City + Postal + District */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>City <span className="text-red-400">*</span></label>
            <input
              type="text"
              placeholder="Colombo"
              value={shippingInfo.city || ""}
              onChange={handleChange("city")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Postal Code <span className="text-red-400">*</span></label>
            <input
              type="text"
              placeholder="00300"
              value={shippingInfo.postalCode || ""}
              onChange={handleChange("postalCode")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>District <span className="text-red-400">*</span></label>
            <input
              type="text"
              placeholder="Colombo"
              value={shippingInfo.district || ""}
              onChange={handleChange("district")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Row 5: Delivery Notes */}
        <div>
          <label className={labelClass}>Delivery Notes (optional)</label>
          <textarea
            rows={3}
            placeholder="Leave a note about your delivery..."
            value={shippingInfo.notes || ""}
            onChange={handleChange("notes")}
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>
    </div>
  );
};

export default ShippingForm;
