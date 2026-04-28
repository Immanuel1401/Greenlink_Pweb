import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Button } from "../../components/Button";
import { products, reviews } from "../../data/mockData";
import { motion } from "motion/react";
import { ShoppingCart, Star, Minus, Plus, Store } from "lucide-react";

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <CustomerLayout>
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
        </div>
      </CustomerLayout>
    );
  }

  const handleAddToCart = () => {
    navigate("/customer/cart");
  };

  return (
    <CustomerLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Product Image */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <span className="bg-[#A5D6A7] text-[#2E7D32] px-3 py-1 rounded-full text-sm font-medium">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="text-gray-600">({product.rating})</span>
            </div>

            <div className="text-4xl font-bold text-[#2E7D32] mb-6">
              Rp {product.price.toLocaleString()}
            </div>

            <p className="text-gray-600 mb-6">{product.description}</p>

            <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
              <Store className="text-[#2E7D32]" />
              <div>
                <div className="text-sm text-gray-600">Sold by</div>
                <div className="font-semibold">{product.vendor}</div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Minus size={20} />
                </button>
                <span className="text-xl font-semibold w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <div className="sticky bottom-8">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2" size={20} />
                Add to Cart
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="flex gap-6 border-b border-gray-200 mb-6">
            {["description", "reviews", "specifications"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-2 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? "text-[#2E7D32] border-b-2 border-[#2E7D32]"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "description" && (
            <div className="text-gray-700">
              <p>{product.description}</p>
              <ul className="mt-4 space-y-2">
                <li>✓ 100% Eco-friendly materials</li>
                <li>✓ Sustainable production process</li>
                <li>✓ Carbon-neutral shipping</li>
                <li>✓ Supporting environmental initiatives</li>
              </ul>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-100 pb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{review.user}</span>
                    <span className="text-sm text-gray-600">{review.date}</span>
                  </div>
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "specifications" && (
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium capitalize">
                    {key.replace(/([A-Z])/g, " $1").trim()}:
                  </span>
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
              <div className="flex justify-between p-4 bg-gray-50 rounded-lg">
                <span className="font-medium">Stock:</span>
                <span className="text-gray-700">{product.stock} units</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </CustomerLayout>
  );
}
