import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
// Tambahkan Eye dan EyeOff di import ini
import { Mail, Lock, Leaf, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { supabase } from "../data/supabaseClient"; 

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "vendor" | "admin">("customer");
  
  // State tambahan untuk handling interaktivitas loading & error
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // State BARU untuk fitur mata buka/tutup password
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (authError) {
        throw new Error("Email atau password yang Anda masukkan salah.");
      }

      if (authData?.user) {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", authData.user.id)
          .single();

        if (profileError || !profileData) {
          throw new Error("Gagal mengambil data profil pengguna.");
        }

        if (profileData.role !== role) {
          await supabase.auth.signOut(); 
          throw new Error(`Akun Anda tidak terdaftar sebagai ${role.toUpperCase()}.`);
        }

        if (role === "customer") {
          navigate("/customer/dashboard");
        } else if (role === "vendor") {
          navigate("/vendor/dashboard");
        } else if (role === "admin") {
          navigate("/admin/dashboard");
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-6 overflow-hidden relative"
      style={{
        backgroundColor: "#F9F8F3",
        backgroundImage: `
          radial-gradient(at 0% 100%, rgba(186, 230, 253, 0.5) 0px, transparent 50%), 
          radial-gradient(at 100% 0%, rgba(187, 247, 208, 0.5) 0px, transparent 50%)
        `
      }}
    >
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-green-200/30 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-200/30 rounded-full blur-[100px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] w-full max-w-md overflow-hidden border border-white"
      >
        <div className="bg-gradient-to-r from-[#2E7D32] to-[#388E3C] p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Leaf className="text-white" size={32} />
            <span className="text-3xl font-bold text-white tracking-tight">GreenLink</span>
          </div>
          <p className="text-green-50 text-xs opacity-90 uppercase tracking-widest font-medium">Join the sustainable revolution</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-sm text-gray-400 font-medium">Please enter your details to sign in</p>
          </div>

          {errorMessage && (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-600 text-xs font-semibold"
            >
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          <div className="mb-8">
            <div className="grid grid-cols-3 gap-2 bg-gray-100/50 p-1.5 rounded-2xl border border-gray-100">
              {(["customer", "vendor", "admin"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  disabled={loading}
                  onClick={() => setRole(r)}
                  className={`py-2.5 rounded-xl text-[10px] font-black transition-all duration-300 ${
                    role === r
                      ? "bg-white text-[#2E7D32] shadow-md"
                      : "text-gray-400 hover:text-gray-600 disabled:opacity-50"
                  }`}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <Input
              label="Email Address"
              type="email"
              placeholder="hello@greenlink.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
              disabled={loading}
            />

            {/* BUNGKUS INPUT PASSWORD DENGAN DIV RELATIVE */}
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"} // Dinamis berdasarkan state
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
                required
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 bottom-[14px] text-gray-400 hover:text-[#2E7D32] transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-8">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                disabled={loading}
                className="w-4 h-4 rounded-lg border-gray-300 text-[#2E7D32] focus:ring-[#2E7D32]" 
              />
              <span className="text-xs text-gray-400 group-hover:text-gray-600 transition-colors">Remember me</span>
            </label>
            <a href="#" className="text-xs font-bold text-blue-500 hover:text-blue-600 transition-colors">
              Forgot password?
            </a>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            size="lg" 
            fullWidth 
            disabled={loading}
            className="rounded-2xl py-3 bg-[#2E7D32] hover:bg-[#256629] shadow-xl shadow-green-100 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span>Memproses...</span>
              </>
            ) : (
              `Log In as ${role.charAt(0).toUpperCase() + role.slice(1)}`
            )}
          </Button>

          <p className="text-center text-sm text-gray-500 mt-8 font-medium">
            Don't have an account?{" "}
            <button
              type="button"
              disabled={loading}
              onClick={() => navigate("/register")}
              className="text-[#2E7D32] font-black hover:underline disabled:opacity-50"
            >
              Sign Up
            </button>
          </p>
        </form>
      </motion.div>
    </div>
  );
}