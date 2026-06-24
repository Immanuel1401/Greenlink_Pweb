import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { Leaf, Users, GraduationCap, Calendar, ArrowLeft, Award, Rocket } from "lucide-react";
import { Button } from "../components/Button";

export function AboutUs() {
  const navigate = useNavigate();

  const founders = [
    {
      name: "Dwi Maulidan",
      role: "187241006",
      special: "Frontend",
      desc: "Information Systems, Universitas Airlangga 2024"
    },
    {
      name: "Muhammad Rizky Fahrezi",
      role: "187241075",
      special: "System Design",
      desc: "Information Systems, Universitas Airlangga 2024"
    },
    {
      name: "Bima Akbar Rizqullah",
      role: "187241077",
      special: "UI & UX",
      desc: "Information Systems, Universitas Airlangga 2024"
    },
  ];

  return (
    <div 
      className="min-h-screen w-full relative overflow-x-hidden selection:bg-green-100"
      style={{ 
        backgroundColor: "#F9F8F3",
        backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)` 
      }}
    >
      {/* BACKGROUND BLOBS (Aurora Mesh) */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div 
          animate={{ x: [0, 50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 bg-[#52B69A]" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[110px] opacity-20 bg-[#60A5FA]" 
        />
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
        {/* Back Button */}
        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-[#2E7D32] transition-colors mb-12"
        >
          <ArrowLeft size={16} /> Back to Home
        </motion.button>

        {/* Hero Section About */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-gray-100 rounded-full text-[#2E7D32] text-[10px] font-black tracking-widest uppercase mb-6 shadow-sm">
              <Rocket size={12} /> Established April 28, 2026
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-8 leading-[1.15] tracking-tighter">
              The Story of <br /><span className="text-[#2E7D32]">GreenLink.</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium leading-relaxed">
              GreenLink lahir dari visi ambisius untuk mengintegrasikan teknologi informasi dengan pelestarian lingkungan. Kami bukan sekadar marketplace, melainkan jembatan menuju gaya hidup sirkular yang berkelanjutan.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/40 backdrop-blur-xl border border-white/60 p-10 rounded-[3rem] shadow-2xl shadow-green-100/20"
          >
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="bg-[#2E7D32] p-4 rounded-2xl text-white h-fit shadow-lg shadow-green-100">
                  <Calendar size={24} />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 text-lg">Founding Date</h4>
                  <p className="text-gray-500 font-medium">Didirikan pada 28 April 2026, GreenLink memulai langkah pertamanya untuk menghijaukan ekosistem digital.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-[#52B69A] p-4 rounded-2xl text-white h-fit shadow-lg shadow-green-100">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 text-lg">Educational Roots</h4>
                  <p className="text-gray-500 font-medium">Berbasis pada pemikiran strategis mahasiswa Sistem Informasi Universitas Airlangga angkatan 2024.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Founders Grid */}
        <div className="mb-32 text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-16 tracking-tight">The Visionaries Behind</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group bg-white/60 backdrop-blur-xl p-10 rounded-[3rem] border border-white/60 shadow-sm hover:shadow-2xl hover:shadow-green-100/50 transition-all text-center"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-2xl mx-auto mb-6 flex items-center justify-center text-[#2E7D32] group-hover:bg-[#2E7D32] group-hover:text-white transition-all duration-500 shadow-inner">
                  <Users size={32} />
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{founder.name}</h3>
                <p className="text-[#2E7D32] text-xs font-black uppercase tracking-widest mb-4">{founder.role}</p>
                <div className="h-[1px] bg-gray-100 w-12 mx-auto mb-4" />
                <p className="text-gray-500 text-sm font-medium leading-relaxed">{founder.desc}</p>
                {founder.special === "Frontend" && (
                  <div className="mt-6 inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-[#2E7D32] rounded-lg text-[10px] font-black uppercase tracking-tighter border border-green-100">
                    <Award size={12} /> {founder.special}
                  </div>
                )}
                {founder.special === "System Design" && (
                  <div className="mt-6 inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-[#2E7D32] rounded-lg text-[10px] font-black uppercase tracking-tighter border border-green-100">
                    <Award size={12} /> {founder.special}
                  </div>
                )}
                {founder.special === "UI & UX" && (
                  <div className="mt-6 inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-[#2E7D32] rounded-lg text-[10px] font-black uppercase tracking-tighter border border-green-100">
                    <Award size={12} /> {founder.special}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Vision Message */}
        <motion.div 
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-gray-900 rounded-[4rem] p-16 text-center text-white relative overflow-hidden"
        >
          <Leaf className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 w-[600px] h-[600px]" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl font-black mb-8 tracking-tight italic">"Sustainability is not just a goal, it's a strategic system."</h2>
            <p className="text-gray-400 font-medium text-lg leading-relaxed mb-10">
              Sebagai mahasiswa Sistem Informasi UNAIR, kami percaya bahwa data dan teknologi adalah kunci utama untuk menciptakan dampak nyata bagi bumi. GreenLink adalah kontribusi nyata kami untuk masa depan.
            </p>
            <Button 
              variant="primary" 
              className="bg-[#2E7D32] rounded-full px-12 py-8 text-lg font-black shadow-2xl shadow-green-900/50"
              onClick={() => navigate("/register")}
            >
              Join Our Movement
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Footer Slim */}
      <footer className="py-12 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">
          © 2026 GreenLink Ecosystem • Information Systems Unair 2024
        </p>
      </footer>
    </div>
  );
}