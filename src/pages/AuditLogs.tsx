// import React, { useState } from "react";
// import type { AuditLog } from "../types/pos";
// import { MOCK_LOGS } from "../types/pos";

// interface POSProps {
//   user: {
//     id: string;
//     name: string;
//     role: "Admin" | "Cashier";
//   };
// }
// const AuditLogs: React.FC<POSProps> = ({user}) => {
//   const [logs, setLogs] = useState<AuditLog[]>(MOCK_LOGS);

//   const handleRefund = (id: string) => {
//     // Backend API ကို လှမ်းခေါ်မည့်နေရာ
//     setLogs((prev) =>
//       prev.map((log) => (log.id === id ? { ...log, status: "Refunded" } : log))
//     );
//     alert(`${id} ကို ငွေပြန်အမ်းပြီးပါပြီ (Refund Success)`);
//   };

//   return (
//     <div className="p-8">
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-2xl font-black text-gray-800  py-4">
//             အရောင်းမှတ်တမ်း
//           </h1>
//           <p className="text-gray-500">Audit Logs & Transaction History</p>
//         </div>
//         <button className="bg-white border px-4 py-2 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition">
//           Download Report
//         </button>
//       </div>

//       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//         <table className="w-full text-left">
//           <thead className="bg-gray-50 border-b border-gray-100">
//             <tr>
//               <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">
//                 Voucher ID
//               </th>
//               <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">
//                 အချိန်
//               </th>
//               <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">
//                 ငွေပမာဏ
//               </th>
//               <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">
//                 Payment
//               </th>
//               <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">
//                 အခြေအနေ
//               </th>
//               <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase text-right">
//                 လုပ်ဆောင်ချက်
//               </th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-50">
//             {logs.map((log) => (
//               <tr
//                 key={log.id}
//                 className="hover:bg-blue-50/30 transition-colors"
//               >
//                 <td className="px-6 py-4 font-bold text-gray-700">{log.id}</td>
//                 <td className="px-6 py-4 text-gray-500 text-sm">
//                   {log.timestamp}
//                 </td>
//                 <td className="px-6 py-4 font-bold text-gray-800">
//                   {log.total.toLocaleString()} MMK
//                 </td>
//                 <td className="px-6 py-4">
//                   <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-600">
//                     {log.paymentMethod}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-bold ${
//                       log.status === "Completed"
//                         ? "bg-green-100 text-green-600"
//                         : log.status === "Refunded"
//                         ? "bg-orange-100 text-orange-600"
//                         : "bg-red-100 text-red-600"
//                     }`}
//                   >
//                     {log.status}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 text-right">
//                   {log.status === "Completed" && user.role === "Admin" ? (
//                     <button
//                       onClick={() => handleRefund(log.id)}
//                       className="text-red-500 font-bold"
//                     >
//                       Refund
//                     </button>
//                   ) : (
//                     <span className="text-gray-300 italic text-xs">
//                       No Actions
//                     </span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AuditLogs;

import React, { useState } from "react";
import type { AuditLog } from "../types/pos";
import { MOCK_LOGS } from "../types/pos";
import { useAuthStore } from "../store/useAuthStore"; // Auth Store ကို ယူသုံးမယ်

const AuditLogs: React.FC = () => {
  // ✅ Props အစား Store ကနေ user data ကို တိုက်ရိုက်ယူတယ်
  const { user } = useAuthStore();
  const [logs, setLogs] = useState<AuditLog[]>(MOCK_LOGS);

  const handleRefund = (id: string) => {
    // API ကို ဒီနေရာမှာ လှမ်းခေါ်ရပါမယ်
    setLogs((prev) =>
      prev.map((log) => (log.id === id ? { ...log, status: "Refunded" } : log))
    );
    // နောက်ပိုင်း showMsg လှမ်းခေါ်လို့ရအောင် Store ထဲ ထည့်ထားနိုင်ပါတယ်
    alert(`${id} ကို ငွေပြန်အမ်းပြီးပါပြီ (Refund Success)`);
  };

  return (
    <div className="p-8 overflow-y-auto h-full bg-gray-50/50">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            အရောင်းမှတ်တမ်း
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Audit Logs & Transaction History</p>
        </div>
        <button className="bg-white border border-slate-200 px-6 py-3 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Report
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-4xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100">
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Voucher ID</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">အချိန်</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">ငွေပမာဏ</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Payment</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">အခြေအနေ</th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">လုပ်ဆောင်ချက်</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <span className="font-mono font-bold text-slate-700">{log.id}</span>
                  </td>
                  <td className="px-8 py-5 text-slate-500 text-sm font-medium">
                    {log.timestamp}
                  </td>
                  <td className="px-8 py-5">
                    <span className="font-black text-slate-900">{log.total.toLocaleString()} MMK</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                      {log.paymentMethod}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase ${
                      log.status === "Completed"
                        ? "bg-emerald-100 text-emerald-600"
                        : log.status === "Refunded"
                        ? "bg-amber-100 text-amber-600"
                        : "bg-rose-100 text-rose-600"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        log.status === "Completed" ? "bg-emerald-500" : "bg-amber-500"
                      }`}></span>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    {/* Role စစ်တဲ့နေရာမှာ toLowerCase() သုံးခြင်းက စာလုံးအကြီးအသေး Error ကင်းစေပါတယ် */}
                    {log.status === "Completed" && user?.role?.toLowerCase() === "admin" ? (
                      <button
                        onClick={() => handleRefund(log.id)}
                        className="bg-rose-50 text-rose-600 px-4 py-2 rounded-xl text-xs font-black hover:bg-rose-600 hover:text-white transition-all active:scale-95"
                      >
                        REFUND
                      </button>
                    ) : (
                      <span className="text-slate-300 text-[10px] font-bold uppercase tracking-widest italic">
                        No Actions
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;