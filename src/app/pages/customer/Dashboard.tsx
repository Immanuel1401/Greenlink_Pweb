import { CustomerLayout } from "../../components/CustomerLayout";
import { StatCard } from "../../components/StatCard";
import { ShoppingBag, Clock, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export function CustomerDashboard() {
  return (
    <CustomerLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, Ahmad! 👋
        </h1>
        <p className="text-gray-600 mb-8">
          Here's what's happening with your sustainable shopping
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Orders"
            value="24"
            icon={ShoppingBag}
            color="#2E7D32"
          />
          <StatCard
            title="Active Orders"
            value="3"
            icon={Clock}
            color="#FF9800"
          />
          <StatCard
            title="Completed Orders"
            value="21"
            icon={CheckCircle}
            color="#4CAF50"
          />
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recent Orders
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Order ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Total
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium">#ORD-001</td>
                  <td className="py-4 px-4 text-gray-600">2026-02-28</td>
                  <td className="py-4 px-4 font-semibold">Rp 335,000</td>
                  <td className="py-4 px-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                      Completed
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium">#ORD-002</td>
                  <td className="py-4 px-4 text-gray-600">2026-03-01</td>
                  <td className="py-4 px-4 font-semibold">Rp 275,000</td>
                  <td className="py-4 px-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                      Shipped
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium">#ORD-003</td>
                  <td className="py-4 px-4 text-gray-600">2026-03-02</td>
                  <td className="py-4 px-4 font-semibold">Rp 85,000</td>
                  <td className="py-4 px-4">
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium">
                      Processing
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </CustomerLayout>
  );
}