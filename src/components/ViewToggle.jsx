import { TbLayoutGrid } from "react-icons/tb";
import { CiCircleList } from "react-icons/ci";

const ViewToggle = ({ view, setView }) => {
  return (
    <div className="flex rounded-xl border border-white/10 bg-[#080f20] p-1 gap-1">
      <button
        type="button"
        aria-label="Grid view"
        onClick={() => setView("grid")}
        className={`rounded-lg p-1.5 sm:p-2 transition-all cursor-pointer ${
          view === "grid"
            ? "bg-gradient-to-r from-[#5b47fb] to-[#2563eb] text-white shadow-[0_0_12px_rgba(91,71,251,0.5)]"
            : "text-slate-400 hover:text-white"
        }`}
      >
        <TbLayoutGrid size={17} />
      </button>

      <button
        type="button"
        aria-label="List view"
        onClick={() => setView("list")}
        className={`rounded-lg p-1.5 sm:p-2 transition-all cursor-pointer ${
          view === "list"
            ? "bg-gradient-to-r from-[#5b47fb] to-[#2563eb] text-white shadow-[0_0_12px_rgba(91,71,251,0.5)]"
            : "text-slate-400 hover:text-white"
        }`}
      >
        <CiCircleList size={17} />
      </button>
    </div>
  );
};

export default ViewToggle;
