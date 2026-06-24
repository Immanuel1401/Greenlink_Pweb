import { useEffect, useState } from "react";
import { useNavigate } from "react-router"; // Mengatur arah klik tombol menu
import { CustomerLayout } from "../../components/CustomerLayout";
import { ShoppingBag, Clock, CheckCircle, Zap, ArrowUpRight, ShoppingCart, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { supabase } from "../../data/supabaseClient";

interface DBOrder {
  id: string | number;
  created_at: string;
  total_amount: number;
  status: string;
}

export function CustomerDashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  
  // State untuk menampung metrik analitik riil
  const [recentOrders, setRecentOrders] = useState<DBOrder[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // 1. Ambil sesi otentikasi user aktif
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw new Error("Sesi pengguna tidak ditemukan.");

        // 2. Ambil profil nama dari database
        const { data: profile } = await supabase
          .from("profiles")
          .select("name")
          .eq("id", user.id)
          .single();

        if (profile && profile.name) {
          setUserName(profile.name);
        } else {
          setUserName(user.email?.split("@")[0] || "Shopper");
        }

        // 3. READ: Ambil log riwayat pembelian riil dari tabel transactions
        const { data: txData, error: txError, count } = await supabase
          .from("transactions")
          .select("id, created_at, total_amount, status", { count: "exact" })
          .eq("customer_id", user.id)
          .order("created_at", { ascending: false });

        if (txError) throw txError;

        setTotalCount(count || 0);
        
        if (txData) {
          // Ambil maksimal 3 baris data pesanan paling anyar untuk preview tabel dasbor
          setRecentOrders(txData.slice(0, 3));
        }

      } catch (err) {
        console.error("Gagal memuat data analitik dasbor customer:", err);
        setUserName("Shopper");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <CustomerLayout>
      {/* BACKGROUND AREA */}
      <div 
        className="min-h-screen w-full relative overflow-hidden p-6 md:p-10"
        style={{ 
          backgroundColor: "#F9F8F3", 
          backgroundImage: `radial-gradient(at 0% 0%, #E0F2FE 0px, transparent 50%), radial-gradient(at 100% 100%, #DCFCE7 0px, transparent 50%)` 
        }}
      >
        <div className="fixed top-[-5%] right-[-5%] w-[650px] h-[650px] rounded-full blur-[110px] opacity-60 -z-10" style={{ backgroundColor: "#52B69A" }} />
        <div className="fixed bottom-[-10%] left-[-10%] w-[450px] h-[450px] rounded-full blur-[90px] opacity-40 -z-10" style={{ backgroundColor: "#60A5FA" }} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-7xl mx-auto relative z-10"
        >
          {/* Top Greeting & Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <Zap className="text-[#52B69A]" size={20} fill="#52B69A" />
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#52B69A]">Shopper Analytics</span>
              </div>
              <h1 className="text-5xl font-black text-gray-900 tracking-tight leading-tight flex items-center gap-3">
                {loading ? (
                  <span className="flex items-center gap-2 text-3xl text-gray-400 font-medium">
                    <Loader2 className="animate-spin text-[#52B69A]" size={28} />
                    Loading profile...
                  </span>
                ) : (
                  <>
                    Hello, <span className="text-[#2E7D32]">{userName}</span> 👋
                  </>
                )}
              </h1>
              <p className="text-gray-500 font-medium mt-1">Here's what's happening with your sustainable shopping journey.</p>
            </div>
            
            {/* Navigasi Interaktif ke Katalog Toko */}
            <button 
              onClick={() => navigate("/customer/products")}
              className="bg-white/40 backdrop-blur-md border border-white p-4 rounded-2xl flex items-center gap-3 shadow-sm hover:bg-white transition-all group"
            >
               <div className="bg-[#2E7D32] p-2 rounded-xl text-white">
                  <ShoppingCart size={18} />
               </div>
               <span className="text-sm font-bold text-gray-700">Continue Shopping</span>
            </button>
          </div>

          {/* Stat Cards - Penghitungan Dinamis Berdasarkan Data Riil */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div whileHover={{ y: -8 }} className="bg-white/50 backdrop-blur-lg border border-white p-8 rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)] transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 rounded-2xl bg-[#2E7D32]/10 text-[#2E7D32]"><ShoppingBag size={28} /></div>
                <span className="text-[10px] font-black px-3 py-1.5 rounded-xl bg-white/80 text-gray-400 shadow-sm border border-gray-50 uppercase tracking-widest">History</span>
              </div>
              <h3 className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Total Orders</h3>
              <div className="text-4xl font-black text-gray-900 tracking-tighter">{loading ? "..." : totalCount}</div>
            </motion.div>

            <motion.div whileHover={{ y: -8 }} className="bg-white/50 backdrop-blur-lg border border-white p-8 rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)] transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 rounded-2xl bg-amber-500/10 text-amber-500"><Clock size={28} /></div>
                <span className="text-[10px] font-black px-3 py-1.5 rounded-xl bg-white/80 text-gray-400 shadow-sm border border-gray-50 uppercase tracking-widest">In Transit</span>
              </div>
              <h3 className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Active Orders</h3>
              {/* Karena transaksi default kita langsung lunas 'paid', kita set 0 atau bisa kamu kembangkan status transitnya */}
              <div className="text-4xl font-black text-gray-900 tracking-tighter">0</div>
            </motion.div>

            <motion.div whileHover={{ y: -8 }} className="bg-white/50 backdrop-blur-lg border border-white p-8 rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)] transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 rounded-2xl bg-[#52B69A]/10 text-[#52B69A]"><CheckCircle size={28} /></div>
                <span className="text-[10px] font-black px-3 py-1.5 rounded-xl bg-white/80 text-gray-400 shadow-sm border border-gray-50 uppercase tracking-widest">Delivered</span>
              </div>
              <h3 className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Completed</h3>
              <div className="text-4xl font-black text-gray-900 tracking-tighter">{loading ? "..." : totalCount}</div>
            </motion.div>
          </div>

          {/* Recent Orders - Glassmorphism Table Design */}
          <div className="bg-white/70 backdrop-blur-2xl rounded-[3rem] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.05)] p-10 border border-white">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Recent Orders</h2>
                <p className="text-sm text-gray-400 font-medium mt-1">Track your latest eco-friendly purchases</p>
              </div>
              <button 
                onClick={() => navigate("/customer/orders")}
                className="text-[#2E7D32] text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:underline"
              >
                View All <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="overflow-x-auto">
              {loading ? (
                <p className="text-center py-6 text-sm text-gray-400 font-medium">Memuat rangkuman aktivitas...</p>
              ) : recentOrders.length > 0 ? (
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100/50">
                      <th className="text-left py-6 px-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Order ID</th>
                      <th className="text-left py-6 px-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Date</th>
                      <th className="text-left py-6 px-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Total Amount</th>
                      <th className="text-center py-6 px-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <motion.tr 
                        key={order.id}
                        whileHover={{ backgroundColor: "rgba(255,255,255,0.4)" }}
                        className="border-b border-gray-50/50 last:border-0 transition-colors group"
                      >
                        <td className="py-7 px-4 font-black text-[#2E7D32] text-sm">#ORD-{String(order.id).padStart(3, "0")}</td>
                        <td className="py-7 px-4 text-gray-500 font-bold text-xs uppercase tracking-tighter">
                          {new Date(order.created_at).toLocaleDateString("id-ID", {
                            year: "numeric", month: "2-digit", day: "2-digit"
                          })}
                        </td>
                        <td className="py-7 px-4 font-black text-gray-800 text-sm">Rp {order.total_amount.toLocaleString("id-ID")}</td>
                        <td className="py-7 px-4 text-center">
                          <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/20 shadow-sm">
                            {order.status}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="text-center py-10 text-gray-400 font-medium text-sm">
                  Belum ada riwayat transaksi belanja ekosistem hijau.
                </div>
              )}
            </div>
            
            {/* Table Footer */}
            <div className="mt-10 pt-10 border-t border-gray-50 text-center">
               <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">
                  © 2026 GreenLink Ecosystem • Sustainable Choice
               </p>
            </div>
          </div>
        </motion.div>
      </div>
    </CustomerLayout>
  );
}