import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router";
import {
  ShoppingBag,
  Calendar,
  Users,
  ArrowRight,
  Leaf,
  Facebook,
  Instagram,
  Twitter,
  Sparkles,
  Globe,
  ArrowUpRight,
  Loader2
} from "lucide-react";
import { Button } from "../components/Button";
import { ProductCard } from "../components/ProductCard";
import { supabase } from "../data/supabaseClient";

interface Product {
  id: string | number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  vendor_id: string;
  vendor_name: string;
  approvalStatus: string;
}

export function Landing() {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  
  // State data produk riil database
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  // READ: Tarik data produk etalase depan dari database Supabase
  useEffect(() => {
    const fetchLandingProducts = async () => {
      try {
        setLoadingProducts(true);
        // Tarik produk yang sudah divalidasi dan disetujui (approved) oleh admin
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("approval_status", "approved")
          .order("id", { ascending: false })
          .limit(4); // Batasi maksimal 4 barang saja untuk halaman depan

        if (error) throw error;
        if (data) setDbProducts(data as Product[]);
      } catch (err) {
        console.error("Gagal memuat produk di etalase landing:", err);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchLandingProducts();
  }, []);

  const features = [
    {
      icon: <ShoppingBag size={32} />,
      title: "Eco Marketplace",
      description: "Browse thousands of sustainable products from verified eco-friendly vendors.",
      color: "bg-emerald-500"
    },
    {
      icon: <Calendar size={32} />,
      title: "Green Booking",
      description: "Book environmental services like waste management and green consulting.",
      color: "bg-blue-500"
    },
    {
      icon: <Users size={32} />,
      title: "Eco Community",
      description: "Join a community committed to making positive environmental impact together.",
      color: "bg-teal-500"
    },
  ];

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#F9F8F3]">
      
      {/* ANIMATED DYNAMIC BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          animate={{ 
            x: [0, 60, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 20, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full blur-[100px] opacity-40 bg-[#52B69A]" 
        />
        
        <motion.div 
          style={{ y: y2 }}
          animate={{ 
            x: [0, -60, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[5%] left-[-10%] w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full blur-[100px] opacity-30 bg-[#60A5FA]" 
        />
      </div>

      {/* FLOATING NAVBAR */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50">
        <motion.div 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="bg-white/40 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.05)] rounded-[2rem] px-8 py-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigate("/")}>
            <motion.div whileHover={{ rotate: 15 }}>
              <Leaf className="text-[#2E7D32]" size={32} />
            </motion.div>
            <span className="text-2xl font-black text-[#2E7D32] tracking-tighter">GreenLink</span>
          </div>
          <div className="hidden md:flex items-center gap-1 text-sm font-bold text-gray-700">
            <Button variant="outline" className="hidden sm:flex border-white/50 bg-white/20 hover:bg-white" onClick={() => navigate("/aboutUs")}>
              About Us
            </Button>
            <Button variant="outline" className="hidden sm:flex border-white/50 bg-white/20 hover:bg-white" onClick={() => navigate("/community")}>
              Community
            </Button>

          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" className="hidden sm:flex border-white/50 bg-white/20 hover:bg-white" onClick={() => navigate("/login")}>
              Login
            </Button>
            <Button variant="primary" className="bg-[#2E7D32] hover:shadow-[0_0_20px_rgba(46,125,50,0.4)] transition-all" onClick={() => navigate("/register")}>
              Join Now
            </Button>
          </div>
        </motion.div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 border border-white rounded-full text-[#2E7D32] text-xs font-black tracking-widest uppercase mb-8 shadow-sm"
          >
            <Sparkles size={14} className="animate-pulse" />
            The Future is Circular
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-gray-900 mb-8 leading-[0.95] tracking-tighter"
          >
            Connect for a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] via-[#52B69A] to-[#60A5FA]">
              Greener Future
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
          >
            The most advanced ecosystem for eco-conscious shopping,
            verified green services, and community impact.
          </motion.p>

          <div className="flex justify-center">
            <Button
              variant="primary"
              size="lg"
              className="group flex items-center px-6 py-5 rounded-[2rem] bg-[#2E7D32] text-lg font-bold shadow-2xl shadow-green-200 hover:scale-100 active:scale-95 transition-all"
              onClick={() => navigate("/login")} // Perbaikan rute absolut tanpa tanda titik
            >
              Start Exploring
              <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* MEGA FEATURES SECTION */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -15 }}
                className="group relative bg-white/40 backdrop-blur-xl p-12 rounded-[3rem] border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.03)] overflow-hidden"
              >
                <div className={`w-20 h-20 ${feature.color} rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl transition-transform group-hover:rotate-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-500 text-lg leading-relaxed font-medium mb-8">
                  {feature.description}
                </p>
                <div 
                  onClick={() => navigate("/login")}
                  className="flex items-center text-[#2E7D32] font-black uppercase text-xs tracking-[0.2em] cursor-pointer hover:gap-4 transition-all"
                >
                  Learn More <ArrowRight size={16} className="ml-2" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#2E7D32] rounded-[4rem] p-16 grid md:grid-cols-3 gap-12 text-center text-white relative overflow-hidden shadow-[0_40px_80px_rgba(46,125,50,0.2)]">
            <Globe className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 w-[600px] h-[600px]" />
            {[
              { label: "CO2 Reduced", value: "2.4M Tons" },
              { label: "Happy Shoppers", value: "150k+" },
              { label: "Verified Vendors", value: "850+" }
            ].map((stat, i) => (
              <div key={i} className="relative z-10">
                <p className="text-6xl font-black mb-2 tracking-tighter">{stat.value}</p>
                <p className="text-green-100 font-bold uppercase tracking-widest text-xs opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE (DYNAMICALLY PLUGGED) */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
               <h2 className="text-5xl font-black text-gray-900 mb-6 tracking-tight leading-none">Our Handpicked <br /><span className="text-[#2E7D32]">Eco Selection</span></h2>
               <p className="text-xl text-gray-500 font-medium leading-relaxed">Discover the best-selling sustainable products that don't compromise on quality or style.</p>
            </div>
            <Button
              variant="outline"
              className="flex items-center gap-3 px-6 py-3 rounded-2xl border-2 border-gray-200 bg-white font-bold hover:border-[#2E7D32] hover:text-[#2E7D32] transition-all"
              onClick={() => navigate("/login")} // Perbaikan jalur rute halaman utama catalog
            >
              View Full Catalog <ArrowUpRight size={20} />
            </Button>
          </div>
          
          {/* Kondisi Loading Produk Database */}
          {loadingProducts ? (
            <div className="text-center py-12 flex flex-col items-center justify-center gap-2 text-gray-400">
              <Loader2 className="animate-spin text-[#2E7D32]" size={32} />
              <p className="text-xs font-black uppercase tracking-widest">Sinking database products...</p>
            </div>
          ) : dbProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {dbProducts.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <ProductCard {...product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-400 text-sm font-bold">
              Belum ada katalog produk ramah lingkungan yang aktif di database saat ini.
            </div>
          )}
        </div>
      </section>

      {/* SLIM FOOTER */}
      <footer className="bg-gray-900 text-white pt-16 pb-8 rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-4">
                <Leaf size={28} className="text-[#52B69A]" />
                <span className="text-xl font-black tracking-tighter text-white">GreenLink</span>
              </div>
              <p className="text-gray-400 text-[11px] leading-relaxed mb-6 font-medium">
                The world's leading platform for circular economy. Empowering businesses and consumers to thrive sustainably.
              </p>
              <div className="flex gap-3">
                 <Instagram size={18} className="text-gray-400 hover:text-white cursor-pointer" />
                 <Twitter size={18} className="text-gray-400 hover:text-white cursor-pointer" />
                 <Facebook size={18} className="text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12 md:gap-24">
              <div>
                <h4 className="font-black text-[10px] uppercase tracking-[0.2em] mb-5 text-white opacity-40">Platform</h4>
                <ul className="space-y-2 text-gray-400 font-bold text-xs">
                  <li className="cursor-pointer hover:text-white transition-colors" onClick={() => navigate("/aboutUs")}>About Us</li>
                  <li className="cursor-pointer hover:text-white transition-colors" onClick={() => navigate("/community")}>Community</li>

                </ul>
              </div>
              <div>
                <h4 className="font-black text-[10px] uppercase tracking-[0.2em] mb-5 text-white opacity-40">Legal</h4>
                <ul className="space-y-2 text-gray-400 font-bold text-xs">
                  <li className="cursor-pointer hover:text-white transition-colors">Terms of Use</li>
                  <li className="cursor-pointer hover:text-white transition-colors">Privacy Policy</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-[9px] font-black uppercase tracking-[0.2em]">
              © 2026 GreenLink Ecosystem. All Rights Reserved.
            </p>
            <div className="flex items-center gap-3">
               <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
               <p className="text-gray-500 text-[9px] font-black uppercase tracking-widest">System Optimal</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}