import { useState } from "react";
import { VendorLayout } from "../../components/VendorLayout";
import { StatusBadge } from "../../components/StatusBadge";
import { orders, products } from "../../data/mockData";
import { motion } from "motion/react";

export function VendorOrders() {
  const [orderStatuses, setOrderStatuses] = useState<{ [key: string]: string }>(
    orders.reduce((acc, order) => ({ ...acc, [order.id]: order.status }), {})
  );

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrderStatuses({ ...orderStatuses, [orderId]: newStatus });
  };

  return (
    <VendorLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Orders</h1>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Order ID
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Customer
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Products
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Total
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-6 font-medium">{order.id}</td>
                    <td className="py-4 px-6 text-gray-700">
                      {order.customerName}
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm">
                        {order.products.map((item) => {
                          const product = products.find(
                            (p) => p.id === item.productId
                          );
                          return (
                            <div key={item.productId} className="text-gray-700">
                              {product?.name} (x{item.quantity})
                            </div>
                          );
                        })}
                      </div>
                    </td>
                    <td className="py-4 px-6 font-semibold">
                      Rp {order.total.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge
                        status={
                          orderStatuses[order.id] as
                            | "pending"
                            | "paid"
                            | "completed"
                            | "cancelled"
                        }
                      />
                    </td>
                    <td className="py-4 px-6">
                      <select
                        value={orderStatuses[order.id]}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </VendorLayout>
  );
}
