// import React, { useEffect, useState } from "react";
// import CheckoutModal from "../components/CheckOutModel";
// import ConfirmDialog from "../components/Dialog";
// import ProductCard from "../components/ProductCard";
// import { useAuthStore } from "../store/useAuthStore"; // Auth Store
// import { useProductStore } from "../store/useProductStroe";
// import { type CartItem, type PaymentMethod, type Product } from "../types/pos";
// // အကယ်၍ Snackbar အတွက် UI Store ရှိရင် ဒီမှာ import လုပ်ပါ
// // import { useUIStore } from "../store/useUIStore";

// const POSDashboard: React.FC = () => {
//   // ✅ Props အစား Store ကနေ တိုက်ရိုက်ယူသုံးခြင်း
//   const { user } = useAuthStore();
//   const { products, categories, loading, fetchProducts, fetchCategories } =
//     useProductStore();
//   const [activeCategoryId, setActiveCategorId] = useState<number>(0);
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [discount, setDiscount] = useState<number>(0);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [itemToRemove, setItemToRemove] = useState<number | null>(null);
//   const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
//   const [isMobileCartOpen, setIsMobileCartOpen] = useState(false); // Mobile အတွက် state အသစ်
//   const taxRate = 0.05;
//   // const categories = ["All", "Coffee", "Bakery", "Tea"];

//   useEffect(() => {
//     fetchCategories();
//     fetchProducts();
//   }, []);
//   // Filter Logic
//   const filteredProducts = products.filter((p) => {
//     if (activeCategoryId === 0) return true; // 0 ဆိုရင် အကုန်ပြမယ်
//     return p.categoryId === activeCategoryId;
//   });

//   // ✅ Cart Logic (ဒီ logic ကို နောက်ပိုင်း Cart Store ထဲရွှေ့ရင် ပိုကောင်းပါတယ်)
//   const handleAddToCart = (product: Product) => {
//     setCart((prevCart) => {
//       const isExist = prevCart.find((item) => item.id === product.id);
//       if (isExist) {
//         return prevCart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }
//       return [...prevCart, { ...product, quantity: 1 }];
//     });
//   };

//   const handleFinalConfirm = (method: PaymentMethod, received: number) => {
//     // API Call လုပ်မည့်နေရာ
//     setCart([]);
//     setIsCheckoutOpen(false);
//     // showMsg("အရောင်းအောင်မြင်ပါသည်", "success");
//     alert("အရောင်းအောင်မြင်ပါသည်။");
//   };

//   const updateQuantity = (id: number, delta: number) => {
//     const item = cart.find((i) => i.id === id);
//     if (item && item.quantity === 1 && delta === -1) {
//       setItemToRemove(id);
//       setShowConfirm(true);
//       return;
//     }
//     setCart((prevCart) =>
//       prevCart
//         .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
//         .filter((i) => i.id !== id || i.quantity > 0)
//     );
//   };

//   const confirmRemove = () => {
//     if (itemToRemove !== null) {
//       setCart(cart.filter((item) => item.id !== itemToRemove));
//       setShowConfirm(false);
//       setItemToRemove(null);
//     }
//   };

//   const subtotal = cart.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );
//   const taxAmount = (subtotal - discount) * taxRate;
//   const total = subtotal - discount + taxAmount;
//   if (loading)
//     return (
//       <div className="flex-1 flex items-center justify-center font-bold">
//         ပစ္စည်းများတင်နေသည်...
//       </div>
//     );
//   if (!loading && products.length === 0) {
//     return (
//       <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
//         <p className="font-bold text-xl">ပစ္စည်းစာရင်း မရှိသေးပါ</p>
//         <button
//           onClick={() => fetchProducts()}
//           className="mt-4 text-blue-500 underline"
//         >
//           ပြန်ကြိုးစားကြည့်ရန်
//         </button>
//       </div>
//     );
//   }
//   return (
//     <>
//       {/* Top Header - UI ပိုသန့်အောင် ပြင်ထားသည် */}
//       <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm">
//         <h1 className="text-xl font-bold text-slate-800 tracking-tight">
//           Sale Counter
//         </h1>
//         <div className="flex items-center gap-3">
//           <div className="text-right">
//             <p className="text-sm font-bold text-slate-700 leading-none">
//               {user?.name}
//             </p>
//             <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">
//               {user?.role}
//             </p>
//           </div>
//           <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
//             {user?.name?.charAt(0)}
//           </div>
//         </div>
//       </header>

//       <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-slate-50">
//         {/* Left: Product Selection */}
//         <div className="flex-1 flex flex-col overflow-hidden p-4 lg:p-6">
//           {/* Categories Selector */}
//           <div className="flex gap-2 overflow-x-auto pb-6 no-scrollbar">
//             {categories.map((cat) => (
//               <button
//                 key={cat.id}
//                 onClick={() => setActiveCategorId(cat.id)}
//                 className={`px-8 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${
//                   activeCategoryId === cat.id
//                     ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
//                     : "bg-white text-slate-500 hover:bg-slate-100 shadow-sm"
//                 }`}
//               >
//                 {cat.name}
//               </button>
//             ))}
//           </div>

//           {/* Product Grid */}
//           <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
//             <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
//               {filteredProducts.map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   product={product}
//                   onAddToCart={handleAddToCart}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Right: Cart Panel */}
//         <div className="w-full lg:w-96 xl:w-md bg-white border-l shadow-2xl flex flex-col h-full z-10">
//           <div className="p-6 flex-1 flex flex-col overflow-hidden">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-black text-slate-800">
//                 Current Order
//               </h2>
//               <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-500">
//                 {cart.length} Items
//               </span>
//             </div>

//             {/* Cart Items List */}
//             <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
//               {cart.length === 0 ? (
//                 <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-60">
//                   <svg
//                     className="w-16 h-16 mb-4"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
//                     />
//                   </svg>
//                   <p className="font-bold">ခြင်းတောင်းထဲမှာ ဘာမှမရှိသေးပါ</p>
//                 </div>
//               ) : (
//                 cart.map((item) => (
//                   <div
//                     key={item.id}
//                     className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100"
//                   >
//                     <div className="flex-1">
//                       <p className="font-bold text-slate-800 text-sm">
//                         {item.name}
//                       </p>
//                       <p className="text-blue-600 font-black text-sm">
//                         {(item.price * item.quantity).toLocaleString()} MMK
//                       </p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <button
//                         onClick={() => updateQuantity(item.id, -1)}
//                         className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-50 shadow-sm"
//                       >
//                         -
//                       </button>
//                       <span className="font-bold text-slate-700 w-4 text-center">
//                         {item.quantity}
//                       </span>
//                       <button
//                         onClick={() => updateQuantity(item.id, 1)}
//                         className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold hover:bg-blue-700 shadow-md shadow-blue-200"
//                       >
//                         +
//                       </button>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>

//             {/* Summary Section */}
//             <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
//               <div className="flex justify-between text-sm font-medium text-slate-500">
//                 <span>Subtotal</span>
//                 <span>{subtotal.toLocaleString()} MMK</span>
//               </div>
//               <div className="flex justify-between items-center text-sm font-medium text-rose-500">
//                 <span>Discount</span>
//                 <div className="relative">
//                   <input
//                     type="number"
//                     value={discount}
//                     onChange={(e) => setDiscount(Number(e.target.value))}
//                     className="w-24 bg-rose-50 border-none rounded-xl px-3 py-1 text-right font-bold focus:ring-2 focus:ring-rose-200 outline-none"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-between text-sm font-medium text-slate-500">
//                 <span>Tax (5%)</span>
//                 <span>{taxAmount.toLocaleString()} MMK</span>
//               </div>
//               <div className="flex justify-between text-2xl font-black text-slate-900 pt-4">
//                 <span>Total</span>
//                 <span className="text-blue-600">
//                   {total.toLocaleString()} MMK
//                 </span>
//               </div>

//               <button
//                 onClick={() => setIsCheckoutOpen(true)}
//                 disabled={cart.length === 0}
//                 className="w-full mt-4 bg-slate-900 text-white py-5 rounded-4xl font-bold text-lg hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 transition-all shadow-xl active:scale-[0.98]"
//               >
//                 Checkout Now
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <CheckoutModal
//         isOpen={isCheckoutOpen}
//         totalAmount={total}
//         onClose={() => setIsCheckoutOpen(false)}
//         onConfirm={handleFinalConfirm}
//       />

//       <ConfirmDialog
//         isOpen={showConfirm}
//         title="ဖယ်ထုတ်မှာ သေချာလား?"
//         message="ရွေးချယ်ထားတဲ့ ပစ္စည်းကို ခြင်းတောင်းထဲကနေ ဖယ်ထုတ်ဖို့ သေချာပါသလားခင်ဗျာ။"
//         onConfirm={confirmRemove}
//         onCancel={() => setShowConfirm(false)}
//       />
//     </>
//   );
// };

// export default POSDashboard;

import React, { useEffect, useState } from "react";
import CheckoutModal from "../components/CheckOutModel";
import ConfirmDialog from "../components/Dialog";
import ProductCard from "../components/ProductCard";
import { useAuthStore } from "../store/useAuthStore";
import { useProductStore } from "../store/useProductStroe";
import { type CartItem, type PaymentMethod, type Product } from "../types/pos";

const POSDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { products, categories, loading, fetchProducts, fetchCategories } =
    useProductStore();
  const [activeCategoryId, setActiveCategorId] = useState<number>(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState<number>(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [itemToRemove, setItemToRemove] = useState<number | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // ✅ Responsive အတွက် State အသစ်
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  const taxRate = 0.05;

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) => {
    if (activeCategoryId === 0) return true;
    return p.categoryId === activeCategoryId;
  });

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const isExist = prevCart.find((item) => item.id === product.id);
      if (isExist) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleFinalConfirm = (method: PaymentMethod, received: number) => {
    setCart([]);
    setIsCheckoutOpen(false);
    alert("အရောင်းအောင်မြင်ပါသည်။");
  };

  const updateQuantity = (id: number, delta: number) => {
    const item = cart.find((i) => i.id === id);
    if (item && item.quantity === 1 && delta === -1) {
      setItemToRemove(id);
      setShowConfirm(true);
      return;
    }
    setCart((prevCart) =>
      prevCart
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.id !== id || i.quantity > 0)
    );
  };

  const confirmRemove = () => {
    if (itemToRemove !== null) {
      setCart(cart.filter((item) => item.id !== itemToRemove));
      setShowConfirm(false);
      setItemToRemove(null);
    }
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const taxAmount = (subtotal - discount) * taxRate;
  const total = subtotal - discount + taxAmount;

  if (loading)
    return (
      <div className="flex-1 flex items-center justify-center font-bold">
        ပစ္စည်းများတင်နေသည်...
      </div>
    );

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      {/* --- Header: Responsive padding & text size --- */}
      <header className="h-16 bg-white border-b flex items-center justify-between px-4 lg:px-8 shadow-sm shrink-0">
        <h1 className="text-lg lg:text-xl font-bold text-slate-800 tracking-tight">
          Sale Counter
        </h1>
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-700 leading-none">
              {user?.name}
            </p>
            <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">
              {user?.role}
            </p>
          </div>
          <div className="w-9 h-9 lg:w-10 lg:h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
            {user?.name?.charAt(0)}
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* --- Left: Product Selection --- */}
        <div className="flex-1 min-w-0 flex flex-col overflow-hidden p-4 lg:p-6">
          <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar shrink-0">
            {categories.map((cat, index) => (
              <button
                key={cat.id || `cat-${index}`}
                onClick={() => setActiveCategorId(cat.id)}
                className={`px-6 py-2.5 lg:px-8 lg:py-3 rounded-xl lg:rounded-2xl font-bold transition-all whitespace-nowrap text-sm lg:text-base ${
                  activeCategoryId === cat.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-white text-slate-500 hover:bg-slate-100 shadow-sm"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
            {/* Grid ညှိထားသည်: Mobile (2 cols), Tablet (3 cols), Desktop (4 cols) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-6 pb-20 lg:pb-0">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id || `product-${index}`}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        </div>

        {/* --- Right: Cart Panel (Responsive Drawer) --- */}
        <div
          className={`
          fixed inset-0 z-40 lg:relative lg:inset-auto lg:z-0 m-1.5
          ${isMobileCartOpen ? "flex" : "hidden lg:flex"} 
          transition-all duration-300 lg:w-95 xl:w-105 shrink-0
        `}
        >
          {/* Mobile Overlay */}
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileCartOpen(false)}
          />

          <aside className="absolute right-0 top-0 bottom-0 w-[85%] sm:w-95 lg:w-96 xl:w-md bg-white border-l shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
            <div className="p-4 lg:p-6 flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-6 shrink-0">
                <h2 className="text-lg lg:text-xl font-black text-slate-800">
                  Current Order
                </h2>
                <button
                  onClick={() => setIsMobileCartOpen(false)}
                  className="lg:hidden p-2 text-slate-400"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-60">
                    <p className="font-bold">ခြင်းတောင်းထဲမှာ ဘာမှမရှိသေးပါ</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center bg-slate-50 p-3 lg:p-4 rounded-xl lg:rounded-2xl border border-slate-100"
                    >
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="font-bold text-slate-800 text-xs lg:text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-blue-600 font-black text-xs lg:text-sm">
                          {(item.price * item.quantity).toLocaleString()} MMK
                        </p>
                      </div>
                      <div className="flex items-center gap-2 lg:gap-3 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-600"
                        >
                          -
                        </button>
                        <span className="font-bold text-slate-700 text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Summary Section */}
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 shrink-0">
                <div className="flex justify-between text-xs lg:text-sm font-medium text-slate-500">
                  <span>Subtotal</span>
                  <span>{subtotal.toLocaleString()} MMK</span>
                </div>
                <div className="flex justify-between items-center text-xs lg:text-sm font-medium text-rose-500">
                  <span>Discount</span>
                  <input
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                    className="w-20 bg-rose-50 border-none rounded-lg px-2 py-1 text-right font-bold outline-none"
                  />
                </div>
                <div className="flex justify-between text-lg lg:text-xl font-black text-slate-900 pt-2">
                  <span>Total</span>
                  <span className="text-blue-600">
                    {total.toLocaleString()} MMK
                  </span>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  disabled={cart.length === 0}
                  className="w-full mt-2 bg-slate-900 text-white py-4 rounded-2xl font-bold text-base lg:text-lg active:scale-[0.98] disabled:bg-slate-100"
                >
                  Checkout Now
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* --- Mobile Floating Cart Button: ခြင်းတောင်းထဲမှာ ပစ္စည်းရှိမှ ပေါ်လာမည် --- */}
      {cart.length > 0 && (
        <button
          onClick={() => setIsMobileCartOpen(true)}
          className="lg:hidden fixed bottom-6 right-6 z-30 bg-blue-600 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300"
        >
          <span className="font-bold text-lg">🛒 {cart.length}</span>
          <div className="h-6 w-px bg-white/30" />
          <span className="font-bold">{total.toLocaleString()} MMK</span>
        </button>
      )}

      {/* Modals & Dialogs (Logic unchanged) */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        totalAmount={total}
        onClose={() => setIsCheckoutOpen(false)}
        onConfirm={handleFinalConfirm}
      />
      <ConfirmDialog
        isOpen={showConfirm}
        title="ဖယ်ထုတ်မှာ သေချာလား?"
        message="ရွေးချယ်ထားတဲ့ ပစ္စည်းကို ဖယ်ထုတ်ဖို့ သေချာပါသလား?"
        onConfirm={confirmRemove}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
};

export default POSDashboard;
