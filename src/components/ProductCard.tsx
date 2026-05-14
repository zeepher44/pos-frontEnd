// import React from "react";
// import type { Product } from "../types/pos";

// interface Props {
//   product: Product;
//   onAddToCart: (product: Product) => void;
// }

// const ProductCard: React.FC<Props> = ({ product, onAddToCart }) => {
//   return (
//     <div
//       onClick={() => onAddToCart(product)}
//       className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group"
//     >
//       if(product.image)
//       {
//         <div className="text-4xl mb-3 bg-gray-50 h-24 flex items-center justify-center rounded-xl group-hover:bg-blue-50 transition-colors">
//           {product.image}
//         </div>
//       }
//       <h3 className="font-bold text-gray-800">{product.name}</h3>
//       <div className="flex justify-between items-center mt-2">
//         <span className="text-blue-600 font-semibold">
//           {product.price.toLocaleString()} MMK
//         </span>
//         <span className="text-xs text-gray-400">Stock: {product.stock}</span>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;

import React from "react";
import type { Product } from "../types/pos";

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<Props> = ({ product, onAddToCart }) => {
  return (
    <div
      onClick={() => onAddToCart(product)}
      className="bg-white p-3 lg:p-4 rounded-xl lg:rounded-2xl shadow-sm border border-slate-100 hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer group flex flex-col h-full"
    >
      {/* --- Image Section: Mobile မှာ အရွယ်အစားကို လျှော့ချထားသည် --- */}
      {product.image && (
        <div className="text-3xl lg:text-4xl mb-3 bg-slate-50 h-20 lg:h-24 flex items-center justify-center rounded-lg lg:rounded-xl group-hover:bg-blue-50 transition-colors shrink-0">
          {product.image}
        </div>
      )}

      {/* --- Content Section --- */}
      <div className="flex flex-col flex-1">
        <h3 className="font-bold text-slate-800 text-sm lg:text-base leading-tight mb-1 line-clamp-2">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-2 flex flex-col gap-1">
          <span className="text-blue-600 font-black text-xs lg:text-sm">
            {product?.price?.toLocaleString() } Baht
          </span>
          <div className="flex justify-between items-center">
             <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
               product.stock < 5 ? 'bg-rose-50 text-rose-500' : 'bg-slate-50 text-slate-400'
             }`}>
               Stock: {product.stock}
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;