import { useEffect, useState } from "react";
import { FiMapPin } from "react-icons/fi";
import api from "../../utils/api.js";

const inputClass =
  "w-full rounded-xl border border-[#2a2a3e] bg-[#13132a] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-purple-500 transition disabled:opacity-50 disabled:cursor-not-allowed";

const labelClass = "block text-xs text-gray-500 mb-1";

const ShippingForm = ({ shippingInfo = {}, onChange }) => {
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [cities, setCities] = useState([]);

  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  const selectedProvinceId = shippingInfo.provinceId || "";
  const selectedDistrictId = shippingInfo.districtId || "";
  const selectedCityId = shippingInfo.cityId || "";

  // Load all provinces on mount
  useEffect(() => {
    let cancelled = false;
    const fetchProvinces = async () => {
      try {
        setLoadingProvinces(true);
        const res = await api.get("/locations/provinces");
        if (!cancelled) {
          setProvinces(res.data?.data || []);
        }
      } catch {
        if (!cancelled) setProvinces([]);
      } finally {
        if (!cancelled) setLoadingProvinces(false);
      }
    };
    fetchProvinces();
    return () => {
      cancelled = true;
    };
  }, []);

  // Load districts whenever selectedProvinceId changes
  useEffect(() => {
    if (!selectedProvinceId) {
      setDistricts([]);
      return;
    }
    let cancelled = false;
    const fetchDistricts = async () => {
      try {
        setLoadingDistricts(true);
        const res = await api.get("/locations/districts", {
          params: { provinceId: selectedProvinceId },
        });
        if (!cancelled) {
          setDistricts(res.data?.data || []);
        }
      } catch {
        if (!cancelled) setDistricts([]);
      } finally {
        if (!cancelled) setLoadingDistricts(false);
      }
    };
    fetchDistricts();
    return () => {
      cancelled = true;
    };
  }, [selectedProvinceId]);

  // Load cities whenever selectedDistrictId changes
  useEffect(() => {
    if (!selectedDistrictId) {
      setCities([]);
      return;
    }
    let cancelled = false;
    const fetchCities = async () => {
      try {
        setLoadingCities(true);
        const res = await api.get("/locations/cities", {
          params: { districtId: selectedDistrictId },
        });
        if (!cancelled) {
          setCities(res.data?.data || []);
        }
      } catch {
        if (!cancelled) setCities([]);
      } finally {
        if (!cancelled) setLoadingCities(false);
      }
    };
    fetchCities();
    return () => {
      cancelled = true;
    };
  }, [selectedDistrictId]);

  const handleChange = (field) => (e) => {
    if (onChange) {
      onChange({ ...shippingInfo, [field]: e.target.value });
    }
  };

  const handleProvinceChange = (e) => {
    const provinceId = e.target.value;
    const matched = provinces.find((p) => String(p._id) === provinceId);
    if (onChange) {
      onChange({
        ...shippingInfo,
        provinceId,
        province: matched?.name?.en || "",
        districtId: "",
        district: "",
        cityId: "",
        city: "",
      });
    }
  };

  const handleDistrictChange = (e) => {
    const districtId = e.target.value;
    const matched = districts.find((d) => String(d._id) === districtId);
    if (onChange) {
      onChange({
        ...shippingInfo,
        districtId,
        district: matched?.name?.en || "",
        cityId: "",
        city: "",
      });
    }
  };

  const handleCityChange = (e) => {
    const cityId = e.target.value;
    const matched = cities.find((c) => String(c._id) === cityId);
    if (onChange) {
      onChange({
        ...shippingInfo,
        cityId,
        city: matched?.name?.en || "",
        postalCode: matched?.postalCode || shippingInfo.postalCode || "",
      });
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
            <label className={labelClass}>
              First Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              placeholder="Sadeepa"
              value={shippingInfo.firstName || ""}
              onChange={handleChange("firstName")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              Last Name <span className="text-red-400">*</span>
            </label>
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
            <label className={labelClass}>
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              placeholder="sadeepa@example.com"
              value={shippingInfo.email || ""}
              onChange={handleChange("email")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              Phone Number <span className="text-red-400">*</span>
            </label>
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
            <label className={labelClass}>
              Street Address <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              placeholder="123, Galle Road"
              value={shippingInfo.streetAddress || ""}
              onChange={handleChange("streetAddress")}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              Apartment, suite, unit etc. (optional)
            </label>
            <input
              type="text"
              placeholder="Apartment 4B"
              value={shippingInfo.apartment || ""}
              onChange={handleChange("apartment")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Row 4: Province + District + City (Dependent Dropdowns) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>
              Province <span className="text-red-400">*</span>
            </label>
            <select
              value={selectedProvinceId}
              onChange={handleProvinceChange}
              disabled={loadingProvinces}
              className={inputClass}
            >
              <option value="" className="bg-[#13132a]">
                {loadingProvinces ? "Loading provinces..." : "Select Province"}
              </option>
              {provinces.map((p) => (
                <option key={p._id} value={p._id} className="bg-[#13132a]">
                  {p.name?.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>
              District <span className="text-red-400">*</span>
            </label>
            <select
              value={selectedDistrictId}
              onChange={handleDistrictChange}
              disabled={!selectedProvinceId || loadingDistricts}
              className={inputClass}
            >
              <option value="" className="bg-[#13132a]">
                {!selectedProvinceId
                  ? "Select Province first"
                  : loadingDistricts
                  ? "Loading districts..."
                  : "Select District"}
              </option>
              {districts.map((d) => (
                <option key={d._id} value={d._id} className="bg-[#13132a]">
                  {d.name?.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>
              City <span className="text-red-400">*</span>
            </label>
            <select
              value={selectedCityId}
              onChange={handleCityChange}
              disabled={!selectedDistrictId || loadingCities}
              className={inputClass}
            >
              <option value="" className="bg-[#13132a]">
                {!selectedDistrictId
                  ? "Select District first"
                  : loadingCities
                  ? "Loading cities..."
                  : "Select City"}
              </option>
              {cities.map((c) => (
                <option key={c._id} value={c._id} className="bg-[#13132a]">
                  {c.name?.en}
                  {c.subName?.en ? ` (${c.subName.en})` : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 5: Postal Code */}
        <div>
          <label className={labelClass}>
            Postal Code <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            placeholder="00300"
            value={shippingInfo.postalCode || ""}
            onChange={handleChange("postalCode")}
            className={inputClass}
          />
        </div>

        {/* Row 6: Delivery Notes */}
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
