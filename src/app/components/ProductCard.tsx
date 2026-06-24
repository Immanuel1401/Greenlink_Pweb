import { useState } from "react";
import { useNavigate } from "react-router"; // Mengatur perpindahan rute halaman penuh
import { ShoppingCart, Calendar, Leaf, ShieldAlert, Sparkles } from "lucide-react"; // Import ShieldAlert & Sparkles bawaan

interface ProductCardProps {
  id: string | number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  vendor_id: string;
  vendor_name: string;
  type?: "product" | "service";
  carbon_reduction?: string;
  environmental_impact?: string;
  sustainability_benefits?: string;
}

export function ProductCard({ 
  id, 
  name, 
  price, 
  stock, 
  category, 
  image, 
  vendor_id, 
  vendor_name, 
  type = "product", 
  carbon_reduction = "0.5 kg CO₂e", 
  environmental_impact = "Ramah lingkungan", 
  sustainability_benefits = "Mendukung ekonomi sirkular" 
}: ProductCardProps) {
  const navigate = useNavigate(); // Inisialisasi fungsi navigasi React Router

  // DETEKSI JENIS: Cek apakah item ini merupakan rumpun layanan jasa
  const isService = type === "service";

  // FUNGSI TRANSAKSI KILAT (Pembelian / Reservasi Jasa 1 Pcs)
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Biar gak ikut memicu pindah halaman detail

    if (stock <= 0) {
      alert(isService ? "Maaf, kuota layanan jasa ini sudah penuh!" : "Maaf, stok produk sudah habis!");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem("greenlink_cart") || "[]");
    const existingItemIndex = existingCart.findIndex((item: any) => item.id === id);

    if (existingItemIndex >= 0) {
      if (existingCart[existingItemIndex].quantity >= stock) {
        alert(
          isService 
            ? `Maaf, Anda tidak bisa memesan slot lagi. Batas maksimal reservasi adalah ${stock} slot.`
            : `Maaf, Anda tidak bisa menambah jumlah lagi. Batas maksimal stok adalah ${stock} pcs.`
        );
        return;
      }
      existingCart[existingItemIndex].quantity += 1;
    } else {
      existingCart.push({
        id,
        name,
        price,
        stock,
        category,
        image,
        vendor_id,
        vendor_name,
        type,
        quantity: 1 
      });
    }

    localStorage.setItem("greenlink_cart", JSON.stringify(existingCart));
    alert(isService ? `Sukses memasukkan ${name} ke daftar reservasi layanan!` : `Sukses memasukkan ${name} ke dalam keranjang belanja!`);
  };

  return (
    <div 
      onClick={() => navigate(`/customer/products/${id}`)} // Klik area kartu langsung pindah ke halaman detail penuh
      className="bg-white/70 backdrop-blur-md rounded-[2rem] border border-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.02)] flex flex-col justify-between h-[460px] group transition-all duration-300 hover:shadow-md cursor-pointer"
    >
      {/* BAGIAN ATAS: Gambar, Badge, Judul, dan Eco-Metrics */}
      <div>
        {/* AREA VISUAL GAMBAR */}
        <div className="h-44 w-full bg-gray-50/50 rounded-2xl overflow-hidden border border-gray-100 relative">
          {image ? (
            <img 
              src={image} 
              alt={name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-4 bg-gray-50 select-none">
              <div className="text-[24px] font-black text-gray-200/60 uppercase tracking-widest break-all leading-none text-center transform -rotate-3">
                BLANK
              </div>
            </div>
          )}
          
          {/* Badge Kategori Produk / Jasa */}
          <span 
            className={`absolute top-3 left-3 text-[9px] font-black bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm transition-colors ${
              isService ? "text-[#52B69A]" : "text-[#2E7D32]"
            }`}
          >
            {category}
          </span>

          {/* BADGE ESTIMASI KARBON (Mengambang di Kanan Atas Gambar) */}
          <span className="absolute top-3 right-3 text-[9px] font-black bg-[#E8F5E9]/90 text-[#2E7D32] backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm border border-green-100">
            <Leaf size={10} className="fill-[#2E7D32]" />
            {carbon_reduction}
          </span>
        </div>

        {/* INFORMASI UTAMA KONTEN */}
        <div className="mt-4 space-y-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            by <span className="text-gray-600 font-black">{vendor_name}</span>
          </p>
          <h3 className={`text-base font-black text-gray-800 tracking-tight line-clamp-2 leading-tight transition-colors ${
            isService ? "group-hover:text-[#52B69A]" : "group-hover:text-[#2E7D32]"
          }`}>
            {name}
          </h3>
        </div>

        {/* PANEL ECO-METRICS INTEGRATION */}
        <div className="mt-3 pt-2.5 border-t border-dashed border-gray-100 space-y-1.5">
          {/* Dampak Lingkungan */}
          <div className="flex items-center gap-2 text-left">
            <div className="p-1 rounded-md bg-amber-50 text-amber-600 shrink-0">
              <ShieldAlert size={10} />
            </div>
            <p className="text-[10px] font-medium text-gray-500 truncate" title={environmental_impact}>
              <span className="font-bold text-gray-700">Dampak:</span> {environmental_impact}
            </p>
          </div>

          {/* Manfaat Keberlanjutan */}
          <div className="flex items-center gap-2 text-left">
            <div className="p-1 rounded-md bg-blue-50 text-blue-600 shrink-0">
              <Sparkles size={10} />
            </div>
            <p className="text-[10px] font-medium text-gray-500 truncate" title={sustainability_benefits}>
              <span className="font-bold text-gray-700">Manfaat:</span> {sustainability_benefits}
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER KARTU: HARGA & TOMBOL BELI */}
      <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
        <div>
          <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">
            {isService ? "Tarif / Session" : "Price"}
          </span>
          <span className={`text-md font-black transition-colors ${isService ? "text-[#52B69A]" : "text-[#2E7D32]"}`}>
            Rp {price.toLocaleString("id-ID")}
          </span>
        </div>

        {/* Tombol Aksi Beli / Reservasi Dinamis */}
        <button
          onClick={handleAddToCart}
          disabled={stock <= 0}
          className={`px-4 py-3 rounded-xl font-black text-xs flex items-center gap-2 transition-all shadow-sm ${
            stock > 0 
              ? (isService 
                  ? "bg-[#52B69A] text-white hover:bg-[#41947D] active:scale-95" 
                  : "bg-[#2E7D32] text-white hover:bg-[#256629] active:scale-95")
              : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200 shadow-none"
          }`}
        >
          {isService ? <Calendar size={14} /> : <ShoppingCart size={14} />}
          <span>
            {stock > 0 
              ? (isService ? "Book Service" : "Add to Cart") 
              : (isService ? "Fully Booked" : "Sold Out")}
          </span>
        </button>
      </div>
    </div>
  );
}