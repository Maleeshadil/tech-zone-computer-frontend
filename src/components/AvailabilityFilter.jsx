

const AvailabilityFilter = () => {
  return (
    <div className="bg-[#071321] border border-slate-800 rounded-2xl p-5 mb-6">
      <h3 className="font-semibold mb-4 text-[#f5f5f6] font-inter tracking-wider">
        Availability
      </h3>

      <div className="space-y-4">
        <label className="flex justify-between cursor-pointer">
          <div className="flex items-center gap-3">
            <input type="checkbox" defaultChecked className="accent-blue-600" />

            <span className="text-sm text-[#f5f5f6] font-inter">
              In Stock
            </span>
          </div>

          <span className="text-green-500">(36)</span>
        </label>

        <label className="flex justify-between cursor-pointer">
          <div className="flex items-center gap-3">
            <input type="checkbox" className="accent-blue-600" />

            <span className="text-sm text-[#f5f5f6] font-inter">
              Out Of Stock
            </span>
          </div>

          <span className="text-red-500">(12)</span>
        </label>
      </div>
    </div>
  );
};

export default AvailabilityFilter;
