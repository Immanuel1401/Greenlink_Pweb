import { useEffect, useState } from "react";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Modal } from "../../components/Modal";
import { motion } from "motion/react";
import { CreditCard, Wallet, Building, CheckCircle, MapPin, Truck, ShieldCheck, Loader2 } from "lucide-react";
import { supabase } from "../../data/supabaseClient";
import { useNavigate } from 'react-router'; 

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

export function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [issubmitting, setIsSubmitting] = useState(false);

  // Form State Pengiriman
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  

  // 1. READ: Ambil data produk dari keranjang localStorage pembeli
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("greenlink_cart") || "[]");
    setCartItems(savedCart);
  }, []);

  // Logika simulasi ongkir dinamis berdasarkan input kota pembeli
  const calculateShipping = () => {
    if (cartItems.length === 0 || !city) return 0;
    
    const kotaTujuan = city.toLowerCase().trim();
    
    if (kotaTujuan === "surabaya" || kotaTujuan === "gresik") {
      return 10000; // Wilayah jangkauan lokal dekat UNAIR / Gresik
    }
    
    return 25000; // Flat tarif luar wilayah
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = calculateShipping(); 
  const total = subtotal + shipping;

  // 2. TRANSACTION MASS INSERT LOGIC: Proses checkout borongan ke Supabase
  const handleConfirmOrder = async (e: React.FormEvent) => {
    const generatedTracking = `GL-${Date.now().toString().slice(-6)}`;
    e.preventDefault(); 
    if (cartItems.length === 0) return;

    if (!fullName || !phoneNumber || !address || !city || !postalCode) {
      alert("Mohon lengkapi semua data pengiriman terlebih dahulu!");
      return;
    }

    try {
      setIsSubmitting(true);

      // Ambil data session customer login
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) {
        alert("Sesi login berakhir, silakan masuk akun kembali!");
        return;
      }

      // Tarik nama profil pembeli
      const { data: profile } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", user.id)
        .single();

      const buyerName = profile?.name || user.email?.split("@")[0] || "Eco Buyer";
      const currentShipping = calculateShipping();

      // Eksekusi sekuensial simpan nota per item barang
      for (const item of cartItems) {
        
        // A. CEK STOK REAL-TIME: Ambil data stok terbaru dari DB
        const { data: dbProduct } = await supabase
          .from("products")
          .select("stock")
          .eq("id", item.id)
          .single();

        // Antisipasi jika stok mendadak habis terjual atau item null
        if (dbProduct && dbProduct.stock < item.quantity) {
          alert(`Gagal Checkout! Stok produk "${item.name}" tidak mencukupi.`);
          setIsSubmitting(false);
          return;
        }

        const currentStock = dbProduct ? dbProduct.stock : item.stock;

        // B. PROTEKSI JALUR AMAN UUID (Mencegah Error 22P02 akibat dummy data angka "3")
        const safeVendorId = String(item.vendor_id).length === 36 
          ? String(item.vendor_id) 
          : "00000000-0000-0000-0000-000000000000"; // Fallback format UUID valid

        const safeProductId = String(item.id).length === 36 
          ? String(item.id) 
          : "11111111-1111-1111-1111-111111111111"; // Fallback format UUID valid

        // C. INSERT: Suntik data nota transaksi ke Supabase
        const { error: txError } = await supabase
          .from("transactions")
          .insert([
            {
              product_id: safeProductId,
              product_name: item.name,
              price: item.price,
              quantity: item.quantity,
              total_amount: (item.price * item.quantity) + currentShipping,
              customer_id: user.id,
              customer_name: buyerName,
              vendor_id: safeVendorId,
              tracking_number: generatedTracking,
              status: "paid"
            }
          ]);

        if (txError) {
          console.error("Detail Error Supabase Insert:", txError);
          throw txError;
        }

        // D. UPDATE: Potong kuantitas stok produk di database
        const { error: stockError } = await supabase
          .from("products")
          .update({ stock: Math.max(0, currentStock - item.quantity) })
          .eq("id", item.id);

        if (stockError) throw stockError;
      }

      // 3. WIPE OUT STORAGE: Transaksi sukses borongan, bersihkan localstorage browser
      localStorage.removeItem("greenlink_cart");

      // --- TAMBAHKAN LOGIKA REDIRECT DI SINI ---
      if (paymentMethod === "bank-transfer") {
        // Jika transfer bank, lempar ke halaman verifikasi beserta data tagihannya
        navigate('/payment-verification', {
          state: {
            orderId: generatedTracking,
            totalAmount: total,
            itemsCount: cartItems.length
          }
        });
      } else {
        // Jika CC atau E-Wallet, buka pop-up modal sukses seperti biasa
        setShowSuccessModal(true);
      }

    } catch (err) {
      console.error("Proses checkout massal gagal secara sistem:", err);
      alert("Terjadi masalah sistem saat memproses checkout pesanan. Pastikan database terkoneksi dengan benar!");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    navigate("/customer/orders"); // Buang user langsung ke arsip nota riwayat pembelian
  };

  const paymentMethods = [
    { id: "credit-card", name: "Credit Card", icon: <CreditCard size={24} /> },
    { id: "e-wallet", name: "E-Wallet", icon: <Wallet size={24} /> },
    { id: "bank-transfer", name: "Bank Transfer", icon: <Building size={24} /> },
  ];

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
          {/* Header Section */}
          <div className="flex items-end gap-4 mb-12">
             <div className="bg-[#2E7D32] p-3 rounded-2xl shadow-lg shadow-green-100">
                <ShieldCheck className="text-white" size={32} />
             </div>
             <div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">Secure Checkout</h1>
                <p className="text-gray-500 font-medium">Finalize your order and join the green revolution</p>
             </div>
          </div>

          {/* Form Pembungkus Alamat & Detail Belanja */}
          <form onSubmit={handleConfirmOrder} className="grid lg:grid-cols-3 gap-10">
            {/* Input Alamat & Metode Pembayaran */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Address */}
              <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10 border border-white">
                <h2 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
                  <MapPin className="text-[#2E7D32]" size={24} />
                  Shipping Address
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input label="Full Name" placeholder="John Doe" className="rounded-2xl bg-gray-50/50" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                  <Input label="Phone Number" placeholder="+62 812-3456-7890" className="rounded-2xl bg-gray-50/50" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required />
                  <div className="md:col-span-2">
                    <Input label="Address" placeholder="Street address" className="rounded-2xl bg-gray-50/50" value={address} onChange={(e) => setAddress(e.target.value)} required />
                  </div>
                  <Input label="City" placeholder="Surabaya / Gresik untuk diskon ongkir" className="rounded-2xl bg-gray-50/50" value={city} onChange={(e) => setCity(e.target.value)} required />
                  <Input label="Postal Code" placeholder="12345" className="rounded-2xl bg-gray-50/50" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10 border border-white">
                <h2 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
                  <CreditCard className="text-[#2E7D32]" size={24} />
                  Payment Method
                </h2>
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {paymentMethods.map((method) => (
                    <button
                      type="button" // Mengunci agar klik button ini tidak men-trigger submit form alamat
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-6 rounded-[1.5rem] border-2 transition-all flex flex-col items-center gap-3 ${
                        paymentMethod === method.id
                          ? "border-[#2E7D32] bg-white shadow-lg scale-105"
                          : "border-gray-100 bg-gray-50/30 hover:border-gray-200"
                      }`}
                    >
                      <div className={paymentMethod === method.id ? "text-[#2E7D32]" : "text-gray-400"}>
                        {method.icon}
                      </div>
                      <span className={`text-xs font-black uppercase tracking-widest ${paymentMethod === method.id ? "text-gray-900" : "text-gray-400"}`}>
                        {method.name}
                      </span>
                    </button>
                  ))}
                </div>

                {paymentMethod === "credit-card" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <Input label="Card Number" placeholder="1234 5678 9012 3456" className="rounded-2xl bg-gray-50/50" required />
                    <div className="grid grid-cols-2 gap-6">
                      <Input label="Expiry Date" placeholder="MM/YY" className="rounded-2xl bg-gray-50/50" required />
                      <Input label="CVV" placeholder="123" className="rounded-2xl bg-gray-50/50" required />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Sidebar Ringkasan Belanja */}
            <div className="lg:col-span-1">
              <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] p-10 border border-white sticky top-24">
                <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Order Details</h2>

                <div className="space-y-6 mb-10 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center p-3 bg-white/40 rounded-2xl border border-white">
                      {/* Thumbnail Gambar Ataupun Placeholder Text BLANK */}
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-50 flex items-center justify-center select-none">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-[7px] font-black text-gray-300 tracking-wider text-center">BLANK</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-xs text-gray-800 line-clamp-1">{item.name}</h4>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter mt-1">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-black text-xs text-gray-900">
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-gray-800">Rp {subtotal.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
                    <span>Shipping</span>
                    <span className="text-gray-800">Rp {shipping.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="h-[1px] bg-gray-100 my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-black text-gray-900 uppercase tracking-tighter">Total</span>
                    <span className="text-3xl font-black text-[#2E7D32] tracking-tighter">Rp {total.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                <Button
                  type="submit" // Triggers handleConfirmOrder automatically via HTML5 Form Validation
                  variant="primary"
                  size="lg"
                  fullWidth
                  className="rounded-[1.25rem] py-8 bg-[#2E7D32] shadow-2xl shadow-green-100 font-black tracking-wide transition-all active:scale-95 flex items-center justify-center gap-2"
                  disabled={issubmitting || cartItems.length === 0}
                >
                  {issubmitting && <Loader2 className="animate-spin" size={16} />}
                  <span>Confirm Order</span>
                </Button>
                
                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                   <Truck size={14} className="text-[#52B69A]" />
                   <span>Arriving in 2-3 Business Days</span>
                </div>
              </div>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Success Modal - Premium Design */}
      <Modal isOpen={showSuccessModal} onClose={handleCloseModal} title="" size="md">
        <div className="text-center py-8 p-4">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#DCFCE7] w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-100"
          >
            <CheckCircle className="text-[#2E7D32]" size={56} />
          </motion.div>
          <h3 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Order Confirmed!</h3>
          <p className="text-gray-500 font-medium mb-10 leading-relaxed">
            Thank you for your order! Your sustainable products are being prepared for a greener journey.
          </p>
          <div className="bg-[#F9F8F3] rounded-[2rem] p-6 mb-10 border border-gray-100">
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Order Tracking Number</div>
            <div className="text-2xl font-black text-[#2E7D32] tracking-tighter">#GL-{Date.now().toString().slice(-6)}</div>
          </div>
          <Button variant="primary" size="lg" fullWidth className="rounded-2xl py-6 bg-[#2E7D32] shadow-lg shadow-green-100 font-black" onClick={handleCloseModal}>
            Track My Order
          </Button>
        </div>
      </Modal>
    </CustomerLayout>
  );
}