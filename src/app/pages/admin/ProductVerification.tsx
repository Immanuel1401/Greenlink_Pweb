import { useEffect, useState } from "react";
import { AdminLayout } from "../../components/AdminLayout";
import { Check, X, Clock, Loader2, Package, Eye } from "lucide-react";
import { supabase } from "../../data/supabaseClient";


interface Product {
  id: string | number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  vendor_name: string;
  description: string;
  approval_status: "pending" | "approved" | "rejected";
}

export function ProductVerification() {
  const [pendingProducts, setPendingProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionId, setActionId] = useState<string | number | null>(null);

  // 1. READ: Ambil semua produk yang statusnya masih 'pending'
  const fetchPendingProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("approval_status", "pending")
        .order("id", { ascending: false }); // Produk terbaru muncul paling atas

      if (error) throw error;

      if (data) {
        const formatted = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          price: p.price || 0,
          stock: p.stock || 0,
          category: p.category || "Eco Product",
          image: p.image || "",
          vendor_name: p.vendor_name || "Unknown Vendor",
          description: p.description || "Tidak ada deskripsi produk.",
          approval_status: p.approval_status || "pending",
        }));
        setPendingProducts(formatted);
      }
    } catch (err) {
      console.error("Gagal memuat data verifikasi admin:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  // 2. UPDATE: Fungsi untuk mengubah status produk (Approve / Reject)
  const handleVerification = async (id: string | number, status: "approved" | "rejected") => {
  // TAMBAHKAN VALIDASI KONFIRMASI INI
  const pesanKonfirmasi = status === "approved" 
    ? "Apakah Anda yakin ingin MENYETUJUI produk ini untuk tayang di katalog publik?" 
    : "Apakah Anda yakin ingin MENOLAK pengajuan produk ini?";
    
  if (!window.confirm(pesanKonfirmasi)) return; // Jika admin klik 'Cancel', batalkan eksekusi query

  try {
    setActionId(id);
    const { error } = await supabase
      .from("products")
      .update({ approval_status: status })
      .eq("id", id);

    if (error) throw error;

    setPendingProducts((prev) => prev.filter((product) => product.id !== id));
  } catch (err) {
    console.error(`Gagal melakukan verifikasi ${status}:`, err);
    alert("Gagal memperbarui status verifikasi produk.");
  } finally {
    setActionId(null);
  }
};

  return (
    <AdminLayout>
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Product Verification</h1>
          <p className="text-sm text-gray-600 mt-1">
            Tinjau, setujui, atau tolak produk ramah lingkungan yang diajukan oleh para vendor
          </p>
        </div>

        {/* TAMPILAN LOADING UTAMA */}
        {loading ? (
          <div className="text-center py-20 text-gray-400 flex flex-col items-center justify-center gap-2">
            <Loader2 className="animate-spin text-[#2196F3]" size={40} />
            <p className="font-medium text-sm">Menghubungkan ke antrean moderasi server...</p>
          </div>
        ) : pendingProducts.length > 0 ? (
          <div className="space-y-4">
            {pendingProducts.map((product) => (
              <div 
                key={product.id} 
                className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 hover:shadow-md transition-all duration-300"
              >
                {/* Bagian Info Kiri: Foto & Detail Konten */}
                <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
                  {/* Kondisi Gambar / Blank Placeholder */}
                  <div className="w-24 h-24 rounded-2xl bg-gray-50 border border-gray-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[11px] font-black text-gray-300 tracking-widest leading-none text-center select-none bg-gray-50 uppercase p-2 break-all">
                        BLANK
                      </div>
                    )}
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-[10px] font-black text-[#2E7D32] bg-green-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
                        {product.category}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400">
                        by <span className="text-gray-700 font-black">{product.vendor_name}</span>
                      </span>
                    </div>
                    
                    <h3 className="font-black text-xl text-gray-900 tracking-tight mt-1">{product.name}</h3>
                    
                    <div className="flex gap-4 text-xs font-bold text-gray-500 pt-0.5">
                      <p>Harga: <span className="text-[#2E7D32] font-black">Rp {product.price.toLocaleString("id-ID")}</span></p>
                      <p>Stok Gudang: <span className="text-gray-800 font-black">{product.stock} pcs</span></p>
                    </div>

                    <p className="text-xs text-gray-400 font-medium line-clamp-2 pt-2 bg-gray-50/50 p-2.5 rounded-xl border border-gray-50/50">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Bagian Aksi Kanan: Tombol Approve & Reject */}
                <div className="flex sm:flex-row gap-2 w-full lg:w-auto border-t lg:border-t-0 pt-4 lg:pt-0 shrink-0">
                  <button
                    onClick={() => handleVerification(product.id, "rejected")}
                    disabled={actionId !== null}
                    className="flex-1 lg:flex-none px-5 py-3 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                  >
                    {actionId === product.id ? <Loader2 className="animate-spin" size={14} /> : <X size={14} />}
                    Tolak
                  </button>
                  <button
                    onClick={() => handleVerification(product.id, "approved")}
                    disabled={actionId !== null}
                    className="flex-1 lg:flex-none px-5 py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 disabled:opacity-50"
                  >
                    {actionId === product.id ? <Loader2 className="animate-spin" size={14} /> : <Check size={14} />}
                    Setujui
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* STATE KOSONG: ANTREEAN AMAN */
          <div className="bg-white border border-dashed border-gray-200 rounded-[2.5rem] text-center py-20 text-gray-400 flex flex-col items-center justify-center">
            <div className="p-4 bg-green-50 text-green-500 rounded-full mb-3">
              <Clock size={36} />
            </div>
            <h3 className="font-black text-xl text-gray-700 tracking-tight">Semua Bersih!</h3>
            <p className="text-sm max-w-xs mt-1 font-medium">Tidak ada produk baru dari vendor yang memerlukan verifikasi moderasi saat ini.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}