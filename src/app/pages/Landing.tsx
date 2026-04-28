import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  ShoppingBag,
  Calendar,
  Users,
  ArrowRight,
  Leaf,
  Shield,
  TrendingUp,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import { Button } from "../components/Button";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/mockData";

export function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <ShoppingBag size={32} />,
      title: "Eco Products Marketplace",
      description:
        "Browse thousands of sustainable products from verified eco-friendly vendors.",
    },
    {
      icon: <Calendar size={32} />,
      title: "Environmental Service Booking",
      description:
        "Book environmental services like waste management and green consulting.",
    },
    {
      icon: <Users size={32} />,
      title: "Sustainable Community Support",
      description:
        "Join a community committed to making positive environmental impact together.",
    },
  ];

  const steps = [
    { number: "01", title: "Register", description: "Create your free account" },
    {
      number: "02",
      title: "Choose Product/Service",
      description: "Browse our eco marketplace",
    },
    {
      number: "03",
      title: "Complete Transaction",
      description: "Secure payment process",
    },
    {
      number: "04",
      title: "Support Sustainability",
      description: "Make environmental impact",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="text-[#2E7D32]" size={32} />
              <span className="text-2xl font-bold text-[#2E7D32]">GreenLink</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button variant="primary" onClick={() => navigate("/register")}>
                Register
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#E8F5E9] via-white to-[#F1F8E9] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#2E7D32] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#A5D6A7] rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Connect for a <span className="text-[#2E7D32]">Greener Future</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              Marketplace for Eco Products & Environmental Services
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate("/customer/products")}
              >
                Explore Products
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/register")}
              >
                Become a Vendor
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose GreenLink?
            </h2>
            <p className="text-gray-600 text-lg">
              Everything you need for sustainable living in one platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all"
              >
                <div className="bg-[#E8F5E9] w-16 h-16 rounded-xl flex items-center justify-center text-[#2E7D32] mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-white to-[#F1F8E9]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 text-lg">
              Get started with GreenLink in 4 simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-white p-6 rounded-2xl shadow-md text-center">
                  <div className="text-5xl font-bold text-[#A5D6A7] mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-1/2 -right-8 text-[#A5D6A7]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Eco Products
            </h2>
            <p className="text-gray-600 text-lg">
              Discover our most popular sustainable products
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {products.filter((p) => p.approvalStatus === "approved").slice(0, 4).map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate("/customer/products")}
            >
              View All Products
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Join GreenLink and Make Impact Today
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Be part of the sustainable revolution. Start your journey towards a
              greener future.
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate("/register")}
            >
              Register Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf size={28} />
                <span className="text-xl font-bold">GreenLink</span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting you to a sustainable future through eco-friendly products
                and services.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>support@greenlink.id</li>
                <li>+62 812-3456-7890</li>
                <li>Jakarta, Indonesia</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Terms</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex items-center justify-between">
            <p className="text-gray-400 text-sm">
              © 2026 GreenLink. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Facebook size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <Instagram size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <Twitter size={20} className="text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}