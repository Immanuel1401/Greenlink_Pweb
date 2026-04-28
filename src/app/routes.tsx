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
import { AdminProducts } from "./pages/admin/Products";
import { Profile } from "./pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/customer/dashboard",
    Component: CustomerDashboard,
  },
  {
    path: "/customer/products",
    Component: CustomerProducts,
  },
  {
    path: "/customer/product/:id",
    Component: ProductDetail,
  },
  {
    path: "/customer/cart",
    Component: Cart,
  },
  {
    path: "/customer/checkout",
    Component: Checkout,
  },
  {
    path: "/customer/orders",
    Component: CustomerOrders,
  },
  {
    path: "/customer/profile",
    Component: Profile,
  },
  {
    path: "/vendor/dashboard",
    Component: VendorDashboard,
  },
  {
    path: "/vendor/products",
    Component: VendorProducts,
  },
  {
    path: "/vendor/orders",
    Component: VendorOrders,
  },
  {
    path: "/vendor/profile",
    Component: Profile,
  },
  {
    path: "/admin/dashboard",
    Component: AdminDashboard,
  },
  {
    path: "/admin/products",
    Component: AdminProducts,
  },
  {
    path: "/admin/profile",
    Component: Profile,
  },
]);