import { TbLayoutGrid } from "react-icons/tb";
import { CiCircleList } from "react-icons/ci";

import React from 'react'

const ViewToggle = ({ view, setView }) => {
 return (
   <div className="flex border border-slate-700 rounded-lg overflow-hidden text-[#30394F]">
     <button
       onClick={() => setView("grid")}
       className={`
          p-2
          ${view === "grid" ? "bg-blue-600" : "bg-transparent"}
        `}
     >
       <TbLayoutGrid size={18} />
     </button>

     <button
       onClick={() => setView("list")}
       className={`
          p-2
          ${view === "list" ? "bg-blue-600" : "bg-transparent"}
        `}
     >
       <CiCircleList size={18} />
     </button>
   </div>
 );
};

export default ViewToggle