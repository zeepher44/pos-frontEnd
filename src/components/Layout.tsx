// components/Layout.tsx
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar /> {/* Props ပေးစရာ မလိုတော့ပါ */}
      <main className="flex-1 flex flex-col relative">
        <Outlet /> 
      </main>
    </div>
  );
};

export default Layout