// import React, { useState } from "react";

// interface LoginProps {
//   onLogin: (data: { email: string; password: string }) => void;
//   onSwitch: () => void;
//   showMsg: any;
// }

// const Login: React.FC<LoginProps> = ({ onLogin, onSwitch, showMsg }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();
//     onLogin({
//       email,
//       password,
//     });
//     showMsg("Login Successfully");
//   };

//   return (
//     <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
//       <div className="bg-white p-10 rounded-[2.5rem] w-full max-w-md shadow-2xl">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-black text-slate-900 mb-2">Z-POS</h1>
//           <p className="text-slate-500 italic">Login</p>
//         </div>

//         <form onSubmit={handleLogin} className="space-y-6">
//           <div>
//             <label className="block text-sm font-bold text-slate-700 mb-2">
//               Email
//             </label>
//             <input
//               type="text"
//               className="w-full px-5 py-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
//               placeholder="Enter you Email Adress"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-bold text-slate-700 mb-2">
//               Password
//             </label>
//             <input
//               type="password"
//               className="w-full px-5 py-4 text-black bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               autoComplete="new-password"
//             />
//           </div>

//           <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-95">
//             Login
//           </button>
//           <div className="mt-6 text-center">
//             <p className="text-slate-400 text-sm">
//               အကောင့်မရှိသေးဘူးလား?{" "}
//               <button
//                 type="button"
//                 onClick={onSwitch} // ဒီမှာ switch လုပ်ပါမယ်
//                 className="text-blue-500 font-bold hover:underline"
//               >
//                 Create a new account?
//               </button>
//             </p>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Link နဲ့ navigate သုံးမယ်
import { useAuthStore } from "../store/useAuthStore";
import { authService } from "../services/api";
import { useUIStore } from "../store/useUIStore";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { setUser } = useAuthStore(); // Zustand Store]
  const { showMsg } = useUIStore();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // ၁။ API ခေါ်ခြင်း
      const userData = await authService.login({ email, password });
      
      // ၂။ Store ထဲ သိမ်းခြင်း
      localStorage.setItem("token", userData.token);
      setUser(userData.user);
      
      // ၃။ Dashboard ဆီ ပို့ခြင်း
      navigate("/");
      showMsg(userData.message)
    } catch (err: any) {
      // Error ကို ဒီမှာတင် တိုက်ရိုက်ကိုင်တွယ်နိုင်ပါတယ် 
      // (သို့မဟုတ် App.tsx က showMsg ကို Store ထဲထည့်ပြီး လှမ်းခေါ်လို့ရပါတယ်)
      showMsg(err.response?.data?.message || "Login Failed","error");
      console.log(err.response?.data)
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-[2.5rem] w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-slate-900 mb-2">Z-POS</h1>
          <p className="text-slate-500 italic uppercase tracking-widest text-xs font-bold">Secure Login</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
            <input
              type="email"
              className="w-full px-5 py-4 bg-slate-50 text-black border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
            <input
              type="password"
              className="w-full px-5 py-4 text-black bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            disabled={isSubmitting}
            className={`w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-xl transition-all active:scale-95 ${isSubmitting ? 'opacity-50' : ''}`}
          >
            {isSubmitting ? "ခဏစောင့်ပါ..." : "Login"}
          </button>

          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              အကောင့်မရှိသေးဘူးလား?{" "}
              {/* onSwitch အစား Link ကို သုံးခြင်းက ပိုပြီး Professional ကျပါတယ် */}
              <Link to="/register" className="text-blue-500 font-bold hover:underline">
                Create a new account
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
