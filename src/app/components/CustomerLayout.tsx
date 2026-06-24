import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router"; // Gunakan useLocation untuk cek rute aktif
import { ShoppingCart, LogOut, User, Search } from "lucide-react";
import { supabase } from "../data/supabaseClient";

interface CustomerLayoutProps {
  children: React.ReactNode;
}

export function CustomerLayout({ children }: CustomerLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState<number>(0);

  // 1. DYNAMIC SEARCH BAR: Hanya bernilai true jika user berada di halaman katalog produk
  const isProductsPage = location.pathname === "/customer/products";

  // 2. REAL-TIME CART BADGE COUNT: Ambil data jumlah item dari localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const savedCart = JSON.parse(localStorage.getItem("greenlink_cart") || "[]");
      // Pilihan A: Hitung variasi jenis produk unik (e.g., 2 produk berbeda)
      setCartCount(savedCart.length);
      
      // Pilihan B: Jika ingin menghitung total akumulasi kuantitas (e.g., 2 barang A + 1 barang B = 3)
      // const totalQty = savedCart.reduce((sum: number, item: any) => sum + item.quantity, 0);
      // setCartCount(totalQty);
    };

    // Jalankan kalkulasi saat layout pertama kali dimuat
    updateCartCount();

    // Opsional: Pasang event listener agar badge ter-update instan jika ada perubahan storage
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, [location]); // Terpicu ulang setiap kali rute halaman berpindah

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#F9F8F3]">
      {/* SIDEBAR UTAMA (Kiri) */}
      <aside className="w-64 bg-white border-r border-gray-100 p-6 flex flex-col justify-between shrink-0 h-screen sticky top-0">
        <div className="space-y-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <span className="text-xl font-black text-[#2E7D32] tracking-tight">GreenLink</span>
          </div>
          
          <nav className="space-y-2">
            {[
              { name: "Dashboard", path: "/customer/dashboard" },
              { name: "Products", path: "/customer/products" },
              { name: "My Orders", path: "/customer/orders" },
              { name: "Profile", path: "/customer/profile" },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                  location.pathname === item.path
                    ? "bg-[#DCFCE7] text-[#2E7D32]"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl font-bold text-sm transition-colors"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </aside>

      {/* AREA KONTEN UTAMA & TOPBAR (Kanan) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* GLOBAL TOPBAR HEADER */}
        <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-40 shrink-0">
          
          {/* KONDISIONAL SEARCH BAR: Hanya muncul di panel produk */}
          <div className="w-96 relative">
            {isProductsPage ? (
              <>
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search eco products or services..."
                  // Membaca langsung query string '?search=...' dari URL browser
                  value={new URLSearchParams(location.search).get("search") || ""}
                  onChange={(e) => {
                    const params = new URLSearchParams(location.search);
                    if (e.target.value) {
                      params.set("search", e.target.value);
                    } else {
                      params.delete("search"); // Hapus parameter jika kolom kosong
                    }
                    // Navigasi instan merubah URL tanpa reload halaman penuh
                    navigate({ search: params.toString() }, { replace: true });
                  }}
                  className="w-full pl-12 pr-4 py-2.5 bg-gray-50/80 border border-gray-100 rounded-xl text-sm font-medium focus:outline-none focus:border-[#2E7D32] transition-colors"
                />
              </>
            ) : (
              <div className="text-sm font-black text-gray-400 uppercase tracking-widest">
                GreenLink Ecosystem
              </div>
            )}
          </div>

          {/* AKSI SISI KANAN (Keranjang & Profil) */}
          <div className="flex items-center gap-4">
            {/* Tombol Keranjang Belanja Ber-Badge Dinamis */}
            <button 
              onClick={() => navigate("/customer/cart")}
              className="p-2.5 text-gray-600 hover:bg-gray-50 rounded-xl relative transition-colors"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#2E7D32] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => navigate("/customer/profile")}
              className="p-2.5 bg-gray-50 text-gray-600 border border-gray-100 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <User size={18} />
            </button>
          </div>
        </header>

        {/* CONTAINER UTAMA HALAMAN */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}