import { useState } from "react";
import { VendorLayout } from "../../components/VendorLayout";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { Input } from "../../components/Input";
import { products } from "../../data/mockData";
import { motion } from "motion/react";
import { Plus, Edit, Trash2, Upload } from "lucide-react";

export function VendorProducts() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  const vendorProducts = products.slice(0, 4); // Mock vendor products

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAddModal(false);
    // Reset form
    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
      description: "",
    });
  };

  return (
    <VendorLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Manage Products
            </h1>
            <p className="text-gray-600">
              Add, edit, or remove your eco products
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="mr-2" size={20} />
            Add Product
          </Button>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Product
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Category
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Price
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Stock
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Approval Status
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {vendorProducts.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="bg-[#A5D6A7] text-[#2E7D32] px-3 py-1 rounded-full text-xs font-medium">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-semibold">
                      Rp {product.price.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-gray-600">{product.stock} units</td>
                    <td className="py-4 px-6">
                      {product.approvalStatus === "approved" && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          ✓ Approved
                        </span>
                      )}
                      {product.approvalStatus === "pending" && (
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                          ⏳ Pending Review
                        </span>
                      )}
                      {product.approvalStatus === "rejected" && (
                        <div>
                          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                            ✗ Rejected
                          </span>
                          {product.rejectionReason && (
                            <p className="text-xs text-red-600 mt-1">
                              {product.rejectionReason}
                            </p>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit size={18} className="text-blue-600" />
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={18} className="text-red-600" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Add Product Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Product"
        size="lg"
      >
        <form onSubmit={handleSubmit}>
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              ℹ️ <strong>Product Verification:</strong> Semua produk baru akan direview oleh Admin terlebih dahulu sebelum dapat ditampilkan di marketplace. Proses verifikasi biasanya memakan waktu 1-2 hari kerja.
            </p>
          </div>

          <div className="space-y-4">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Image <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#2E7D32] transition-colors cursor-pointer">
                <Upload className="mx-auto mb-3 text-gray-400" size={48} />
                <p className="text-gray-600 mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm text-gray-500">PNG, JPG up to 5MB</p>
              </div>
            </div>

            <Input
              label="Product Name"
              placeholder="e.g., Bamboo Cutlery Set"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent"
                  required
                >
                  <option value="">Select category</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Home Care">Home Care</option>
                  <option value="Stationery">Stationery</option>
                </select>
              </div>

              <Input
                label="Price (Rp)"
                type="number"
                placeholder="125000"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </div>

            <Input
              label="Stock"
              type="number"
              placeholder="50"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Describe your eco-friendly product..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => setShowAddModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              Save Product
            </Button>
          </div>
        </form>
      </Modal>
    </VendorLayout>
  );
}