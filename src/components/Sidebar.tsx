import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import ConfirmDialog from "./Dialog";

const Sidebar: React.FC = () => {
  const { user, logOut } = useAuthStore(); // Zustand ကနေ user ကို ယူတယ်
  const [showConfirm, setShowConfirm] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Mobile toggle အတွက်
  const navigate = useNavigate();
  const location = useLocation();

  // Menu Items တွေကို Role ပေါ်မူတည်ပြီး စစ်ထုတ်မယ်
  const menuItems = [
    {
      name: "အရောင်း Dashboard",
      path: "/",
      icon: "🛒",
      roles: ["admin", "cashier"],
    },
    {
      name: "အရောင်းမှတ်တမ်း (Logs)",
      path: "/logs",
      icon: "LOGS",
      roles: ["admin", "cashier"],
    },
    { name: "Inventory", path: "/inventory", icon: "📦", roles: ["Admin"] },
    {
      name: "Categories",
      path: "/categories-manage",
      icon: "📁",
      roles: ["Admin"],
    },
  ];
  const handleNavigate = (path: string) => {
    navigate(path);
    setIsOpen(false); // Mobile မှာ နှိပ်ပြီးရင် menu ပြန်ပိတ်ဖို့
  };
  const confirmRemove = () => {
    logOut();
    navigate("/login");
    setShowConfirm(false);
  };
  return (
    // <aside className="w-64 bg-slate-900 text-white flex flex-col p-6 shadow-xl">
    //   <div className="mb-10">
    //     <h2 className="text-2xl font-black text-blue-400 tracking-tighter">
    //       Z-POS
    //     </h2>
    //     <div className="mt-2 flex items-center gap-2">
    //       <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
    //       <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
    //         {/* User Name နဲ့ Role ကို ပြခြင်း */}
    //         {user?.name || "User"} ({user?.role})
    //       </p>
    //     </div>
    //   </div>

    //   <nav className="space-y-3 flex-1">
    //     {menuItems.map((item) => {
    //       // User Role က ဒီ Menu နဲ့ ကိုက်ညီမှ ပြမယ်
    //       const userRole = user?.role?.toLowerCase() || "";
    //       const hasPermission = item.roles
    //         .map((r) => r.toLowerCase())
    //         .includes(userRole);

    //       if (!hasPermission) return null;

    //       return (
    //         <button
    //           key={item.path}
    //           onClick={() => navigate(item.path)}
    //           className={`w-full p-4 rounded-2xl text-left font-bold transition-all ${
    //             location.pathname === item.path
    //               ? "bg-blue-600 shadow-lg text-white"
    //               : "text-slate-400 hover:bg-slate-800 hover:text-white"
    //           }`}
    //         >
    //           {item.name}
    //         </button>
    //       );
    //     })}
    //   </nav>

    //   {/* Logout logic */}
    //   <button
    //     onClick={() => setShowConfirm(true)}
    //     className="p-4 text-slate-500 hover:text-red-400 font-bold text-sm flex items-center gap-2 mt-auto border-t border-slate-800"
    //   >
    //     Logout
    //   </button>
    //   <ConfirmDialog
    //     isOpen={showConfirm}
    //     title="Logout"
    //     message="Are you sure to logout?"
    //     onConfirm={confirmRemove}
    //     onCancel={() => setShowConfirm(false)}
    //   />
    // </aside>
    <>
      {/* --- Mobile Hamburger Button (Modern Design) --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-5 left-5 z-50 flex items-center justify-center w-12 h-12 bg-slate-900/90 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-white/10 active:scale-90 transition-all duration-200"
      >
        {isOpen ? (
          <span className="text-xl">✕</span>
        ) : (
          <div className="space-y-1.5">
            <span className="block w-6 h-0.5 bg-blue-400"></span>
            <span className="block w-4 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-blue-400"></span>
          </div>
        )}
      </button>

      {/* --- Overlay (Smoother Fade Effect) --- */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-40 lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside
        className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col p-6 shadow-xl transition-transform duration-300 transform
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:relative lg:translate-x-0
      `}
      >
        <div className="mb-10">
          <h2 className="text-2xl font-black text-blue-400 tracking-tighter">
            Z-POS
          </h2>
          <div className="mt-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
              {user?.name || "User"} ({user?.role})
            </p>
          </div>
        </div>

        <nav className="space-y-3 flex-1 overflow-y-auto hide-scrollbar">
          {menuItems.map((item) => {
            const userRole = user?.role?.toLowerCase() || "";
            const hasPermission = item.roles
              .map((r) => r.toLowerCase())
              .includes(userRole);

            if (!hasPermission) return null;

            return (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className={`w-full p-4 rounded-2xl text-left font-bold transition-all ${
                  location.pathname === item.path
                    ? "bg-blue-600 shadow-lg text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => setShowConfirm(true)}
          className="p-4 text-slate-500 hover:text-red-400 font-bold text-sm flex items-center gap-2 mt-auto border-t border-slate-800"
        >
          Logout
        </button>
      </aside>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Logout"
        message="Are you sure to logout?"
        onConfirm={confirmRemove}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
};

export default Sidebar;
