import { useEffect, useState } from "react";
import { AdminLayout } from "../../components/AdminLayout";
import { StatCard } from "../../components/StatCard";
import { Package, CheckCircle, XCircle, Clock, Loader2, RotateCcw } from "lucide-react";
import { supabase } from "../../data/supabaseClient";

interface Product {
  id: string | number;
  name: string;
  image: string;
  vendor_name: string; // Menggunakan struktur database riil
  category: string;
  price: number;
  approvalStatus: "pending" | "approved" | "rejected";
}

export function AdminDashboard() {
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [undoLoadingId, setUndoLoadingId] = useState<string | number | null>(null);

  // Fungsi untuk menarik data dari tabel 'products'
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*");

      if (error) throw error;

      if (data) {
        const formattedProducts = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          image: p.image || "", // Biarkan kosong string jika tidak ada gambar
          vendor_name: p.vendor_name || p.vendor || "Unknown Vendor",
          category: p.category || "Eco Product",
          price: p.price || 0,
          approvalStatus: p.approval_status || "pending"
        }));
        setProductsList(formattedProducts);
      }
    } catch (err) {
      console.error("Gagal mengambil data produk untuk admin dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // FUNGSI ANDALAN: Membatalkan kesalahan klik verifikasi (Undo Aksi)
  const handleUndoVerification = async (productId: string | number) => {
    if (!window.confirm("Apakah Anda ingin membatalkan verifikasi produk ini dan mengembalikannya ke antrean pending?")) return;
    
    try {
      setUndoLoadingId(productId);
      const { error } = await supabase
        .from("products")
        .update({ approval_status: "pending" })
        .eq("id", productId);

      if (error) throw error;
      
      // Sinkronkan state data lokal setelah sukses update database
      setProductsList((prev) => 
        prev.map((p) => p.id === productId ? { ...p, approvalStatus: "pending" } : p)
      );
    } catch (err) {
      console.error("Gagal melakukan pembatalan verifikasi:", err);
      alert("Gagal membatalkan status verifikasi.");
    } finally {
      setUndoLoadingId(null);
    }
  };

  // Hitung statistik secara dinamis berdasarkan data terbaru dari Supabase
  const pendingProducts = productsList.filter((p) => p.approvalStatus === "pending");
  const pendingCount = pendingProducts.length;
  const approvedProducts = productsList.filter((p) => p.approvalStatus === "approved");
  const approvedCount = approvedProducts.length;
  const rejectedProducts = productsList.filter((p) => p.approvalStatus === "rejected");
  const rejectedCount = rejectedProducts.length;
  const totalCount = productsList.length;

  // Dapatkan daftar aktivitas terbaru (Ambil gabungan barang approved & rejected)
  const recentActivities = productsList
    .filter((p) => p.approvalStatus !== "pending")
    .slice(-3) // Ambil 3 data paling bontot/terbaru
    .reverse();

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Kelola dan verifikasi produk yang diajukan vendor
            </p>
          </div>
          {loading && (
            <div className="flex items-center gap-2 text-sm text-gray-400 font-medium bg-white/50 px-4 py-2 rounded-full border border-gray-100">
              <Loader2 className="animate-spin text-[#2196F3]" size={18} />
              Syncing database...
            </div>
          )}
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Products" value={loading ? "..." : totalCount} icon={Package} color="#2196F3" />
          <StatCard title="Pending Verification" value={loading ? "..." : pendingCount} icon={Clock} color="#FF9800" />
          <StatCard title="Approved Products" value={loading ? "..." : approvedCount} icon={CheckCircle} color="#4CAF50" />
          <StatCard title="Rejected Products" value={loading ? "..." : rejectedCount} icon={XCircle} color="#F44336" />
        </div>

        {/* Pending Products Overview */}
        <div className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.01)] border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Pending Product Verification
          </h2>
          
          {loading ? (
            <div className="text-center py-8 text-gray-400 flex flex-col items-center justify-center gap-2">
              <Loader2 className="animate-spin text-gray-300" size={32} />
              <p className="text-sm">Memuat daftar verifikasi produk...</p>
            </div>
          ) : pendingCount > 0 ? (
            <div className="space-y-4">
              {pendingProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors"
                >
                  {/* Tampilan Gambar / Logo Tulisan BLANK */}
                  <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[8px] font-black text-gray-300 tracking-wider leading-none text-center select-none bg-gray-50 uppercase p-1 break-all">
                        BLANK
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-md">{product.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      by <span className="font-bold text-gray-700">{product.vendor_name}</span> • {product.category}
                    </p>
                    <p className="text-xs text-[#2E7D32] font-bold mt-1">
                      Rp {product.price.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <span className="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-xl text-xs font-bold tracking-tight">
                    Pending Review
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-500">
              <Clock size={40} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm font-medium">No pending products for verification</p>
            </div>
          )}
        </div>

        {/* Recent Activity (Sekarang Dinamis & Interaktif!) */}
        <div className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.01)] border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Action Logs</h2>
          
          {loading ? (
            <p className="text-center py-4 text-xs text-gray-400">Memuat log riwayat...</p>
          ) : recentActivities.length > 0 ? (
            <div className="space-y-3">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-3 text-sm">
                    {activity.approvalStatus === "approved" ? (
                      <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <p className="text-gray-900 text-sm">
                        <span className="font-bold text-gray-800">{activity.name}</span>{" "}
                        {activity.approvalStatus === "approved" ? (
                          <span className="text-green-600 font-medium">telah disetujui</span>
                        ) : (
                          <span className="text-red-600 font-medium">telah ditolak</span>
                        )}
                      </p>
                      <p className="text-gray-400 text-[10px] uppercase font-bold tracking-wider mt-0.5">by {activity.vendor_name}</p>
                    </div>
                  </div>

                  {/* TOMBOL BATALKAN SALAH KLIK (UNDO LOGIC) */}
                  <button
                    onClick={() => handleUndoVerification(activity.id)}
                    disabled={undoLoadingId !== null}
                    className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-blue-600 hover:bg-blue-50 bg-gray-50 px-3 py-2 rounded-xl transition-all disabled:opacity-50"
                    title="Kembalikan barang ke antrean pending"
                  >
                    {undoLoadingId === activity.id ? (
                      <Loader2 className="animate-spin" size={12} />
                    ) : (
                      <RotateCcw size={12} />
                    )}
                    <span>Undo</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-4 text-sm text-gray-400">Belum ada aktivitas verifikasi produk hari ini.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}