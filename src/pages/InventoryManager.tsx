// import { useEffect, useState } from "react";
// import { useProductStore } from "../store/useProductStroe";

// const InventoryManager = () => {
//   const { products, categories, deleteProduct } = useProductStore();
//   const [activeTab, setActiveTab] = useState<"products" | "categories">("products");
//   const [editingItem, setEditingItem] = useState<any>(null);
//   const [searchTerm, setSearchTerm] = useState("");

//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const filteredCategories = categories.filter(
//     (c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()) && c.id !== 0
//   );

//   return (
//     <div className="p-8 bg-[#F8FAFC] min-h-screen text-slate-900">
//       <div className="max-w-7xl mx-auto">
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
//           <div>
//             <h1 className="text-4xl font-black tracking-tight text-slate-900">
//               Inventory <span className="text-indigo-600">Hub</span>
//             </h1>
//             <p className="text-slate-500 mt-1 font-medium">Manage your stocks and categories with ease.</p>

//             {/* Tab Switcher */}
//             <div className="flex gap-2 mt-6 bg-slate-200/50 p-1.5 rounded-2xl w-fit border border-slate-200">
//               <button
//                 onClick={() => { setActiveTab("products"); setEditingItem(null); }}
//                 className={`px-8 py-2.5 rounded-xl font-bold transition-all duration-200 ${
//                   activeTab === "products" ? "bg-white text-indigo-600 shadow-md scale-105" : "text-slate-500 hover:text-slate-700"
//                 }`}
//               >
//                 Products
//               </button>
//               <button
//                 onClick={() => { setActiveTab("categories"); setEditingItem(null); }}
//                 className={`px-8 py-2.5 rounded-xl font-bold transition-all duration-200 ${
//                   activeTab === "categories" ? "bg-white text-indigo-600 shadow-md scale-105" : "text-slate-500 hover:text-slate-700"
//                 }`}
//               >
//                 Categories
//               </button>
//             </div>
//           </div>

//           {/* Search Box */}
//           <div className="relative w-full md:w-96 group">
//             <input
//               type="text"
//               placeholder={`Search ${activeTab}...`}
//               className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <span className="absolute left-4 top-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors text-xl">🔍</span>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
//           {/* --- TABLE SECTION (Spans 8 cols) --- */}
//           <div className="lg:col-span-8 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
//             {activeTab === "products" ? (
//               <ProductTable
//                 data={filteredProducts}
//                 categories={categories}
//                 onEdit={setEditingItem}
//                 onDelete={(id: number) => window.confirm("Are you sure?") && deleteProduct(id)}
//               />
//             ) : (
//               <CategoryTable data={filteredCategories} onEdit={setEditingItem} />
//             )}
//           </div>

//           {/* --- FORM SECTION (Spans 4 cols) --- */}
//           <div className="lg:col-span-4 h-fit sticky top-8">
//             {activeTab === "products" ? (
//               <ProductForm
//                 editingItem={editingItem}
//                 categories={categories}
//                 onCancel={() => setEditingItem(null)}
//               />
//             ) : (
//               <CategoryForm
//                 editingItem={editingItem}
//                 onCancel={() => setEditingItem(null)}
//               />
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InventoryManager;

// /** 1. Product Table (Clean & Spaced) **/
// const ProductTable = ({ data, categories, onEdit, onDelete }: any) => (
//   <div className="overflow-x-auto">
//     <table className="w-full text-left border-collapse">
//       <thead>
//         <tr className="bg-slate-50/50 border-b border-slate-100">
//           <th className="px-8 py-6 text-slate-400 text-xs uppercase font-black tracking-widest">Product Info</th>
//           <th className="px-8 py-6 text-slate-400 text-xs uppercase font-black tracking-widest">Price</th>
//           <th className="px-8 py-6 text-right text-slate-400 text-xs uppercase font-black tracking-widest">Manage</th>
//         </tr>
//       </thead>
//       <tbody className="divide-y divide-slate-50">
//         {data.map((p: any) => (
//           <tr key={p.id} className="hover:bg-slate-50/80 transition-colors group">
//             <td className="px-8 py-6">
//               <p className="font-bold text-slate-800 text-lg">{p.name}</p>
//               <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md font-bold mt-1 inline-block">
//                 {categories.find((c: any) => c.id === p.categoryId)?.name || "General"}
//               </span>
//             </td>
//             <td className="px-8 py-6 font-black text-slate-600 text-md">
//               {p.price.toLocaleString()} <span className="text-[10px] text-slate-400">MMK</span>
//             </td>
//             <td className="px-8 py-6 text-right">
//               <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
//                 <button onClick={() => onEdit(p)} className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">✏️</button>
//                 <button onClick={() => onDelete(p.id)} className="p-2 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all">🗑️</button>
//               </div>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   </div>
// );

// /** 2. Category Table **/
// const CategoryTable = ({ data, onEdit }: any) => (
//   <div className="overflow-x-auto">
//     <table className="w-full text-left">
//       <thead>
//         <tr className="bg-slate-50/50 border-b border-slate-100">
//           <th className="px-8 py-6 text-slate-400 text-xs uppercase font-black tracking-widest">Category Name</th>
//           <th className="px-8 py-6 text-right text-slate-400 text-xs uppercase font-black tracking-widest">Manage</th>
//         </tr>
//       </thead>
//       <tbody className="divide-y divide-slate-50">
//         {data.map((c: any) => (
//           <tr key={c.id} className="hover:bg-slate-50/80 transition-colors group">
//             <td className="px-8 py-6 font-bold text-slate-800 text-lg">{c.name}</td>
//             <td className="px-8 py-6 text-right">
//               <button onClick={() => onEdit(c)} className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all opacity-0 group-hover:opacity-100">
//                 Edit Category
//               </button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   </div>
// );

// /** 3. Product Form (Professional Look) **/
// const ProductForm = ({ editingItem, categories, onCancel }: any) => {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState(0);
//   const [catId, setCatId] = useState(0);

//   useEffect(() => {
//     if (editingItem) {
//       setName(editingItem.name);
//       setPrice(editingItem.price);
//       setCatId(editingItem.categoryId);
//     } else {
//       setName(""); setPrice(0); setCatId(categories[1]?.id || 0);
//     }
//   }, [editingItem, categories]);

//   return (
//     <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-indigo-50 ring-1 ring-indigo-100/20">
//       <h2 className="text-2xl font-black mb-8 text-slate-800">
//         {editingItem ? "Update" : "Add"} <span className="text-indigo-600">Product</span>
//       </h2>
//       <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
//         <div className="space-y-2">
//           <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Product Name</label>
//           <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Cappuccino" className="w-full p-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium" />
//         </div>
//         <div className="space-y-2">
//           <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Price (MMK)</label>
//           <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full p-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-bold" />
//         </div>
//         <div className="space-y-2">
//           <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Select Category</label>
//           <select value={catId} onChange={(e) => setCatId(Number(e.target.value))} className="w-full p-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-bold appearance-none cursor-pointer">
//             {categories.filter((c: any) => c.id !== 0).map((c: any) => (
//               <option key={c.id} value={c.id}>{c.name}</option>
//             ))}
//           </select>
//         </div>
//         <div className="pt-4 flex flex-col gap-3">
//           <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all hover:scale-[1.02] active:scale-95">
//             {editingItem ? "Save Changes" : "Add to Inventory"}
//           </button>
//           {editingItem && (
//             <button onClick={onCancel} className="w-full py-2 text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase text-xs tracking-widest">
//               Cancel Edition
//             </button>
//           )}
//         </div>
//       </form>
//     </div>
//   );
// };

// /** 4. Category Form **/
// const CategoryForm = ({ editingItem, onCancel }: any) => {
//   const [name, setName] = useState("");
//   useEffect(() => { setName(editingItem ? editingItem.name : ""); }, [editingItem]);

//   return (
//     <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-indigo-50">
//       <h2 className="text-2xl font-black mb-8 text-slate-800">
//         {editingItem ? "Edit" : "New"} <span className="text-indigo-600">Category</span>
//       </h2>
//       <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
//         <div className="space-y-2">
//           <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Category Name</label>
//           <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Hot Coffee" className="w-full p-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium" />
//         </div>
//         <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all hover:scale-[1.02]">
//           {editingItem ? "Update Category" : "Create Category"}
//         </button>
//         {editingItem && <button onClick={onCancel} className="w-full py-2 text-slate-400 font-bold uppercase text-xs tracking-widest">Cancel</button>}
//       </form>
//     </div>
//   );
// };

import { useEffect, useState } from "react";
import { useProductStore } from "../store/useProductStroe";
import { useUIStore } from "../store/useUIStore";

const InventoryManager = () => {
  const {
    products,
    categories,
    removeProduct,
    fetchProducts,
    fetchCategories,
  } = useProductStore();
  const [activeTab, setActiveTab] = useState<"products" | "categories">(
    "products"
  );
  const { showMsg } = useUIStore();
  const [editingItem, setEditingItem] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Product Filter ကို ဒီလိုပြင်ပါ
  const filteredProducts = products.filter((p) => {
    const nameMatch = p.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const skuMatch = p.sku?.toLowerCase().includes(searchTerm.toLowerCase());
    return nameMatch || skuMatch;
  });

  // 2. Category Filter ကို ဒီလိုပြင်ပါ
  const filteredCategories = categories.filter(
    (c) =>
      c.name?.toLowerCase().includes(searchTerm.toLowerCase()) && c.id !== 0
  );
  const handleDelete = async (id: any) => {
    await removeProduct(id);
    showMsg(`The product ${id} is succcessuflly delete`);
  };

  // 👇 ဒီ useEffect ကို ထည့်ပေးရပါမယ်
  useEffect(() => {
    // data တွေ မရှိသေးရင် API ကနေ လှမ်းယူမယ်
    if (products.length === 0) {
      fetchProducts();
    }
    if (categories.length === 0) {
      fetchCategories();
    }
  }, []); // [] ဆိုတာက component စတက်တက်ချင်း တစ်ကြိမ်ပဲ အလုပ်လုပ်မှာပါ

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              Inventory
            </h1>
            <p className="text-slate-500 mt-1 text-sm font-medium">
              Manage your products, stock levels, and categories.
            </p>

            <div className="flex gap-2 mt-6 bg-slate-200/60 p-1.5 rounded-2xl w-fit border border-slate-200">
              <button
                onClick={() => {
                  setActiveTab("products");
                  setEditingItem(null);
                }}
                className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                  activeTab === "products"
                    ? "bg-white text-indigo-600 shadow-md ring-1 ring-black/5"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Products
              </button>
              <button
                onClick={() => {
                  setActiveTab("categories");
                  setEditingItem(null);
                }}
                className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                  activeTab === "categories"
                    ? "bg-white text-indigo-600 shadow-md ring-1 ring-black/5"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Categories
              </button>
            </div>
          </div>

          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder={`Search by name or barcode...`}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-none shadow-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-slate-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute left-4 top-4 text-xl opacity-40">🔍</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* --- TABLE SECTION --- */}
          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
            <div className="max-h-[70vh] overflow-y-auto hide-scrollbar relative">
              {activeTab === "products" ? (
                <ProductTable
                  data={filteredProducts}
                  categories={categories}
                  onEdit={setEditingItem}
                  onDelete={handleDelete}
                />
              ) : (
                <CategoryTable
                  data={filteredCategories}
                  onEdit={setEditingItem}
                />
              )}
            </div>
          </div>

          {/* --- FORM SECTION --- */}
          <div className="h-fit sticky top-8">
            {activeTab === "products" ? (
              <ProductForm
                editingItem={editingItem}
                categories={categories}
                onCancel={() => setEditingItem(null)}
              />
            ) : (
              <CategoryForm
                editingItem={editingItem}
                onCancel={() => setEditingItem(null)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryManager;

/** 1. Product Table Component **/
const ProductTable = ({ data, categories, onEdit, onDelete }: any) => (
  <div className="relative">
    //overflow-x-auto
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-slate-50/50 border-b border-slate-100">
          <th className="sticky top-0 z-30 bg-slate-50 p-6 text-xs uppercase tracking-widest font-black text-slate-400">
            Item Details
          </th>
          <th className="sticky top-0 z-30 bg-slate-50 p-6 text-xs uppercase tracking-widest font-black text-slate-400">
            Stock
          </th>
          <th className="sticky top-0 z-30 bg-slate-50 p-6 text-xs uppercase tracking-widest font-black text-slate-400">
            Price
          </th>
          <th className="sticky top-0 z-30 bg-slate-50 p-6 text-right text-xs uppercase tracking-widest font-black text-slate-400">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-50">
        {data.map((p: any) => (
          <tr
            key={p.id}
            className="group hover:bg-indigo-50/30 transition-colors"
          >
            <td className="p-6">
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 text-lg">
                  {p.name}
                </span>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-tighter">
                  SKU: {p.sku || "N/A"}
                </span>
                <span className="inline-block mt-1 text-[10px] font-bold text-indigo-500 uppercase bg-indigo-50 px-2 py-0.5 rounded w-fit">
                  {categories.find((c: any) => c.id === p.categoryId)?.name ||
                    "Uncategorized"}
                </span>
              </div>
            </td>
            <td className="p-6">
              <div className="flex flex-col">
                <span
                  className={`text-lg font-black ${
                    p.stock <= 5 ? "text-rose-500" : "text-emerald-600"
                  }`}
                >
                  {p.stock || 0}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">
                  Remaining
                </span>
              </div>
            </td>
            <td className="p-6 font-black text-slate-700">
              {p.price.toLocaleString()}{" "}
              <small className="text-slate-400">MMK</small>
            </td>
            <td className="p-6 text-right space-x-3">
              <button
                onClick={() => onEdit(p)}
                className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-all font-bold text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(p.id)}
                className="p-2 text-rose-500 hover:bg-rose-100 rounded-lg transition-all font-bold text-sm"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** 2. Category Table Component **/
const CategoryTable = ({ data, onEdit }: any) => (
  <table className="w-full text-left">
    <thead className="bg-slate-50/50 border-b border-slate-100">
      <tr className="text-slate-400 text-xs uppercase font-black tracking-widest">
        <th className="p-6">Category Name</th>
        <th className="p-6">Unique ID</th>
        <th className="p-6 text-right">Actions</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-slate-50">
      {data.map((c: any) => (
        <tr key={c.id} className="hover:bg-indigo-50/30">
          <td className="p-6 font-bold text-slate-800 text-lg">{c.name}</td>
          <td className="p-6 text-slate-400 font-mono text-sm">{c.id}</td>
          <td className="p-6 text-right">
            <button
              onClick={() => onEdit(c)}
              className="text-indigo-600 font-bold hover:underline"
            >
              Edit
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

/** 3. Product Form Component (With SKU & Stock) **/
const ProductForm = ({ editingItem, categories, onCancel }: any) => {
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    categoryId: 0,
    sku: "",
    stock: 0,
  });
  const { showMsg } = useUIStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addProduct, updateProduct } = useProductStore();

  const handleSumit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingItem) {
        // ပြင်ဆင်တာဆိုရင် id ပါ ပို့ပေးရမယ်
        await updateProduct(editingItem.id, formData as any);
        showMsg("Product updated!", "success");
      } else {
        // အသစ်ဆိုရင် id မလိုဘူး၊ ဒါပေမဲ့ Type error မတက်အောင် Type Casting လုပ်ပေးရမယ်
        await addProduct(formData as any);
        showMsg("Product created!", "success");
      }
      setFormData({
        name: "",
        price: 0,
        categoryId: categories[1]?.id || 0,
        sku: "",
        stock: 0,
      });
      onCancel(); // Form ကို ပြန်ပိတ်/ရှင်းပစ်မယ်
    } catch (err: any) {
      showMsg(err.response?.data?.message || "Login Failed", "error");
      console.log(err.response?.data);
    } finally {
      setIsSubmitting(false);
    }
  };
  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name,
        price: editingItem.price,
        categoryId: editingItem.categoryId,
        sku: editingItem.sku || "",
        stock: editingItem.stock || 0,
      });
    } else {
      setFormData({
        name: "",
        price: 0,
        categoryId: categories[1]?.id || 0,
        sku: "",
        stock: 0,
      });
    }
  }, [editingItem, categories]);

  return (
    <div className="bg-white p-8 rounded-4xl shadow-2xl shadow-slate-200 border border-slate-100 ring-1 ring-slate-200/50">
      <h2 className="text-2xl font-black mb-8 text-slate-800">
        {editingItem ? "Update Item" : "New Item"}
      </h2>
      <form className="space-y-5" onSubmit={handleSumit}>
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
            Barcode / SKU
          </label>
          <input
            value={formData.sku}
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
            className="w-full p-4 rounded-2xl border-slate-200  text-slate-700 border mt-1 outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
            placeholder="e.g. 88501234..."
          />
        </div>
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
            Product Name
          </label>
          <input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-4 rounded-2xl border-slate-200 border mt-1  text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Price
            </label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: Number(e.target.value) })
              }
              className="w-full p-4 rounded-2xl border-slate-200  text-slate-700 border mt-1 outline-none focus:ring-2 focus:ring-indigo-500 font-black"
            />
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Stock
            </label>
            <input
              type="number"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: Number(e.target.value) })
              }
              className="w-full p-4 rounded-2xl border-slate-200 border mt-1 outline-none focus:ring-2 focus:ring-indigo-500 font-black text-emerald-600"
            />
          </div>
        </div>
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
            Category
          </label>
          <select
            value={formData.categoryId}
            onChange={(e) =>
              setFormData({ ...formData, categoryId: Number(e.target.value) })
            }
            className="w-full p-4 rounded-2xl border-slate-200 border mt-1 outline-none bg-white font-bold text-slate-700 appearance-none shadow-sm"
          >
            {categories
              .filter((c: any) => c.id !== 0)
              .map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
        </div>
        <button
          disabled={isSubmitting}
          className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all active:scale-95 mt-4"
        >
          {isSubmitting
            ? "Loading..."
            : editingItem
            ? "Confirm Changes"
            : "Create Product"}
        </button>
        {editingItem && (
          <button
            onClick={onCancel}
            className="w-full py-2 text-slate-400 font-bold hover:text-slate-600"
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
};

/** 4. Category Form Component **/
const CategoryForm = ({ editingItem, onCancel }: any) => {
  const [name, setName] = useState("");

  useEffect(() => {
    setName(editingItem ? editingItem.name : "");
  }, [editingItem]);

  return (
    <div className="bg-white p-8 rounded-4xl shadow-2xl shadow-slate-200 border border-slate-100 ring-1 ring-slate-200/50">
      <h2 className="text-2xl font-black mb-8 text-slate-800">
        {editingItem ? "Edit Category" : "New Category"}
      </h2>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
            Category Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 rounded-2xl border-slate-200  text-slate-700 border mt-1 outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
            required
          />
        </div>
        <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 mt-4 transition-all">
          {editingItem ? "Update Category" : "Save Category"}
        </button>
        {editingItem && (
          <button
            onClick={onCancel}
            className="w-full py-2 text-slate-400 font-bold"
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};
