import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Mail, Lock, User, Leaf } from "lucide-react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";

export function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState<"customer" | "vendor">("customer");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock registration - redirect based on role
    if (role === "customer") {
      navigate("/customer/dashboard");
    } else {
      navigate("/vendor/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-[#F1F8E9] py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="grid md:grid-cols-2">
          {/* Left Side - Branding */}
          <div className="bg-gradient-to-br from-[#2E7D32] to-[#388E3C] p-12 text-white flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-6">
              <Leaf size={48} />
              <span className="text-4xl font-bold">GreenLink</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">
              Join Our Sustainable Community
            </h2>
            <p className="text-green-100 mb-8">
              Create an account and start making a positive environmental impact today.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="bg-white/20 rounded-full p-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                Access to eco-friendly products
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-white/20 rounded-full p-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                Book environmental services
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-white/20 rounded-full p-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                Join sustainable community
              </li>
            </ul>
          </div>

          {/* Right Side - Form */}
          <div className="p-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Create Your Account
            </h2>

            <form onSubmit={handleSubmit}>
              {/* Role Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Register as <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setRole("customer")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      role === "customer"
                        ? "border-[#2E7D32] bg-[#E8F5E9]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-semibold">Customer</div>
                    <div className="text-xs text-gray-600">Buy eco products</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("vendor")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      role === "vendor"
                        ? "border-[#2E7D32] bg-[#E8F5E9]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-semibold">Vendor</div>
                    <div className="text-xs text-gray-600">Sell products</div>
                  </button>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  icon={User}
                  required
                />

                <Input
                  label="Email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  icon={Mail}
                  required
                />

                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  icon={Lock}
                  required
                />

                <Input
                  label="Confirm Password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  icon={Lock}
                  required
                />
              </div>

              <label className="flex items-start gap-3 mb-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1"
                  required
                />
                <span className="text-sm text-gray-600">
                  I agree to the{" "}
                  <a href="#" className="text-[#2E7D32] hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-[#2E7D32] hover:underline">
                    Privacy Policy
                  </a>
                </span>
              </label>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Create Account
              </Button>

              <p className="text-center text-gray-600 mt-6">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="text-[#2E7D32] font-medium hover:underline"
                >
                  Login here
                </button>
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}