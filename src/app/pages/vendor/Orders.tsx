import { useEffect, useState } from "react";
import { VendorLayout } from "../../components/VendorLayout";
import { StatusBadge } from "../../components/StatusBadge";
import { motion } from "motion/react";
import { ShoppingCart, Package, Loader2 } from "lucide-react";
import { supabase } from "../../data/supabaseClient";

interface DBTransaction {
  id: string | number;
  created_at: string;
  product_name: string;
  price: number;
  quantity: number;
  total_amount: number;
  customer_name: string;
  status: "pending" | "paid" | "completed" | "cancelled";
  tracking_number?: string;
}

export function VendorOrders() {
  const [transactions, setTransactions] = useState<DBTransaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [updatingId, setUpdatingId] = useState<string | number | null>(null);

  // 1. READ: Tarik log pesanan masuk dari Supabase khusus untuk ID Vendor yang sedang login
  const fetchVendorOrders = async () => {
    try {
      setLoading(true);
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw new Error("Sesi login vendor berakhir.");

      const { data, error } = await supabase
        .from("transactions")
        .select("id, created_at, product_name, price, quantity, total_amount, customer_name, status, tracking_number")
        .eq("vendor_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (data) setTransactions(data as DBTransaction[]);
    } catch (err) {
      console.error("Gagal memuat daftar pesanan masuk vendor:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorOrders();
  }, []);

  // 2. UPDATE: Ubah status transaksi di Supabase saat drop-down select diganti vendor
  const handleStatusChange = async (orderId: string | number, newStatus: string) => {
    try {
      setUpdatingId(orderId);

      // Tembak update status ke baris transaksi terpilih di database
      const { error } = await supabase
        .from("transactions")
        .update({ status: newStatus })
        .eq("id", orderId);

      if (error) throw error;

      // Update state lokal React secara instan agar UI tidak perlu reload penuh
      setTransactions((prev) =>
        prev.map((tx) => (tx.id === orderId ? { ...tx, status: newStatus as any } : tx))
      );
    } catch (err) {
      console.error("Gagal memperbarui status transaksi:", err);
      alert("Gagal merubah status pesanan ke server.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <VendorLayout>
      {/* BACKGROUND AREA (Beige + Aurora Gradient & Blobs) */}
      <div 
        className="min-h-screen w-full relative overflow-hidden p-4 md:p-8"
        style={{ 
          backgroundColor: "#F9F8F3",
          backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)`
        }}
      >
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[90px] -z-10" style={{ backgroundColor: "#52B69A99" }} />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[90px] -z-10" style={{ backgroundColor: "#52B69A80" }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto relative z-10"
        >
          {/* Header Section */}
          <div className="flex items-end gap-4 mb-10">
             <div className="bg-[#2E7D32] p-3 rounded-2xl shadow-lg shadow-green-100">
                <ShoppingCart className="text-white" size={32} />
             </div>
             <div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">Manage Orders</h1>
                <p className="text-gray-500 font-medium">Monitor and update your customer transactions</p>
             </div>
          </div>

          {/* Table Container - Glassmorphism Style */}
          <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden border border-white">
            {loading ? (
              <div className="text-center py-20 text-gray-400 flex flex-col items-center justify-center gap-2">
                <Loader2 className="animate-spin text-[#2E7D32]" size={36} />
                <p className="font-bold text-xs uppercase tracking-widest text-gray-400">Loading Order Records...</p>
              </div>
            ) : transactions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-white/40 border-b border-gray-100/50">
                      <th className="text-left py-6 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Order/Tracking ID</th>
                      <th className="text-left py-6 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Customer</th>
                      <th className="text-left py-6 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Products Ordered</th>
                      <th className="text-left py-6 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Total Revenue</th>
                      <th className="text-left py-6 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                      <th className="text-center py-6 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, index) => (
                      <motion.tr
                        key={tx.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="group border-b border-gray-50 last:border-0 hover:bg-white/80 transition-colors"
                      >
                        {/* ID Pelacakan / Nota */}
                        <td className="py-6 px-8 font-black text-sm">
                          <span className="text-[#2E7D32] block">#ORD-{String(tx.id).slice(0, 6).toUpperCase()}</span>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight block mt-1">
                            {tx.tracking_number || "NO TRACKING"}
                          </span>
                        </td>
                        
                        {/* Nama Pembeli */}
                        <td className="py-6 px-8 text-gray-800 font-bold text-sm">
                          {tx.customer_name}
                        </td>

                        {/* Detail Nama Produk & Qty Terjual */}
                        <td className="py-6 px-8">
                          <div className="flex items-center gap-2 text-sm font-black text-gray-800">
                            <Package size={14} className="text-[#52B69A]" />
                            <span className="line-clamp-1">{tx.product_name}</span>
                            <span className="bg-gray-100 px-2 py-0.5 rounded-lg text-[10px] font-black text-gray-400 shrink-0">
                              x{tx.quantity}
                            </span>
                          </div>
                        </td>

                        {/* Nominal Dana Masuk */}
                        <td className="py-6 px-8 font-black text-gray-900 text-sm">
                          Rp {tx.total_amount.toLocaleString("id-ID")}
                        </td>

                        {/* Badge Status Indikator */}
                        <td className="py-6 px-8">
                          <StatusBadge status={tx.status} />
                        </td>

                        {/* Selektor Kontrol Pengubah Status */}
                        <td className="py-6 px-8 text-center">
                          <div className="flex items-center justify-center gap-2">
                            {updatingId === tx.id ? (
                              <Loader2 className="animate-spin text-[#2E7D32]" size={16} />
                            ) : (
                              <select
                                value={tx.status}
                                onChange={(e) => handleStatusChange(tx.id, e.target.value)}
                                className="bg-gray-50/50 border border-gray-100 p-2.5 rounded-xl text-xs font-black text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] transition-all cursor-pointer hover:bg-white shadow-sm"
                              >
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 font-medium text-sm">
                Belum ada rincian pesanan produk masuk dari pembeli.
              </div>
            )}
            
            {/* Table Footer Info */}
            <div className="bg-white/40 p-6 border-t border-gray-50 text-center">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Showing {transactions.length} real-time records from database
               </p>
            </div>
          </div>
        </motion.div>
      </div>
    </VendorLayout>
  );
}