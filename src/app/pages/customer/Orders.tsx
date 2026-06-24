import { useEffect, useState } from "react";
import { CustomerLayout } from "../../components/CustomerLayout";
import { supabase } from "../../data/supabaseClient";
import { Loader2, Receipt, CheckCircle2, Calendar, Hash } from "lucide-react";
import { motion } from "motion/react";

interface Order {
  id: string | number;
  created_at: string;
  product_name: string;
  price: number;
  quantity: number;
  total_amount: number;
  status: string;
  image: string;
  tracking_number: string; // Tambahkan field tracking_number hasil sinkronisasi database
}

export function CustomerOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // READ: Ambil riwayat belanja khusus customer yang sedang login
  const fetchMyOrders = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Ambil seluruh field transaksi termasuk tracking_number riil dari database
      const { data, error } = await supabase
        .from("transactions")
        .select("id, created_at, product_name, price, quantity, total_amount, status, image, tracking_number")
        .eq("customer_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      if (data) {
        const formatted = data.map((t: any) => ({
          id: t.id,
          created_at: t.created_at,
          product_name: t.product_name,
          price: t.price,
          quantity: t.quantity,
          total_amount: t.total_amount,
          status: t.status || "paid",
          image: t.image || "",
          tracking_number: t.tracking_number || `GL-${String(t.id).slice(0, 6).toUpperCase()}` // Fallback unik jika kolom kosong
        }));
        setOrders(formatted);
      }
    } catch (err) {
      console.error("Gagal memuat pesanan customer:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  return (
    <CustomerLayout>
      {/* BACKGROUND AREA (Pastel Gradient Aurora) */}
      <div 
        className="min-h-screen w-full relative overflow-hidden p-6 md:p-10"
        style={{ 
          backgroundColor: "#F9F8F3", 
          backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)` 
        }}
      >
        <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[100px] -z-10" style={{ backgroundColor: "#52B69A50" }} />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          {/* Header */}
          <div className="flex items-end gap-4 mb-10">
            <div className="bg-[#2E7D32] p-3 rounded-2xl shadow-lg shadow-green-100">
              <Receipt className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">My Orders</h1>
              <p className="text-gray-500 font-medium">Lacak riwayat nota pesanan produk ramah lingkunganmu</p>
            </div>
          </div>

          {/* LIST PESANAN */}
          {loading ? (
            <div className="text-center py-20 text-gray-400 flex flex-col items-center justify-center gap-2">
              <Loader2 className="animate-spin text-[#2E7D32]" size={40} />
              <p className="font-medium text-sm">Mengumpulkan arsip nota belanja...</p>
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-4">
              {orders.map((order) => (
                <div 
                  key={order.id}
                  className="bg-white/70 backdrop-blur-xl rounded-[2rem] border border-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_15px_40px_rgba(0,0,0,0.01)] transition-all hover:shadow-md"
                >
                  {/* Gabungkan Gambar Produk dengan Info Detail Text */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 flex-1">
                    
                    {/* MINI IMAGE PLACEHOLDER / SINKRONISASI BLANK */}
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border border-gray-100 bg-gray-50/50 flex-shrink-0 flex items-center justify-center">
                      {order.image ? (
                        <img src={order.image} alt={order.product_name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 text-[9px] font-black text-gray-300 tracking-wider text-center select-none">
                          BLANK
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-400 text-xs font-bold">
                        <div className="flex items-center gap-1">
                          <Calendar size={13} />
                          <span>
                            {new Date(order.created_at).toLocaleDateString("id-ID", {
                              day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
                            })}
                          </span>
                        </div>
                        <span className="text-gray-200 hidden sm:inline">•</span>
                        <div className="flex items-center gap-0.5 text-[#2E7D32] bg-[#DCFCE7]/40 px-2 py-0.5 rounded-md font-black">
                          <Hash size={12} />
                          <span>{order.tracking_number}</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-black text-xl text-gray-900 tracking-tight leading-tight">{order.product_name}</h3>
                        <p className="text-xs font-bold text-gray-400 mt-0.5">
                          Harga Satuan: <span className="text-gray-600">Rp {order.price.toLocaleString("id-ID")}</span>
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 text-gray-600 rounded-xl text-xs font-black">
                        Total Pembelian: {order.quantity} pcs
                      </div>
                    </div>
                  </div>

                  {/* Sisi Kanan: Total Harga & Status Paid */}
                  <div className="flex flex-row sm:flex-col justify-between sm:items-end sm:text-right border-t sm:border-t-0 pt-4 sm:pt-0 border-gray-100 min-w-[150px]">
                    <div>
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Bayar</span>
                      <span className="text-xl font-black text-[#2E7D32]">
                        Rp {order.total_amount.toLocaleString("id-ID")}
                      </span>
                    </div>

                    <div className="mt-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 border border-green-100 rounded-full text-xs font-black uppercase tracking-wider">
                        <CheckCircle2 size={12} /> {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/50 backdrop-blur-md border border-dashed border-gray-200 rounded-[2.5rem] text-center py-20 text-gray-400 flex flex-col items-center justify-center">
              <Receipt size={48} className="text-gray-300 mb-3" />
              <h3 className="font-black text-xl text-gray-700 tracking-tight">Belum Ada Orders</h3>
              <p className="text-sm mt-1 max-w-xs font-medium">Kamu belum pernah memesan produk ramah lingkungan apa pun di GreenLink.</p>
            </div>
          )}
        </motion.div>
      </div>
    </CustomerLayout>
  );
}