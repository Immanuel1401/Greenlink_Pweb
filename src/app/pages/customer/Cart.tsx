import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Button } from "../../components/Button";
import { motion } from "motion/react";
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, CreditCard, Tag } from "lucide-react";

// Struktur data item keranjang yang rapi
interface CartItem {
  id: string | number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  vendor_id: string;
  vendor_name: string;
  quantity: number;
}

export function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // 1. READ: Ambil data produk keranjang dari localStorage saat halaman dibuka
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("greenlink_cart") || "[]");
    setCartItems(savedCart);
  }, []);

  // 2. UPDATE: Fungsi menambah/mengurangi jumlah beli dengan kunci batas stok
  const updateQuantity = (index: number, delta: number) => {
    const updatedItems = cartItems.map((item, i) => {
      if (i === index) {
        const newQty = item.quantity + delta;
        
        // Cegah klik minus tembus di bawah 1
        if (newQty < 1) return item; 
        
        // Cegah klik plus melebihi stok gudang vendor yang tersedia
        if (newQty > item.stock) {
          alert(`Maaf, stok maksimum yang tersedia saat ini adalah ${item.stock} pcs.`);
          return item;
        }
        
        return { ...item, quantity: newQty };
      }
      return item;
    });

    setCartItems(updatedItems);
    localStorage.setItem("greenlink_cart", JSON.stringify(updatedItems)); // Simpan perubahan ke storage browser
  };

  // 3. DELETE: Menghapus item dari daftar keranjang belanja
  const removeItem = (index: number) => {
    const updatedItems = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedItems);
    localStorage.setItem("greenlink_cart", JSON.stringify(updatedItems));
  };

  // 4. KALKULASI NOMINAL: Dinamis menghitung uang belanja
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CustomerLayout>
      {/* BACKGROUND AREA */}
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
          {/* Header Section */}
          <div className="flex items-end gap-4 mb-12">
             <div className="bg-[#2E7D32] p-3 rounded-2xl shadow-lg shadow-green-100">
                <ShoppingCart className="text-white" size={32} />
             </div>
             <div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">Shopping Cart</h1>
                <p className="text-gray-500 font-medium">Review your items before proceeding to checkout</p>
             </div>
          </div>

          {cartItems.length === 0 ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-20 text-center border border-white"
            >
              <div className="w-24 h-24 bg-gray-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="text-gray-300" size={48} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">Your cart is empty</h2>
              <p className="text-gray-500 font-medium mb-10">Start adding eco-friendly products to your cart</p>
              <Button
                variant="primary"
                className="rounded-2xl py-6 px-10 bg-[#2E7D32] shadow-xl shadow-green-100 font-black tracking-wide"
                onClick={() => navigate("/customer/products")}
              >
                Browse Products
              </Button>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Cart Items List */}
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-8 border border-white group"
                  >
                    <div className="flex flex-col sm:flex-row gap-8">
                      {/* INTEGRASI VISUAL: SINKRONISASI IMAGE / BLANK */}
                      <div className="relative w-full sm:w-40 h-40 rounded-[2rem] overflow-hidden border border-gray-100/70 shrink-0">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-4 bg-gray-50 select-none">
                            <div className="text-[16px] font-black text-gray-200/70 uppercase tracking-widest break-all leading-none text-center transform -rotate-3">
                              BLANKBLANK
                            </div>
                          </div>
                        )}
                        <div className="absolute -top-2 -left-2 bg-white p-2 rounded-xl shadow-md border border-gray-50">
                          <Tag size={14} className="text-[#2E7D32]" />
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[10px] font-black text-[#52B69A] uppercase tracking-widest">{item.category}</span>
                            <h3 className="text-xl font-black text-gray-900 mt-1">{item.name}</h3>
                            <p className="text-xs font-bold text-gray-400 mt-0.5">by {item.vendor_name}</p>
                          </div>
                          <button
                            onClick={() => removeItem(index)}
                            className="p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-sm"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-end justify-between gap-4 mt-6">
                          <div className="flex items-center gap-2 bg-white/50 p-1.5 rounded-2xl border border-gray-100 shadow-sm">
                            <button
                              onClick={() => updateQuantity(index, -1)}
                              className="p-2.5 bg-white text-gray-400 hover:text-[#2E7D32] rounded-xl transition-all active:scale-90"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-black w-10 text-center text-gray-900">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(index, 1)}
                              className="p-2.5 bg-white text-gray-400 hover:text-[#2E7D32] rounded-xl transition-all active:scale-90"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Rp {item.price.toLocaleString("id-ID")} / item</div>
                            <div className="text-2xl font-black text-[#2E7D32] tracking-tighter">
                              Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                <button 
                  onClick={() => navigate("/customer/products")}
                  className="flex items-center gap-2 text-sm font-black text-gray-400 hover:text-[#2E7D32] transition-colors ml-4"
                >
                  <ArrowLeft size={16} />
                  Continue Shopping
                </button>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] p-10 border border-white sticky top-24">
                  <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight flex items-center gap-2">
                    <CreditCard size={24} className="text-[#2E7D32]" />
                    Summary
                  </h2>

                  <div className="space-y-4 mb-10">
                  <div className="h-[1px] bg-gray-100 my-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-black text-gray-900 uppercase tracking-tighter">Total Cost</span>
                      <span className="text-3xl font-black text-[#2E7D32] tracking-tighter">
                        Rp {total.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      className="rounded-[1.25rem] py-8 bg-[#2E7D32] shadow-2xl shadow-green-100 font-black tracking-wide transition-all active:scale-95"
                      onClick={() => navigate("/customer/checkout")} // Lempar array keranjang belanja ke halaman checkout massal
                    >
                      Checkout Now
                    </Button>
                    
                    <div className="bg-[#DCFCE7]/50 rounded-2xl p-4 border border-[#BBF7D0] text-center">
                       <p className="text-[10px] font-black text-[#2E7D32] uppercase tracking-[0.2em]">Eco-Impact: +12 Points</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </CustomerLayout>
  );
}