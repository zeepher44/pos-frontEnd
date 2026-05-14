import React, { useEffect, useState } from "react";
import Loading from "./components/Loading";
import type { SnackbarType } from "./components/Snackbar";
import Snackbar from "./components/Snackbar";
import AuditLogs from "./pages/AuditLogs";
import Login from "./pages/Login";
import POSDashboard from "./pages/POSDashboard";
import Register from "./pages/Register";
import { authService } from "./services/api";
import { useAuthStore } from "./store/useAuthStore";

const App: React.FC = () => {
  const { user, loading, checkAuth, setUser, logOut } = useAuthStore();
  const [currentPage, setCurrentPage] = useState<"POS" | "LOGS">("POS");
  const [authMode, setAuthMode] = useState<"LOGIN" | "REGISTER">("LOGIN"); // ဒါလေး အသစ်ထည့်ပါ
  const [snackbar, setSnackbar] = useState<{
    isVisible: boolean;
    message: string;
    type: SnackbarType;
  }>({
    isVisible: false,
    message: "",
    type: "info",
  });

  const showMsg = (message: string, type: SnackbarType = "success") => {
    setSnackbar({ isVisible: true, message, type });
  };

  const handleLogin = async (credentials: any) => {
    console.log("Login ခလုတ် နှိပ်လိုက်ပြီ");
    try {
      // API ဆီ လှမ်းပို့ခြင်း
      const userData = await authService.login(credentials);
      setUser(userData.user);
      localStorage.setItem("token", userData.token);
    } catch (err: any) {
      // ⚠️ Backend က ပို့လိုက်တဲ့ error message ကို ဖမ်းယူခြင်း
      const errorMsg = err.response.data.message
      console.log("Error",errorMsg)
      // Snackbar မှာ ပြသခြင်း
      showMsg(errorMsg, "error");

      console.error("Login Error:", err.response?.data);
    }
  };

  useEffect(() => {
    // const fetchUser = async () => {
    //   const token = localStorage.getItem("token");
    //   if (!token) {
    //     setLoading(false); // Token မရှိရင် loading ပိတ်ပြီး login ပြမယ်
    //     return;
    //   }

    //   try {
    //     const res = await authService.getUser();
    //     // State နှစ်ခုကို တစ်ပြိုင်တည်း Update လုပ်ခြင်း (React 18+ မှာ Batching လုပ်ပေးပါတယ်)
    //     setUser(res.user || res);
    //   } catch (err) {
    //     setUser(null);
    //   } finally {
    //     setLoading(false); // ဒီနေရာမှာမှ loading ကို ပိတ်ပါ
    //   }
    // };

    // fetchUser();
    checkAuth();
  }, []);
  // console.log(
  //   "Render ဖြစ်သွားပြီ - User State:",
  //   user?.name,
  //   "Loading:",
  //   loading
  // );
  if (loading) return <Loading />;

  // ၁။ User Login မဝင်ရသေးရင် Login Page ပြမည်
  if (!user) {
    return authMode === "LOGIN" ? (
      <Login
        onLogin={handleLogin}
        onSwitch={() => setAuthMode("REGISTER")} // Register သွားဖို့
        showMsg={showMsg}
      />
    ) : (
      <Register
        onRegisterSuccess={(userData) => setUser(userData)} // ဒါလေး ထည့်ပေးပါ
        onSwitch={() => setAuthMode("LOGIN")} // Login ပြန်လာဖို့
        showMsg={showMsg}
      />
    );
  }
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar Section */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-6 shadow-xl">
        <div className="mb-10">
          <h2 className="text-2xl font-black text-blue-400 tracking-tighter">
            Z-POS
          </h2>
          <div className="mt-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
              {user?.role || "Guest"} Mode
            </p>
          </div>
        </div>

        <nav className="space-y-3 flex-1">
          <button
            onClick={() => setCurrentPage("POS")}
            className={`w-full p-4 rounded-2xl text-left font-bold transition-all ${
              currentPage === "POS"
                ? "bg-blue-600 shadow-lg shadow-blue-900/50 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            အရောင်း Dashboard
          </button>

          <button
            onClick={() => setCurrentPage("LOGS")}
            className={`w-full p-4 rounded-2xl text-left font-bold transition-all ${
              currentPage === "LOGS"
                ? "bg-blue-600 shadow-lg shadow-blue-900/50 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            အရောင်းမှတ်တမ်း (Logs)
          </button>
        </nav>

        {/* Logout Button */}
        <button
          onClick={logOut}
          className="p-4 text-slate-500 hover:text-red-400 font-bold text-sm transition-colors flex items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Logout
        </button>
      </aside>
      <Snackbar
        {...snackbar}
        onClose={() => setSnackbar({ ...snackbar, isVisible: false })}
      />

      {/* Main Content - overflow-hidden ထည့်ထားခြင်းဖြင့် Scroll error ကို ကာကွယ်သည် */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {currentPage === "POS" ? (
          <POSDashboard user={user} showMsg={showMsg} />
        ) : (
          /* AuditLogs ဆီသို့ user prop ကို လှမ်းပေးရန် မမေ့ပါနှင့် */
          <AuditLogs user={user} />
        )}
      </main>
    </div>
  );
};

export default App;
