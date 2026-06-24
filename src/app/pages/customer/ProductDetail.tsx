import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Button } from "../../components/Button";
import { motion } from "motion/react";
import { ShoppingCart, Star, Minus, Plus, Store, Leaf, ShieldCheck, Box, Loader2, ImageIcon } from "lucide-react";
import { supabase } from "../../data/supabaseClient";

interface Product {
  id: string | number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  description: string;
  vendor_id: string;
  vendor_name: string;
}

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [buying, setBuying] = useState<boolean>(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  // Mock data review & spek agar layout pelengkap tetap terlihat kaya saat demo
  const mockReviews = [
    { id: 1, user: "Ahmad", date: "June 2026", rating: 5, comment: "Kualitasnya juara banget! Beneran ramah lingkungan dan packing aman." },
    { id: 2, user: "Siti", date: "May 2026", rating: 4, comment: "Bagus sesuai deskripsi, pengiriman cepat." }
  ];

  // 1. READ: Ambil detail produk spesifik langsung dari database Supabase
  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .single(); // Ambil satu baris data saja

        if (error) throw error;

        if (data) {
          setProduct({
            id: data.id,
            name: data.name,
            price: data.price || 0,
            stock: data.stock || 0,
            category: data.category || "Eco Product",
            image: data.image || "",
            description: data.description || "Tidak ada deskripsi untuk produk ramah lingkungan ini.",
            vendor_id: data.vendor_id,
            vendor_name: data.vendor_name || "Unknown Vendor"
          });
        }
      } catch (err) {
        console.error("Gagal memuat detail produk:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProductDetail();
  }, [id]);

  // 2. TRANSACTION INSERT: Fungsi Checkout Instan Berdasarkan Kuantitas Terpilih
  // Ganti fungsi handleInstantCheckout lama dengan logika push ke localStorage ini:
const handleAddToCartFromDetail = () => {
  if (!product) return;

  if (product.stock < quantity) {
    alert(`Maaf, stok tidak mencukupi. Sisa stok tinggal ${product.stock} pcs.`);
    return;
  }

  const existingCart = JSON.parse(localStorage.getItem("greenlink_cart") || "[]");
  const existingItemIndex = existingCart.findIndex((item: any) => item.id === product.id);

  if (existingItemIndex >= 0) {
    const totalNewQuantity = existingCart[existingItemIndex].quantity + quantity;
    if (totalNewQuantity > product.stock) {
      alert(`Gagal menambah barang. Total di keranjang Anda (${existingCart[existingItemIndex].quantity} pcs) ditambah input baru Anda (${quantity} pcs) melebihi stok gudang (${product.stock} pcs).`);
      return;
    }
    existingCart[existingItemIndex].quantity = totalNewQuantity;
  } else {
    existingCart.push({
      ...product,
      quantity: quantity
    });
  }

  localStorage.setItem("greenlink_cart", JSON.stringify(existingCart));
  
  alert(`Sukses memasukkan ${quantity} pcs ${product.name} ke keranjang!`);
  navigate("/customer/cart"); // Alihkan customer langsung ke halaman keranjang belanja mereka
  };

  // State Loading Utama
  if (loading) {
    return (
      <CustomerLayout>
        <div className="text-center py-32 bg-[#F9F8F3] min-h-screen flex flex-col items-center justify-center gap-2 text-gray-400">
          <Loader2 className="animate-spin text-[#2E7D32]" size={44} />
          <p className="text-sm font-bold tracking-wide">Membuka lembar arsip spesifikasi produk...</p>
        </div>
      </CustomerLayout>
    );
  }

  // State Jika Produk Tidak Ada di DB
  if (!product) {
    return (
      <CustomerLayout>
        <div className="text-center py-20 bg-[#F9F8F3] min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Product not found</h1>
          <p className="text-sm text-gray-400 font-medium mt-1">Produk kemungkinan telah dihapus oleh pihak vendor.</p>
        </div>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <div 
        className="min-h-screen w-full relative overflow-hidden p-6 md:p-10"
        style={{ 
          backgroundColor: "#F9F8F3", 
          backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)` 
        }}
      >
        <div className="fixed top-[-5%] right-[-5%] w-[600px] h-[600px] rounded-full blur-[100px] -z-10" style={{ backgroundColor: "#52B69A99" }} />
        <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[100px] -z-10" style={{ backgroundColor: "#60A5FA80" }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto relative z-10"
        >
          {/* Main Product Info Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            
            {/* AREA GAMBAR / VISUAL BLANK SINKRON */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden border border-white h-[550px] flex items-center justify-center relative"
            >
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50/50 select-none p-10">
                  <div className="text-[44px] font-black text-gray-200/70 uppercase tracking-widest break-all leading-none text-center transform -rotate-3">
                    BLANKBLANKBLANKBLANK
                  </div>
                </div>
              )}
            </motion.div>

            {/* Product Details Section */}
            <div className="flex flex-col h-full">
              <div className="bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10 border border-white flex-grow flex flex-col justify-between">
                <div>
                  <span className="bg-[#DCFCE7] text-[#2E7D32] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-[#BBF7D0]">
                    {product.category}
                  </span>
                  
                  <h1 className="text-3xl font-black text-gray-900 mt-6 mb-4 tracking-tight leading-tight">
                    {product.name}
                  </h1>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center bg-yellow-50 px-3 py-1.5 rounded-xl border border-yellow-100">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                      ))}
                      <span className="ml-2 font-black text-yellow-700 text-xs">4.5</span>
                    </div>
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Verified Eco Product</span>
                  </div>

                  <div className="text-4xl font-black text-[#2E7D32] mb-6 tracking-tighter">
                    Rp {product.price.toLocaleString("id-ID")}
                  </div>

                  {/* Vendor Info Card */}
                  <div className="flex items-center gap-4 mb-8 p-4 bg-white/40 border border-white rounded-2xl">
                    <div className="bg-[#2E7D32] p-2.5 rounded-xl text-white shadow-md shadow-green-50">
                      <Store size={20} />
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-gray-400">Sold by</div>
                      <div className="font-black text-sm text-gray-800">{product.vendor_name}</div>
                    </div>
                  </div>
                </div>

                {/* Quantity & Action Checkout */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center px-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <span>Jumlah Pembelian</span>
                    <span>Sisa Stok: <span className={product.stock > 0 ? "text-gray-700 font-black" : "text-red-500 font-black"}>{product.stock} pcs</span></span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex items-center gap-2 bg-gray-100/50 p-2 rounded-2xl border border-gray-100 w-full sm:w-auto justify-between sm:justify-start">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={product.stock <= 0}
                        className="p-3 bg-white text-gray-600 rounded-xl hover:bg-[#2E7D32] hover:text-white transition-all shadow-sm active:scale-95 disabled:opacity-50"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="text-md font-black w-14 text-center text-gray-900">
                        {product.stock <= 0 ? 0 : quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        disabled={product.stock <= 0}
                        className="p-3 bg-white text-gray-600 rounded-xl hover:bg-[#2E7D32] hover:text-white transition-all shadow-sm active:scale-95 disabled:opacity-50"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <Button
                      variant="primary"
                      size="lg"
                      className={`flex items-center justify-center w-full rounded-[1.25rem] py-4 font-black tracking-wide gap-2 shadow-lg transition-all ${
                        product.stock > 0 
                          ? "bg-[#2E7D32] text-white hover:bg-[#256629]" 
                          : "bg-gray-100 text-gray-400 border border-gray-200 shadow-none cursor-not-allowed"
                      }`}
                      onClick={handleAddToCartFromDetail}
                      disabled={buying || product.stock <= 0}
                    >
                      {buying ? (
                        <Loader2 className="animate-spin" size={16} />
                      ) : (
                        <ShoppingCart size={16} />
                      )}
                      <span>{product.stock > 0 ? "Add to Cart" : "Sold Out"}</span>
                    </Button>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Tabs Section - Konten Pendukung */}
          <div className="bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10 border border-white">
            <div className="flex flex-wrap gap-8 border-b border-gray-100/50 mb-8">
              {["description", "reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 px-2 text-xs font-black uppercase tracking-[0.2em] transition-all relative ${
                    activeTab === tab ? "text-[#2E7D32]" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-[#2E7D32] rounded-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="min-h-[150px]">
              {activeTab === "description" && (
                <div className="grid md:grid-cols-3 gap-10">
                  <div className="md:col-span-2">
                    <p className="text-gray-600 leading-relaxed font-medium text-md whitespace-pre-line">
                      {product.description}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {[
                      { icon: Leaf, text: "100% Eco-friendly Material" },
                      { icon: ShieldCheck, text: "Carbon-neutral Process" },
                      { icon: Box, text: "Biodegradable Packaging" }
                    ].map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-white/40 border border-white rounded-2xl">
                        <motion.div whileHover={{ scale: 1.1 }} className="text-[#52B69A]"><feature.icon size={18} /></motion.div>
                        <span className="text-xs font-bold text-gray-700">{feature.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="space-y-4">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="p-5 bg-white/40 border border-white rounded-2xl transition-all hover:bg-white/80">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#2E7D32] rounded-lg flex items-center justify-center text-white font-black text-[10px]">
                            {review.user.charAt(0)}
                          </div>
                          <div>
                            <span className="font-black text-gray-900 block text-sm leading-none">{review.user}</span>
                            <span className="text-[9px] text-gray-400 font-bold uppercase">{review.date}</span>
                          </div>
                        </div>
                        <div className="flex bg-yellow-50 px-2 py-0.5 rounded-md border border-yellow-100">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={10} className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 font-medium text-xs leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </CustomerLayout>
  );
}