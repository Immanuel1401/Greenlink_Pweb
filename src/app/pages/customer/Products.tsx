import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { CustomerLayout } from "../../components/CustomerLayout";
import { ProductCard } from "../../components/ProductCard";
import { motion, AnimatePresence } from "framer-motion"; // Tambah AnimatePresence biar switch tab smooth
import { SlidersHorizontal, Leaf, Sparkles, ShoppingBag, Loader2, Briefcase } from "lucide-react";
import { supabase } from "../../data/supabaseClient";

interface Product {
  id: string | number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  vendor_id: string;
  vendor_name: string;
  approval_status: "pending" | "approved" | "rejected";
  type: "product" | "service"; // Tambahkan field type hasil migrasi database SQL
}

export function CustomerProducts() {
  const [allItems, setAllItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const location = useLocation();
  // Tangkap teks pencarian secara real-time dari URL browser
  const searchQuery = new URLSearchParams(location.search).get("search")?.toLowerCase() || "";
  
  // 1. STATE TAB UTAMA: Memisahkan rumpun produk fisik dan layanan jasa
  const [activeTab, setActiveTab] = useState<"product" | "service">("product");
  
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 500000]);

  // READ: Tarik seluruh data produk & jasa berstatus approved sekaligus dari Supabase
  const fetchApprovedCatalog = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("approval_status", "approved");

      if (error) throw error;

      if (data) {
        const formatted = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          price: p.price || 0,
          stock: p.stock || 0,
          category: p.category || "Eco Choice",
          image: p.image || "",
          vendor_id: p.vendor_id,
          vendor_name: p.vendor_name || "Unknown Vendor",
          approval_status: p.approval_status,
          type: p.type || "product" // Ambil kolom type, default ke 'product' jika kosong
        }));
        setAllItems(formatted);
      }
    } catch (err) {
      console.error("Gagal menarik katalog produk & jasa customer:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovedCatalog();
  }, []);

  // Setiap kali user pindah Tab utama (Product <-> Service), reset filter kategori ke "all" agar tidak crash
  useEffect(() => {
    setSelectedCategory("all");
  }, [activeTab]);

  // 2. DYNAMIC SIDEBAR FILTER: Tampilkan menu kategori secara adaptif
  const getDynamicCategories = () => {
    if (activeTab === "product") {
      // Untuk produk fisik, kita kunci menggunakan standarisasi rumpun menu bawaanmu
      return ["all", "Zero Waste", "Eco Fashion", "Organic Care", "Sustainable Home", "Upcycled Craft"];
    } else {
      // JALUR CANGGIH: Untuk Jasa, kumpulkan otomatis nama kategori unik apa saja yang diketik oleh vendor di DB!
      const serviceTx = allItems.filter((item) => item.type === "service");
      const uniqueCategories = Array.from(new Set(serviceTx.map((item) => item.category)));
      return ["all", ...uniqueCategories];
    }
  };

  const currentCategories = getDynamicCategories();

  // 3. FILTER MULTI-LAYER LOGIC (Tab -> Category -> Price)
  const filteredItems = allItems.filter((item) => {
    const typeMatch = item.type === activeTab;
    const categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
    const priceMatch = item.price >= priceRange[0] && item.price <= priceRange[1];
    const nameMatch = item.name.toLowerCase().includes(searchQuery);
    return typeMatch && categoryMatch && priceMatch && nameMatch; 
  });

  return (
    <CustomerLayout>
      <div 
        className="min-h-screen w-full relative overflow-hidden p-6 md:p-10"
        style={{ 
          backgroundColor: "#F9F8F3", 
          backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)` 
        }}
      >
        <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[100px] -z-10" style={{ backgroundColor: "#52B69A99" }} />
        <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[100px] -z-10" style={{ backgroundColor: "#60A5FA80" }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto relative z-10"
        >
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="flex items-end gap-4">
              <div className="bg-[#2E7D32] p-3 rounded-2xl shadow-lg shadow-green-100">
                <ShoppingBag className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">Eco Marketplace</h1>
                <p className="text-gray-500 font-medium">Discover physical items and verified services for a circular economy</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-md px-4 py-2 rounded-2xl border border-white text-[10px] font-black uppercase tracking-widest text-[#2E7D32] shrink-0">
               <Sparkles size={14} />
               <span>Verified Sustainable</span>
            </div>
          </div>

          {/* PREMIUM TAB SELECTOR: Pemisah Visual Dunia Barang vs Jasa */}
          <div className="flex gap-3 mb-10 bg-gray-200/40 backdrop-blur-sm p-1.5 rounded-[1.5rem] w-fit border border-gray-100">
            <button
              onClick={() => setActiveTab("product")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-300 ${
                activeTab === "product"
                  ? "bg-[#2E7D32] text-white shadow-md shadow-green-900/10 scale-105"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <ShoppingBag size={14} />
              <span>Eco Products</span>
            </button>
            <button
              onClick={() => setActiveTab("service")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-300 ${
                activeTab === "service"
                  ? "bg-[#52B69A] text-white shadow-md shadow-teal-900/10 scale-105"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Briefcase size={14} />
              <span>Green Services</span>
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-10">
            {/* Filter Sidebar Adaptif */}
            <div className="w-full md:w-72 bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-8 h-fit border border-white sticky top-24">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-[#2E7D32] p-2 rounded-xl text-white">
                  <SlidersHorizontal size={18} />
                </div>
                <h2 className="font-black text-gray-900 tracking-tight uppercase text-xs">Filters</h2>
              </div>

              {/* Category Filter - Isinya Berubah Mengikuti Tab Aktif */}
              <div className="mb-10">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
                  {activeTab === "product" ? "Product Category" : "Service Category"}
                </h3>
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
                  {currentCategories.map((category) => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === category}
                          onChange={() => setSelectedCategory(category)}
                          className={`peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-lg transition-all cursor-pointer ${
                            activeTab === "product" ? "checked:border-[#2E7D32]" : "checked:border-[#52B69A]"
                          }`}
                        />
                        <div className={`absolute w-2 h-2 rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity ${
                          activeTab === "product" ? "bg-[#2E7D32]" : "bg-[#52B69A]"
                        }`} />
                      </div>
                      <span className={`text-sm font-bold capitalize transition-colors ${
                        selectedCategory === category 
                          ? (activeTab === "product" ? 'text-[#2E7D32]' : 'text-[#52B69A]') 
                          : 'text-gray-500 group-hover:text-gray-700'
                      }`}>
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Price Range</h3>
                <div className="space-y-5">
                  <input
                    type="range"
                    min="0"
                    max="500000"
                    step="10000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className={`w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer ${
                      activeTab === "product" ? "accent-[#2E7D32]" : "accent-[#52B69A]"
                    }`}
                  />
                  <div className="flex items-center justify-between p-3 bg-white/50 rounded-xl border border-white">
                    <div className="text-center">
                      <span className="block text-[8px] font-black text-gray-400 uppercase">Min</span>
                      <span className="text-xs font-black text-gray-800">Rp 0</span>
                    </div>
                    <div className="w-[1px] h-4 bg-gray-200" />
                    <div className="text-center">
                      <span className="block text-[8px] font-black text-gray-400 uppercase">Max</span>
                      <span className={`text-xs font-black ${activeTab === "product" ? "text-[#2E7D32]" : "text-[#52B69A]"}`}>
                        Rp {priceRange[1].toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Render Konten */}
            <div className="flex-1">
              <div className="mb-8 flex items-center justify-between">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Showing <span className="text-gray-900">{loading ? "..." : filteredItems.length}</span> {activeTab === "product" ? "Products" : "Services"}
                </div>
                <div className={`flex items-center gap-2 text-xs font-black ${activeTab === "product" ? "text-[#2E7D32]" : "text-[#52B69A]"}`}>
                   <Leaf size={14} />
                   <span>{activeTab === "product" ? "Eco Choice" : "Green Service"}</span>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-20 text-gray-400 flex flex-col items-center justify-center gap-2">
                  <Loader2 className="animate-spin text-[#2E7D32]" size={40} />
                  <p className="font-medium text-sm">Menyusun rak etalase ramah lingkungan...</p>
                </div>
              ) : filteredItems.length > 0 ? (
                // AnimatePresence membungkus grid agar proses render transisi tab super smooth
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                  >
                    {filteredItems.map((item) => (
                      <motion.div
                        key={item.id}
                        whileHover={{ y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ProductCard {...item} />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="bg-white/40 backdrop-blur-md rounded-[2.5rem] p-20 text-center border border-white">
                   <ShoppingBag className="mx-auto text-gray-300 mb-4" size={48} />
                   <h3 className="text-xl font-black text-gray-800">No {activeTab}s found</h3>
                   <p className="text-gray-500 font-medium mt-2">Try adjusting your filters or category</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </CustomerLayout>
  );
}