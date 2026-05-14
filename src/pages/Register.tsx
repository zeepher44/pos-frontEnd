// // src/pages/Register.tsx
// import React, { useState } from "react";
// import { authService } from "../services/api";
// interface Props {
//   onRegisterSuccess: (user: any) => void;
//   showMsg: any;
//   onSwitch: () => void;
// }
// const Register: React.FC<Props> = ({
//   showMsg,
//   onSwitch,
//   onRegisterSuccess
// }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "CASHIER",
//   });
//   const handleRegister = async (e: React.FormEvent) => {
//   e.preventDefault();
//   try {
//    const res = await authService.register(formData);
//     // ဒီ log ကို အရင်ကြည့်ပါ၊ data က ဘယ်ထဲမှာ ရောက်နေလဲဆိုတာ သိရပါလိမ့်မယ်
//     // အကယ်၍ res ထဲမှာ token တိုက်ရိုက်ပါရင်
//     const token = res.token || res.data?.token;
//     const user = res.user || res.data?.user;
//     if (token) localStorage.setItem("token", token);
//     if (user) onRegisterSuccess(user);
//     showMsg("Create account Successfully!")
//   } catch (err: any) {
//     console.log("၃။ Error တက်သွားတယ်:", err);
//     showMsg("Cannot Register at this time")
//   }
// };
//   return (
//     <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
//       <div className="bg-white p-8 rounded-4xl w-full max-w-md shadow-2xl">
//         <h2 className="text-3xl font-black text-slate-800 mb-6">
//           Create a new Cashier
//         </h2>
//         <form onSubmit={handleRegister} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Name"
//             className="w-full px-5 py-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//           />
//           <input
//             type="text"
//             placeholder="Email"
//             className="w-full px-5 py-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
//             onChange={(e) =>
//               setFormData({ ...formData, email: e.target.value })
//             }
//           />
//           <select
//             className="w-full p-4 bg-slate-50  text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
//             onChange={(e) => setFormData({ ...formData, role: e.target.value })}
//           >
//             <option value="CASHIER">CASHIER</option>
//             <option value="ADMIN">ADMIN</option>
//           </select>
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full p-4 bg-slate-50  text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
//             onChange={(e) =>
//               setFormData({ ...formData, password: e.target.value })
//             }
//           />
//           <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold">
//             Register
//           </button>
//           <button
//             type="button"
//             onClick={onSwitch}
//             className="w-full text-slate-400 text-sm"
//           >
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };
// export default Register;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Navigation အတွက်
import { authService } from "../services/api";
import { useAuthStore } from "../store/useAuthStore";

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "CASHIER",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { setUser } = useAuthStore(); // Zustand Store
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await authService.register(formData);

      // Backend response structure ပေါ်မူတည်ပြီး data ယူခြင်း
      const token = res.token || res.data?.token;
      const user = res.user || res.data?.user;

      if (token) {
        localStorage.setItem("token", token);
      }

      if (user) {
        setUser(user); // Store ထဲမှာ user data သိမ်းလိုက်မယ်
        // App.tsx မှာ Route စစ်ထားလို့ user ရှိသွားတာနဲ့ Dashboard ကို auto ရောက်သွားပါလိမ့်မယ်
        navigate("/");
      }
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.message || "Cannot Register at this time";
      alert(errorMsg); // လောလောဆယ် alert သုံးထားပါတယ် (Snackbar store ဆောက်ပြီးရင် အစားထိုးလို့ရပါတယ်)
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl">
        <div className="mb-6">
          <h2 className="text-3xl font-black text-slate-800">Create Account</h2>
          <p className="text-slate-500 text-sm">
            Z-POS စနစ်သစ်အတွက် စာရင်းသွင်းပါ
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="အမည် (Name)"
            required
            className="w-full px-5 py-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="အီးမေးလ် (Email)"
            required
            className="w-full px-5 py-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          <select
            className="w-full p-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="CASHIER">CASHIER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
          <input
            type="password"
            placeholder="လျှို့ဝှက်နံပါတ် (Password)"
            required
            className="w-full p-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button
            disabled={isSubmitting}
            className={`w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-lg transition-all active:scale-95 ${
              isSubmitting ? "opacity-50" : ""
            }`}
          >
            {isSubmitting ? "စာရင်းသွင်းနေသည်..." : "စာရင်းသွင်းမည်"}
          </button>

          <div className="text-center mt-4">
            <p className="text-slate-500 text-sm">
              အကောင့်ရှိပြီးသားလား?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-bold hover:underline"
              >
                Login ဝင်မည်
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
