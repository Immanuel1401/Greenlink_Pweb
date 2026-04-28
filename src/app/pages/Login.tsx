import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Mail, Lock, Leaf } from "lucide-react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "vendor" | "admin">("customer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - redirect based on role
    if (role === "customer") {
      navigate("/customer/dashboard");
    } else if (role === "vendor") {
      navigate("/vendor/dashboard");
    } else if (role === "admin") {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-[#F1F8E9] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#2E7D32] to-[#388E3C] p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="text-white" size={40} />
            <span className="text-3xl font-bold text-white">GreenLink</span>
          </div>
          <p className="text-green-100">Welcome back to sustainable living</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Login to Your Account</h2>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Login as
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  role === "customer"
                    ? "bg-[#2E7D32] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRole("vendor")}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  role === "vendor"
                    ? "bg-[#2E7D32] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Vendor
              </button>
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  role === "admin"
                    ? "bg-[#2E7D32] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
              required
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-sm text-[#2E7D32] hover:underline">
              Forgot password?
            </a>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Login as {role.charAt(0).toUpperCase() + role.slice(1)}
          </Button>

          <p className="text-center text-gray-600 mt-6">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-[#2E7D32] font-medium hover:underline"
            >
              Register here
            </button>
          </p>
        </form>
      </motion.div>
    </div>
  );
}