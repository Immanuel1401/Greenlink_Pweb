import { VendorLayout } from "../../components/VendorLayout";
import { StatCard } from "../../components/StatCard";
import { Package, DollarSign, ShoppingCart, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { salesData } from "../../data/mockData";

export function VendorDashboard() {
  return (
    <VendorLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Vendor Dashboard 📊
        </h1>
        <p className="text-gray-600 mb-8">
          Overview of your store performance
        </p>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Products"
            value="8"
            icon={Package}
            color="#2E7D32"
          />
          <StatCard
            title="Total Sales"
            value="156"
            icon={ShoppingCart}
            color="#FF9800"
          />
          <StatCard
            title="Revenue"
            value="Rp 42.5M"
            icon={DollarSign}
            color="#4CAF50"
          />
          <StatCard
            title="Pending Orders"
            value="12"
            icon={TrendingUp}
            color="#2196F3"
          />
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Sales Overview
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value: number) => `Rp ${value.toLocaleString()}`}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#2E7D32"
                strokeWidth={3}
                dot={{ fill: "#2E7D32", r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="font-medium">New order received</p>
                <p className="text-sm text-gray-600">Order #ORD-156 - Rp 275,000</p>
              </div>
              <span className="text-sm text-gray-600">2 hours ago</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="font-medium">Product stock updated</p>
                <p className="text-sm text-gray-600">
                  Bamboo Cutlery Set restocked
                </p>
              </div>
              <span className="text-sm text-gray-600">5 hours ago</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <p className="font-medium">New review posted</p>
                <p className="text-sm text-gray-600">5-star review on Cotton Tote Bag</p>
              </div>
              <span className="text-sm text-gray-600">1 day ago</span>
            </div>
          </div>
        </div>
      </motion.div>
    </VendorLayout>
  );
}