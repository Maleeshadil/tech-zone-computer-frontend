import { BsCart3 } from "react-icons/bs";
import { Link } from "react-router-dom";

const ProductListCard = ({ product }) => {
 return (
   <Link to={`/overview/${product._id}`} className="flex flex-col md:flex-row gap-6 bg-[#071321] border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors cursor-pointer">
     <img
       src={product.images[0]}
       alt={product.name}
       className="w-full md:w-52 h-52 object-contain"
     />

     <div className="flex-1">
       <h3 className="text-2xl font-semibold text-white">{product.name}</h3>
       <p className="text-slate-400 mt-2">{product.description}</p>
       <div className="mt-4">
         <span className="text-2xl font-bold text-white">Rs. {product.price}</span>
       </div>
     </div>

     <div className="flex items-center">
       <button 
         onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
         className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex gap-2 items-center transition-colors"
       >
         <BsCart3 size={18} />
         Add To Cart
       </button>
     </div>
   </Link>
 );
};

export default ProductListCard;
