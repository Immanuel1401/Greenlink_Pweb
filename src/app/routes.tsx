import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { CustomerDashboard } from "./pages/customer/Dashboard";
import { CustomerProducts } from "./pages/customer/Products";
import { ProductDetail } from "./pages/customer/ProductDetail";
import { Cart } from "./pages/customer/Cart";
import { Checkout } from "./pages/customer/Checkout";
import { CustomerOrders } from "./pages/customer/Orders";
import { VendorDashboard } from "./pages/vendor/Dashboard";
import { VendorProducts } from "./pages/vendor/Products";
import { VendorOrders } from "./pages/vendor/Orders";
import { AdminDashboard } from "./pages/admin/Dashboard";
import { ProductVerification } from "./pages/admin/ProductVerification";
import { Profile } from "./pages/Profile";
import { AboutUs } from "./pages/AboutUs";
import { Community } from "./pages/Community";
import PaymentVerification from './pages/customer/PaymentVerification';
import { ProtectedRoute } from './components/ProtectedRoute';

export const router = createBrowserRouter([
  // ==========================================
  // 1. RUTE PUBLIK (Bisa diakses siapa saja)
  // ==========================================
  { path: "/", Component: Landing },
  { path: "/login", Component: Login },
  { path: "/register", Component: Register },
  { path: "/aboutus", Component: AboutUs },
  { path: "/community", Component: Community },

  // ==========================================
  // 2. RUTE CUSTOMER (Hanya untuk Customer)
  // ==========================================
  {
    element: <ProtectedRoute allowedRole="customer" />,
    children: [
      { path: "/customer/dashboard", Component: CustomerDashboard },
      { path: "/customer/products", Component: CustomerProducts },
      { path: "/customer/products/:id", Component: ProductDetail },
      { path: "/customer/cart", Component: Cart },
      { path: "/customer/checkout", Component: Checkout },
      { path: "/customer/orders", Component: CustomerOrders },
      { path: "/customer/profile", Component: Profile },
      { path: "/payment-verification", element: <PaymentVerification /> },
    ]
  },

  // ==========================================
  // 3. RUTE VENDOR (Hanya untuk Vendor)
  // ==========================================
  {
    element: <ProtectedRoute allowedRole="vendor" />,
    children: [
      { path: "/vendor/dashboard", Component: VendorDashboard },
      { path: "/vendor/products", Component: VendorProducts },
      { path: "/vendor/orders", Component: VendorOrders },
      { path: "/vendor/profile", Component: Profile },
    ]
  },

  // ==========================================
  // 4. RUTE ADMIN (Hanya untuk Admin)
  // ==========================================
  {
    element: <ProtectedRoute allowedRole="admin" />,
    children: [
      { path: "/admin/dashboard", Component: AdminDashboard },
      { path: "/admin/products", Component: ProductVerification },
      { path: "/admin/profile", Component: Profile },
    ]
  }
]);