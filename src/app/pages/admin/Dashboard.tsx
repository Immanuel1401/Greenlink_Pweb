import { AdminLayout } from "../../components/AdminLayout";
import { StatCard } from "../../components/StatCard";
import { Package, CheckCircle, XCircle, Clock } from "lucide-react";
import { products } from "../../data/mockData";

export function AdminDashboard() {
  const pendingProducts = products.filter((p) => p.approvalStatus === "pending").length;
  const approvedProducts = products.filter((p) => p.approvalStatus === "approved").length;
  const rejectedProducts = products.filter((p) => p.approvalStatus === "rejected").length;
  const totalProducts = products.length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Kelola dan verifikasi produk yang diajukan vendor
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Products"
            value={totalProducts}
            icon={Package}
            color="#2196F3"
          />
          <StatCard
            title="Pending Verification"
            value={pendingProducts}
            icon={Clock}
            color="#FF9800"
          />
          <StatCard
            title="Approved Products"
            value={approvedProducts}
            icon={CheckCircle}
            color="#4CAF50"
          />
          <StatCard
            title="Rejected Products"
            value={rejectedProducts}
            icon={XCircle}
            color="#F44336"
          />
        </div>

        {/* Pending Products Overview */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Pending Product Verification
          </h2>
          {pendingProducts > 0 ? (
            <div className="space-y-4">
              {products
                .filter((p) => p.approvalStatus === "pending")
                .map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">
                        by {product.vendor} • {product.category}
                      </p>
                      <p className="text-sm text-[#2E7D32] font-semibold mt-1">
                        Rp {product.price.toLocaleString("id-ID")}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                      Pending Review
                    </span>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Clock size={48} className="mx-auto mb-3 text-gray-400" />
              <p>No pending products for verification</p>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 text-sm">
              <CheckCircle size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-900">
                  <span className="font-medium">Reusable Bamboo Cutlery Set</span> has been approved
                </p>
                <p className="text-gray-500 text-xs">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <XCircle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-900">
                  <span className="font-medium">Compost Bin for Kitchen</span> has been rejected
                </p>
                <p className="text-gray-500 text-xs">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <CheckCircle size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-900">
                  <span className="font-medium">Organic Cotton Tote Bag</span> has been approved
                </p>
                <p className="text-gray-500 text-xs">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}