import { useState } from "react";
import { CustomerLayout } from "../../components/CustomerLayout";
import { ProductCard } from "../../components/ProductCard";
import { products } from "../../data/mockData";
import { motion } from "motion/react";
import { SlidersHorizontal } from "lucide-react";

export function CustomerProducts() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 500000]);

  const categories = ["all", "Kitchen", "Fashion", "Electronics", "Home Care", "Stationery"];

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    const isApproved = product.approvalStatus === "approved"; // Only show approved products
    return categoryMatch && priceMatch && isApproved;
  });

  return (
    <CustomerLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Eco Products Marketplace
            </h1>
            <p className="text-gray-600">
              Discover sustainable products for a greener future
            </p>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filter Sidebar */}
          <div className="w-64 bg-white rounded-2xl shadow-md p-6 h-fit">
            <div className="flex items-center gap-2 mb-6">
              <SlidersHorizontal size={20} className="text-[#2E7D32]" />
              <h2 className="font-semibold text-gray-900">Filters</h2>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Category</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label
                    key={category}
                    className="flex items-center gap-2 cursor-pointer group"
                  >
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                      className="text-[#2E7D32] focus:ring-[#2E7D32]"
                    />
                    <span className="text-gray-700 group-hover:text-[#2E7D32] capitalize">
                      {category}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Rp 0</span>
                  <span>Rp {priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-4 text-gray-600">
              Showing {filteredProducts.length} products
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </CustomerLayout>
  );
}