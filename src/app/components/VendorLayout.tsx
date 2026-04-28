import { ReactNode, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  User,
  Leaf,
  Menu,
  X,
} from "lucide-react";

interface VendorLayoutProps {
  children: ReactNode;
}

export function VendorLayout({ children }: VendorLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", path: "/vendor/dashboard" },
    { icon: <Package size={20} />, label: "Products", path: "/vendor/products" },
    { icon: <ShoppingCart size={20} />, label: "Orders", path: "/vendor/orders" },
    { icon: <User size={20} />, label: "Profile", path: "/vendor/profile" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-30">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
                <Leaf className="text-[#2E7D32]" size={28} />
                <span className="text-xl font-bold text-[#2E7D32]">GreenLink</span>
                <span className="text-sm bg-[#A5D6A7] text-[#2E7D32] px-2 py-1 rounded">Vendor</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/vendor/profile")}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg"
              >
                <div className="w-8 h-8 bg-[#A5D6A7] rounded-full flex items-center justify-center">
                  <User size={20} className="text-[#2E7D32]" />
                </div>
                <span className="text-sm font-medium">Vendor Account</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{ width: sidebarOpen ? 280 : 0 }}
          className="bg-white shadow-sm overflow-hidden"
        >
          <nav className="p-6">
            <div className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    location.pathname === item.path
                      ? "bg-[#E8F5E9] text-[#2E7D32] font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
