import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { CustomerLayout } from "../components/CustomerLayout";
import { VendorLayout } from "../components/VendorLayout";
import { AdminLayout } from "../components/AdminLayout";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Modal } from "../components/Modal";
import { motion } from "motion/react";
import { User, Mail, Phone, MapPin, Edit, LogOut, Shield, Bell, Lock, Loader2 } from "lucide-react";
import { supabase } from "../data/supabaseClient"; // Sesuaikan path client Supabase-mu

export function Profile() {
  const navigate = useNavigate();
  const location = useLocation();
  const isVendor = location.pathname.includes("/vendor");
  const isAdmin = location.pathname.includes("/admin");

  // State Manajemen Data Profil
  const [userId, setUserId] = useState<string>("");
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // State untuk form edit di dalam modal
  const [editForm, setEditForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  // State Interaktivitas UI
  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);

  const Layout = isAdmin ? AdminLayout : isVendor ? VendorLayout : CustomerLayout;
  const userRole = isAdmin ? "Administrator" : isVendor ? "Vendor Account" : "Premium Customer";

  // 1. READ: Ambil data profil dari database saat halaman pertama kali dimuat
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError || !user) throw new Error("Sesi user tidak ditemukan.");
      setUserId(user.id);

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("name, email, phone, address")
        .eq("id", user.id)
        .single();

      if (profileError) throw profileError;

      if (profile) {
        const fallbackName = isAdmin ? "System Admin" : (user.email?.split("@")[0] || "User");
        const loadedData = {
          name: profile.name || user.email?.split("@")[0] || "User",
          email: profile.email || user.email || "",
          phone: profile.phone || "Belum diatur",
          address: profile.address || "Belum diatur",
        };
        setProfileData(loadedData);
        
        // Sinkronkan data awal ke dalam form modal edit
        setEditForm({
          name: loadedData.name,
          phone: profile.phone || "",
          address: profile.address || "",
        });
      }
    } catch (err) {
      console.error("Gagal memuat profil:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // 2. UPDATE: Eksekusi perubahan data ke tabel profiles Supabase
  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaveLoading(true);

      // Menggunakan .upsert agar aman digunakan oleh semua role termasuk Admin manual
      const { error } = await supabase
        .from("profiles")
        .upsert({
          id: userId, // Menjadi acuan key pencocokan data
          name: editForm.name,
          email: profileData.email,
          phone: editForm.phone,
          address: editForm.address,
          role: isAdmin ? "admin" : isVendor ? "vendor" : "customer" // Menjaga konsistensi role database
        });

      if (error) throw error;

      setProfileData((prev) => ({
        ...prev,
        name: editForm.name,
        phone: editForm.phone || "Belum diatur",
        address: editForm.address || "Belum diatur",
      }));

      setShowEditModal(false);
    } catch (err) {
      console.error("Gagal memperbarui profil:", err);
      alert("Gagal menyimpan perubahan.");
    } finally {
      setSaveLoading(false);
    }
  };

  // 3. LOGOUT: Bersihkan sesi otentikasi global Supabase
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <Layout>
      {/* BACKGROUND AREA (Pastel Gradient & Blobs) */}
      <div 
        className="min-h-screen w-full relative overflow-hidden p-4 md:p-8"
        style={{ 
          backgroundColor: "#F9F8F3",
          backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)`
        }}
      >
        {/* Blob Ornaments */}
        <div className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] rounded-full blur-[80px] opacity-40 -z-10" style={{ backgroundColor: "#52B69A" }} />
        <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] rounded-full blur-[80px] opacity-30 -z-10" style={{ backgroundColor: "#60A5FA" }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto relative z-10"
        >
          <div className="flex items-end justify-between mb-10">
             <div className="flex items-end gap-4">
                <div className="bg-[#2E7D32] p-3 rounded-2xl shadow-lg shadow-green-100">
                   <User className="text-white" size={32} />
                </div>
                <div>
                   <h1 className="text-4xl font-black text-gray-900 tracking-tight">Account Profile</h1>
                   <p className="text-gray-500 font-medium">Manage your personal information and security</p>
                </div>
             </div>
             {loading && (
               <div className="flex items-center gap-2 text-sm text-gray-400 font-medium bg-white/60 px-4 py-2 rounded-full border border-white">
                 <Loader2 className="animate-spin text-[#2E7D32]" size={16} />
                 Syncing...
               </div>
             )}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Profile Card - Glassmorphism style */}
            <div className="md:col-span-1">
              <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-8 border border-white text-center">
                <div className="relative inline-block mb-6">
                  <div className="w-28 h-28 bg-gradient-to-br from-[#2E7D32] to-[#52B69A] rounded-[2rem] flex items-center justify-center shadow-xl shadow-green-100 transform -rotate-3">
                    <User size={56} className="text-white rotate-3" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-md border border-gray-50">
                    <Shield size={20} className="text-[#2E7D32]" />
                  </div>
                </div>
                
                <h2 className="text-2xl font-black text-gray-900 mb-1">
                  {loading ? "Loading..." : profileData.name}
                </h2>
                <p className="text-[#2E7D32] font-bold text-sm bg-green-50 inline-block px-4 py-1 rounded-full mb-8">
                  {userRole}
                </p>

                <div className="space-y-3">
                  <Button
                    variant="primary"
                    fullWidth
                    disabled={loading}
                    className="flex items-center justify-center bg-[#2E7D32] rounded-2xl py-6 font-bold shadow-lg shadow-green-100 disabled:opacity-50"
                    onClick={() => setShowEditModal(true)}
                  >
                    <Edit className="mr-2" size={18} />
                    Edit Profile
                  </Button>
                  {(isVendor || isAdmin) && (
                  <Button
                    variant="outline"
                    fullWidth
                    className="flex items-center justify-center rounded-2xl py-6 font-bold border-red-100 text-red-500 hover:bg-red-50 hover:border-red-200 bg-white/50"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2" size={18} />
                    Log Out
                  </Button>)}
                </div>
              </div>
            </div>

            {/* Profile Information & Settings */}
            <div className="md:col-span-2 space-y-8">
              {/* Personal Info Box */}
              <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-8 border border-white">
                <h3 className="text-xl font-black text-gray-900 mb-8 tracking-tight">Personal Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: User, label: "Full Name", val: profileData.name },
                    { icon: Mail, label: "Email", val: profileData.email },
                    { icon: Phone, label: "Phone", val: profileData.phone },
                    { icon: MapPin, label: "Address", val: profileData.address }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-white/40 border border-white/60 rounded-3xl transition-all hover:shadow-sm">
                      <div className="bg-white p-3 rounded-2xl shadow-sm text-[#2E7D32] shrink-0">
                        <item.icon size={20} />
                      </div>
                      <div className="overflow-hidden">
                        <div className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{item.label}</div>
                        <div className="font-bold text-gray-800 text-sm truncate">{loading ? "..." : item.val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Account Settings Box */}
              <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-8 border border-white">
                <h3 className="text-xl font-black text-gray-900 mb-6 tracking-tight">Account Security</h3>
                <div className="space-y-3">
                  {[
                    { icon: Lock, title: "Change Password", desc: "Update your security credentials" },
                    { icon: Bell, title: "Notification Settings", desc: "Manage how we contact you" },
                    { icon: Shield, title: "Privacy Preferences", desc: "Control your data visibility" }
                  ].map((item, i) => (
                    <button key={i} className="group w-full flex items-center justify-between p-5 hover:bg-white/80 rounded-3xl transition-all border border-transparent hover:border-white">
                      <div className="flex items-center gap-4 text-left">
                        <div className="bg-gray-100 group-hover:bg-green-100 p-3 rounded-2xl transition-colors">
                          <item.icon size={20} className="text-gray-500 group-hover:text-[#2E7D32]" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-800">{item.title}</div>
                          <div className="text-xs text-gray-400 font-medium">{item.desc}</div>
                        </div>
                      </div>
                      <Edit size={16} className="text-gray-300 group-hover:text-[#2E7D32]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Edit Profile Modal - Glass Style */}
      <Modal
        isOpen={showEditModal}
        onClose={() => !saveLoading && setShowEditModal(false)}
        title="Edit Profile"
        size="md"
      >
        <form onSubmit={handleSaveChanges} className="p-2">
          <div className="space-y-5">
            <Input 
              label="Full Name" 
              value={editForm.name} 
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="rounded-2xl bg-gray-50/50" 
              required 
              disabled={saveLoading}
            />
            <Input 
              label="Email" 
              type="email" 
              value={profileData.email} 
              className="rounded-2xl bg-gray-100 text-gray-400 cursor-not-allowed" 
              disabled 
            />
            <Input 
              label="Phone" 
              value={editForm.phone} 
              onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
              placeholder="Contoh: +62812345678"
              className="rounded-2xl bg-gray-50/50" 
              disabled={saveLoading}
            />
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Address</label>
              <textarea
                value={editForm.address}
                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                placeholder="Masukkan alamat lengkap pengiriman"
                rows={3}
                className="w-full px-5 py-4 border border-gray-100 bg-gray-50/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent font-medium text-sm transition-all disabled:opacity-50"
                disabled={saveLoading}
              />
            </div>
          </div>

          <div className="flex gap-4 mt-10">
            <Button
              type="button"
              variant="outline"
              className="rounded-2xl py-4 flex-1 font-bold border-gray-100"
              onClick={() => setShowEditModal(false)}
              disabled={saveLoading}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary" 
              disabled={saveLoading}
              className="rounded-2xl py-4 flex-1 font-bold bg-[#2E7D32] shadow-lg shadow-green-100 flex items-center justify-center gap-2"
            >
              {saveLoading ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  <span>Saving...</span>
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
}