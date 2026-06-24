import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { Users, MessageCircle, Leaf, ArrowLeft, Globe, HeartHandshake } from "lucide-react";
import { Button } from "../components/Button";

export function Community() {
  const navigate = useNavigate();

  const communities = [
    {
      title: "Eco Lifestyle",
      desc: "Komunitas untuk berbagi gaya hidup ramah lingkungan sehari-hari.",
      members: "1.2K Members",
    },
    {
      title: "Green Business",
      desc: "Diskusi dan kolaborasi bisnis berbasis sustainability.",
      members: "850 Members",
    },
    {
      title: "Recycling Hub",
      desc: "Berbagi ide kreatif dalam pengelolaan dan daur ulang limbah.",
      members: "640 Members",
    },
  ];

  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden"
      style={{
        backgroundColor: "#F9F8F3",
        backgroundImage: `linear-gradient(135deg, #E0F2FE 0%, #FFFFFF 50%, #DCFCE7 100%)`,
      }}
    >
      {/* BACKGROUND AURORA */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div
          animate={{ x: [0, 50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 bg-[#52B69A]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[110px] opacity-20 bg-[#60A5FA]"
        />
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
        
        {/* BACK BUTTON */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-[#2E7D32] mb-10"
        >
          <ArrowLeft size={16} /> Back to Home
        </motion.button>

        {/* HERO */}
        <div className="text-center mb-24">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-black text-gray-900 tracking-tight"
          >
            GreenLink <span className="text-[#2E7D32]">Community</span>
          </motion.h1>

          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg font-medium">
            Bergabung dengan komunitas yang peduli terhadap lingkungan dan berbagi inspirasi untuk menciptakan dunia yang lebih berkelanjutan.
          </p>
        </div>

        {/* COMMUNITY CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {communities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white/60 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/60 shadow-sm hover:shadow-xl hover:shadow-green-100 transition-all"
            >
              <div className="w-14 h-14 bg-[#2E7D32] text-white flex items-center justify-center rounded-xl mb-6">
                <Users />
              </div>

              <h3 className="text-xl font-black text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{item.desc}</p>

              <div className="text-xs font-bold text-[#2E7D32] mb-6">
                {item.members}
              </div>

              <Button variant="outline" className="w-full">
                Join Community
              </Button>
            </motion.div>
          ))}
        </div>

        {/* COLLAB SECTION */}
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-gray-900 rounded-[4rem] p-16 text-center text-white relative overflow-hidden"
        >
          <Leaf className="absolute opacity-5 w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black mb-6">
              Collaborate for a Better Future 🌍
            </h2>

            <p className="text-gray-400 mb-10 text-lg">
              GreenLink Community membuka ruang kolaborasi antar individu,
              bisnis, dan organisasi untuk menciptakan dampak nyata bagi lingkungan.
            </p>

            <Button
              variant="primary"
              className="bg-[#2E7D32] px-10 py-6 rounded-full font-black shadow-xl"
              onClick={() => navigate("/register")}
            >
              Join Now
            </Button>
          </div>
        </motion.div>
      </div>

      {/* FOOTER */}
      <footer className="py-10 text-center border-t border-gray-100">
        <p className="text-gray-400 text-xs font-black tracking-widest uppercase">
          © 2026 GreenLink Community
        </p>
      </footer>
    </div>
  );
}