import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { VendorLayout } from "../../components/VendorLayout";
import { Package, DollarSign, ShoppingCart, TrendingUp, Clock, Star, ArrowUpRight, Zap, AlertCircle, Loader2, DollarSignIcon, Coins } from "lucide-react";
import { motion } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { supabase } from "../../data/supabaseClient";

interface ChartData {
  month: string;
  sales: number;
}

interface PulseActivity {
  title: string;
  time: string;
  desc: string;
  icon: any;
}

export function VendorDashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  // State Metrik Kartu Analitik
  const [productCount, setProductCount] = useState<number>(0);
  const [totalSalesVolume, setTotalSalesVolume] = useState<number>(0);
  const [totalRevenue, setTotalRevenue] = useState<number>(0);
  const [pendingOrders, setPendingOrders] = useState<number>(0);

  // State Grafik Dinamis & Aktivitas Pulse Terbaru
  const [dynamicChartData, setDynamicChartData] = useState<ChartData[]>([]);
  const [pulseActivities, setPulseActivities] = useState<PulseActivity[]>([]);

  useEffect(() => {
    const fetchVendorAnalytics = async () => {
      try {
        setLoading(true);

        // 1. Ambil session user Vendor yang aktif login
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw new Error("Sesi vendor tidak ditemukan.");

        // 2. Ambil profil nama dari database
        const { data: profile } = await supabase
          .from("profiles")
          .select("name")
          .eq("id", user.id)
          .single();

        setUserName(profile?.name || user.email?.split("@")[0] || "Vendor Partner");

        // 3. AGREGASI KARTU 1: Hitung total produk milik vendor ini di tabel 'products'
        const { count: prodCount, error: prodError } = await supabase
          .from("products")
          .select("id", { count: "exact", head: true })
          .eq("vendor_id", user.id);

        if (!prodError) setProductCount(prodCount || 0);

        // 4. AGREGASI KARTU 2, 3, & 4: Ambil semua log transaksi dari tabel 'transactions'
        const { data: txData, error: txError } = await supabase
          .from("transactions")
          .select("id, created_at, price, quantity, total_amount, status, product_name")
          .eq("vendor_id", user.id);

        if (txError) throw txError;

        if (txData) {
          let totalQty = 0;
          let totalMoney = 0;
          let pendingTx = 0;

          txData.forEach((tx) => {
            totalQty += tx.quantity || 0;
            totalMoney += tx.total_amount || 0;
            if (tx.status === "pending") pendingTx += 1;
          });

          setTotalSalesVolume(totalQty);
          setTotalRevenue(totalMoney);
          setPendingOrders(pendingTx);

          // 5. MEMPROSES GRAFIK RECHARTS: Kelompokkan omzet berdasarkan nama bulan pengiriman
          const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const monthlyMap: { [key: string]: number } = {};

          // Inisialisasi 6 bulan terakhir default agar grafik tidak patah/kosong
          for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            monthlyMap[monthNames[d.getMonth()]] = 0;
          }

          // Masukkan kalkulasi uang masuk asli dari database ke peta bulan grafik
          txData.forEach((tx) => {
            const date = new Date(tx.created_at);
            const mName = monthNames[date.getMonth()];
            if (monthlyMap[mName] !== undefined) {
              monthlyMap[mName] += tx.total_amount || 0;
            }
          });

          const formattedChart: ChartData[] = Object.keys(monthlyMap).map((key) => ({
            month: key,
            sales: monthlyMap[key],
          }));
          setDynamicChartData(formattedChart);

          // 6. RECENT PULSE DATA: Buat log aktivitas dinamis dari baris transaksi paling anyar
          const latestTx = txData.slice(0, 3);
          const generatedActivities: PulseActivity[] = latestTx.map((tx, idx) => {
            const txDate = new Date(tx.created_at);
            const timeAgo = idx === 0 ? "Just now" : `${txDate.getDate()}/${txDate.getMonth() + 1}`;
            return {
              title: `Order #${String(tx.id).slice(0, 4).toUpperCase()}`,
              time: timeAgo,
              desc: `Sold ${tx.quantity}x ${tx.product_name}`,
              icon: ShoppingCart,
            };
          });

          // Fallback statis estetik jika tokomu benar-benar belum mendapatkan order pertama kali
          if (generatedActivities.length === 0) {
            setPulseActivities([
              { title: "Inventory", time: "System", desc: "Semua stok produk ramah lingkungan terpantau aman.", icon: AlertCircle },
              { title: "GreenLink Hub", time: "Ready", desc: "Toko aktif. Menunggu pesanan pertama dari customer.", icon: Zap }
            ]);
          } else {
            setPulseActivities(generatedActivities);
          }
        }

      } catch (err) {
        console.error("Gagal memuat analitik dasbor vendor:", err);
      } {
        setLoading(false);
      }
    };

    fetchVendorAnalytics();
  }, []);

  // Format pembulatan jutaan rupiah (e.g., Rp 42.500.000 menjadi 42.5M atau Rp 500.000 menjadi 500K)
  const formatRevenueCard = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(0) + "K";
    return num.toString();
  };

  return (
    <VendorLayout>
      <div 
        className="min-h-screen w-full relative overflow-hidden p-6 md:p-10"
        style={{ 
          backgroundColor: "#F9F8F3", 
          backgroundImage: `radial-gradient(at 0% 0%, #E0F2FE 0px, transparent 50%), radial-gradient(at 100% 100%, #DCFCE7 0px, transparent 50%)` 
        }}
      >
        <div className="fixed top-[-5%] right-[-5%] w-[700px] h-[700px] rounded-full blur-[110px] opacity-60 -z-10" style={{ backgroundColor: "#52B69A" }} />
        <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[90px] opacity-40 -z-10" style={{ backgroundColor: "#60A5FA" }} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-7xl mx-auto relative z-10"
        >
          {/* Top Greeting & Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <Zap className="text-[#52B69A]" size={20} fill="#52B69A" />
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#52B69A]">Vendor Analytics</span>
              </div>
              <h1 className="text-5xl font-black text-gray-900 tracking-tight leading-tight flex items-center gap-3">
                {loading ? (
                  <span className="flex items-center gap-2 text-3xl text-gray-400 font-medium">
                    <Loader2 className="animate-spin text-[#52B69A]" size={28} />
                    Loading vendor hub...
                  </span>
                ) : (
                  <>
                    Hello, <span className="text-[#2E7D32]">{userName}</span> 👋
                  </>
                )}
              </h1>
              <p className="text-gray-500 font-medium mt-1">Here's what's happening with your store today.</p>
            </div>
            <button 
              onClick={() => navigate("/vendor/orders")}
              className="bg-white/40 backdrop-blur-md border border-white p-4 rounded-2xl flex items-center gap-3 shadow-sm hover:bg-white transition-all group"
            >
               <div className="bg-[#2E7D32] p-2 rounded-xl text-white">
                  <TrendingUp size={18} />
               </div>
               <span className="text-sm font-bold text-gray-700">View Full Orders</span>
            </button>
          </div>

          {/* Stat Cards - Penghitungan Agregat Riil Database */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              { t: "Products", v: loading ? "..." : String(productCount).padStart(2, "0"), i: Package, c: "#2E7D32", g: "Items Active" },
              { t: "Sales", v: loading ? "..." : String(totalSalesVolume), i: ShoppingCart, c: "#F59E0B", g: "Units Sold" },
              { t: "Revenue", v: loading ? "..." : `Rp ${formatRevenueCard(totalRevenue)}`, i: Coins, c: "#52B69A", g: "Gross Earnings" },
              { t: "Orders Pending", v: loading ? "..." : String(pendingOrders).padStart(2, "0"), i: Clock, c: "#3B82F6", g: "Need Action" }
            ].map((s, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white/50 backdrop-blur-lg border border-white p-7 rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)]"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 rounded-2xl" style={{ backgroundColor: `${s.c}15`, color: s.c }}>
                    <s.i size={24} />
                  </div>
                  <span className="text-[10px] font-black px-2 py-1 rounded-lg bg-gray-50 text-gray-400 uppercase tracking-wider">
                    {s.g}
                  </span>
                </div>
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{s.t}</h3>
                <div className="text-3xl font-black text-gray-900 tracking-tight">{s.v}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Area Chart - Terkoneksi Tren Bulanan Riil */}
            <div className="lg:col-span-2 bg-white/70 backdrop-blur-2xl rounded-[3rem] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.05)] p-10 border border-white">
              <div className="flex items-center justify-between mb-10">
                 <div>
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Revenue Stream</h2>
                    <p className="text-sm text-gray-400 font-medium">Monthly earnings tracking chart</p>
                 </div>
              </div>
              
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dynamicChartData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#52B69A" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#52B69A" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 700 }}
                      dy={10}
                    />
                    <YAxis hide />
                    <Tooltip 
                      formatter={(value: any) => [`Rp ${Number(value).toLocaleString("id-ID")}`, "Revenue"]}
                      contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '15px' }}
                      itemStyle={{ fontWeight: 'bold', color: '#2E7D32' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#52B69A" 
                      strokeWidth={4} 
                      fillOpacity={1} 
                      fill="url(#colorSales)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Side Card: Activities & Highlights Dinamis Dari Database */}
            <div className="bg-[#2E7D32] rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-green-200 flex flex-col justify-between">
               <div className="absolute top-[-10%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-2xl" />
               <div>
                 <h2 className="text-xl font-black mb-8 relative z-10 flex items-center gap-2">
                    Recent Pulse <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                 </h2>
                 
                 <div className="space-y-8 relative z-10">
                    {pulseActivities.map((act, i) => (
                      <div key={i} className="flex gap-4">
                         <div className="bg-white/20 p-3 rounded-2xl h-fit backdrop-blur-md">
                            <act.icon size={18} />
                         </div>
                         <div>
                            <div className="flex items-center gap-2">
                               <p className="font-bold text-sm">{act.title}</p>
                               <span className="text-[10px] opacity-60 font-medium">{act.time}</span>
                            </div>
                            <p className="text-xs text-green-100/70 mt-0.5 leading-relaxed">{act.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
               </div>

               <button 
                onClick={() => navigate("/vendor/orders")}
                className="w-full mt-12 py-4 bg-white text-[#2E7D32] font-black rounded-2xl text-sm shadow-xl hover:bg-green-50 transition-colors flex items-center justify-center gap-2 relative z-10"
               >
                  Check All Orders <ArrowUpRight size={16} />
               </button>
            </div>
          </div>
        </motion.div>
      </div>
    </VendorLayout>
  );
}