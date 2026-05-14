// import React, { useEffect, useState } from "react";
// import Loading from "./components/Loading";
// import type { SnackbarType } from "./components/Snackbar";
// import Snackbar from "./components/Snackbar";
// import AuditLogs from "./pages/AuditLogs";
// import Login from "./pages/Login";
// import POSDashboard from "./pages/POSDashboard";
// import Register from "./pages/Register";
// import { useAuthStore } from "./store/useAuthStore";
// import { Navigate, Route, Router, Routes } from "react-router-dom";
// import Layout from "./components/Layout";

// const App: React.FC = () => {
//   const { user, loading, checkAuth, setUser, logOut } = useAuthStore();
//   const [currentPage, setCurrentPage] = useState<"POS" | "LOGS">("POS");
//   const [authMode, setAuthMode] = useState<"LOGIN" | "REGISTER">("LOGIN"); // ဒါလေး အသစ်ထည့်ပါ
//   const [snackbar, setSnackbar] = useState<{
//     isVisible: boolean;
//     message: string;
//     type: SnackbarType;
//   }>({
//     isVisible: false,
//     message: "",
//     type: "info",
//   });

//   const showMsg = (message: string, type: SnackbarType = "success") => {
//     setSnackbar({ isVisible: true, message, type });
//   };

//   useEffect(() => {
//     checkAuth();
//   }, []);

//   if (loading) return <Loading />;
//   return (
//    <Router>
//       <Routes>
//         {/* Public Routes - Login ဝင်ပြီးသားဆိုရင် Dashboard ကို Auto ပြန်ပို့မယ် */}
//         <Route
//           path="/login"
//           element={!user ? <Login /> : <Navigate to="/" />}
//         />
//         <Route
//           path="/register"
//           element={!user ? <Register /> : <Navigate to="/" />}
//         />

//         {/* Protected Routes - Login ဝင်ထားမှ ဝင်လို့ရမယ် */}
//         <Route
//           path="/"
//           element={user ? <Layout /> : <Navigate to="/login" />}
//         >
//           {/* Dashboard အောက်က Sub-routes များ */}
//           <Route index element={<POSDashboard />} />

//           {/* Admin Role ရှိမှ ဝင်လို့ရမယ့် Route */}
//           <Route
//             path="logs"
//             element={user?.role === 'admin' ? <AuditLogs /> : <Navigate to="/" />}
//           />
//         </Route>

//         {/* 404 Page - မရှိတဲ့ Route နှိပ်ရင် Home ကို ပြန်ပို့မယ် */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>

//       <Snackbar />
//     </Router>
//   );
// };

// export default App;
import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"; // BrowserRouter ကို သုံးပါ
import Layout from "./components/Layout";
import Loading from "./components/Loading";
import Snackbar from "./components/Snackbar";
import AuditLogs from "./pages/AuditLogs";
import InventoryManager from "./pages/InventoryManager";
import Login from "./pages/Login";
import POSDashboard from "./pages/POSDashboard";
import Register from "./pages/Register";
import { useAuthStore } from "./store/useAuthStore";
import { useUIStore } from "./store/useUIStore";

const App: React.FC = () => {
  const { user, loading, checkAuth } = useAuthStore();
  const { isVisible, message, type, hideMsg } = useUIStore(); // UI Store ကနေယူမယ်
  // Snackbar ပိတ်ဖို့ function

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (loading) return <Loading />;

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/" />}
        />

        {/* Protected Routes (Layout ထဲမှာ Sidebar ပါပြီးသား) */}
        <Route element={user ? <Layout /> : <Navigate to="/login" />}>
          <Route path="/" element={<POSDashboard />} />
          <Route
            path="/logs"
            element={
              <AuditLogs />
              //   user?.role?.toLowerCase() === "admin" ? (

              //   ) : (
              //     <Navigate to="/" />
              //   )
            }
          />
          <Route path="/inventory" element={<InventoryManager />} />
        </Route>

        {/* Catch-all Route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* Snackbar ကို props အပြည့်အစုံနဲ့ ဒီမှာ ထားပေးပါ */}
      <Snackbar
        isVisible={isVisible}
        message={message}
        type={type}
        onClose={hideMsg}
      />
    </BrowserRouter>
  );
};

export default App;
