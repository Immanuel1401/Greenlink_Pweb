import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
// Tambahkan Eye dan EyeOff di sini
import { Mail, Lock, User, Leaf, AlertCircle, CheckCircle2, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { supabase } from "../data/supabaseClient"; 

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

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // State BARU untuk masing-masing password field
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Konfirmasi password tidak cocok.");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setErrorMessage("Password harus terdiri dari minimal 6 karakter.");
      setLoading(false);
      return;
    }

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) {
        throw new Error(authError.message || "Pendaftaran akun gagal.");
      }

      if (authData?.user) {
        const { error: profileError } = await supabase
          .from("profiles")
          .insert([
            {
              id: authData.user.id,
              email: formData.email,
              role: role,
              name: formData.name, 
            },
          ]);

        if (profileError) {
          throw new Error("Akun berhasil dibuat, tetapi gagal mengonfigurasi data profil.");
        }

        setSuccessMessage("Pendaftaran sukses! Mengalihkan ke halaman login...");
        
        setFormData({ name: "", email: "", password: "", confirmPassword: "" });
        setAgreeTerms(false);

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan pada sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-6 overflow-hidden relative"
      style={{ 
        backgroundColor: "#F9F8F3", 
        backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)` 
      }}
    >
      <div 
        className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[80px] -z-10"
        style={{ backgroundColor: "#52B69A99" }} 
      />
      <div 
        className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[80px] -z-10"
        style={{ backgroundColor: "#52B69A99" }} 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl w-full bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] overflow-hidden border border-white/40"
      >
        <div className="grid md:grid-cols-2">
          <div className="bg-gradient-to-br from-[#2E7D32] to-[#388E3C] p-12 text-white flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
            
            <div className="flex items-center gap-3 mb-8 relative z-10">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                <Leaf size={40} className="text-white" />
              </div>
              <span className="text-4xl font-black tracking-tighter">GreenLink</span>
            </div>

            <h2 className="text-3xl font-black mb-6 leading-tight relative z-10">
              Join Our <br />Sustainable Community
            </h2>
            <p className="text-green-100 mb-10 font-medium relative z-10">
              Create an account and start making a positive environmental impact today.
            </p>

            <ul className="space-y-4 relative z-10">
              {["Access to eco-friendly products", "Book environmental services", "Join sustainable community"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-sm font-semibold text-green-50">
                  <div className="bg-white/20 rounded-xl p-2 backdrop-blur-md">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-10 md:p-14">
            <div className="mb-10">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Create Account</h2>
              <p className="text-sm text-gray-400 font-medium mt-2">Join the revolution for a greener earth</p>
            </div>

            <form onSubmit={handleSubmit}>
              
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

              {successMessage && (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl flex items-start gap-3 text-green-700 text-xs font-semibold"
                >
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  <span>{successMessage}</span>
                </motion.div>
              )}

              <div className="mb-8 p-1.5 bg-gray-100/50 rounded-2xl border border-gray-100 flex gap-2">
                {(["customer", "vendor"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    disabled={loading}
                    onClick={() => setRole(r)}
                    className={`flex-1 p-4 rounded-xl transition-all duration-500 ${
                      role === r
                        ? "bg-white text-[#2E7D32] shadow-md scale-100"
                        : "text-gray-400 disabled:opacity-50"
                    }`}
                  >
                    <div className="text-[10px] font-black tracking-widest uppercase">{r}</div>
                  </button>
                ))}
              </div>

              <div className="space-y-4 mb-8">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="Dana Bima Ezi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  icon={User}
                  required
                  disabled={loading}
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="hello@greenlink.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  icon={Mail}
                  required
                  disabled={loading}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* BUNGKUS PASSWORD 1 */}
                  <div className="relative">
                    <Input
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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

                  {/* BUNGKUS PASSWORD 2 */}
                  <div className="relative">
                    <Input
                      label="Confirm Password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      icon={Lock}
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 bottom-[14px] text-gray-400 hover:text-[#2E7D32] transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-3 mb-8 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-5 h-5 rounded-lg border-gray-200 text-[#2E7D32] focus:ring-[#2E7D32]"
                  required
                  disabled={loading}
                />
                <span className="text-xs text-gray-500 font-medium">
                  Agree to the <a href="#" className="text-[#2E7D32] font-bold">Terms</a> & <a href="#" className="text-[#2E7D32] font-bold">Privacy</a>
                </span>
              </label>

              <Button 
                type="submit" 
                fullWidth 
                disabled={loading}
                className="rounded-2xl py-6 bg-[#2E7D32] hover:bg-[#256629] shadow-xl shadow-green-100/50 font-black tracking-wide flex items-center justify-center gap-2 disabled:opacity-80"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>Mendaftarkan Akun...</span>
                  </>
                ) : (
                  "Start Your Journey"
                )}
              </Button>

              <p className="text-center text-sm text-gray-500 mt-8">
                Already have an account?{" "}
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => navigate("/login")}
                  className="text-[#2E7D32] font-black hover:underline disabled:opacity-50"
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