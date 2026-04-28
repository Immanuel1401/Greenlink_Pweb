import { useState } from "react";
import { CustomerLayout } from "../../components/CustomerLayout";
import { StatusBadge } from "../../components/StatusBadge";
import { Modal } from "../../components/Modal";
import { Button } from "../../components/Button";
import { orders, products } from "../../data/mockData";
import { motion } from "motion/react";
import { Eye, Package, Truck, CheckCircle, MapPin, Clock } from "lucide-react";

export function CustomerOrders() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showTrackingModal, setShowTrackingModal] = useState(false);

  const handleViewTracking = (order: any) => {
    setSelectedOrder(order);
    setShowTrackingModal(true);
  };

  const handleCompleteOrder = (orderId: string) => {
    // In real app, this would update the order status
    alert(`Order ${orderId} marked as completed!`);
    setShowTrackingModal(false);
  };

  return (
    <CustomerLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Order ID
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">
                    Date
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
                {orders.filter((order) => order.customerId === 1).map((order, index) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-6 font-medium">{order.id}</td>
                    <td className="py-4 px-6 text-gray-600">{order.date}</td>
                    <td className="py-4 px-6">
                      <div className="text-sm">
                        {order.products.map((item) => (
                          <div key={item.productId} className="text-gray-700">
                            {item.productName} (x{item.quantity})
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6 font-semibold">
                      Rp {order.total.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-4 px-6">
                      <button 
                        onClick={() => handleViewTracking(order)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Eye size={20} className="text-gray-600" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Order Tracking Modal */}
      {selectedOrder && (
        <Modal
          isOpen={showTrackingModal}
          onClose={() => setShowTrackingModal(false)}
          title={`Order Tracking - ${selectedOrder.id}`}
        >
          <div className="space-y-6">
            {/* Order Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Order Date</p>
                  <p className="font-medium text-gray-900">{selectedOrder.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="font-medium text-gray-900">
                    Rp {selectedOrder.total.toLocaleString("id-ID")}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-500">Shipping Address</p>
                  <p className="font-medium text-gray-900">{selectedOrder.shippingAddress}</p>
                </div>
                {selectedOrder.trackingNumber && (
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500">Tracking Number</p>
                    <p className="font-medium text-[#2E7D32]">{selectedOrder.trackingNumber}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Products List */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
              <div className="space-y-2">
                {selectedOrder.products.map((item: any) => (
                  <div key={item.productId} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{item.productName}</p>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-900">
                      Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Order Timeline</h3>
              <div className="space-y-4">
                {selectedOrder.timeline.map((step: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.completed
                            ? "bg-[#2E7D32] text-white"
                            : "bg-gray-200 text-gray-400"
                        }`}
                      >
                        {step.status === "Order Placed" && <Package size={20} />}
                        {step.status === "Payment Confirmed" && <CheckCircle size={20} />}
                        {step.status === "Processing" && <Clock size={20} />}
                        {step.status === "Shipped" && <Truck size={20} />}
                        {step.status === "In Transit" && <MapPin size={20} />}
                        {step.status === "Delivered" && <CheckCircle size={20} />}
                        {step.status === "Completed" && <CheckCircle size={20} />}
                      </div>
                      {index < selectedOrder.timeline.length - 1 && (
                        <div
                          className={`w-0.5 h-12 ${
                            step.completed ? "bg-[#2E7D32]" : "bg-gray-200"
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <p
                        className={`font-semibold ${
                          step.completed ? "text-gray-900" : "text-gray-400"
                        }`}
                      >
                        {step.status}
                      </p>
                      {step.date && (
                        <p className="text-sm text-gray-500 mt-1">{step.date}</p>
                      )}
                      {!step.completed && index === selectedOrder.timeline.findIndex((s: any) => !s.completed) && (
                        <p className="text-sm text-[#2E7D32] mt-1">Current Status</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            {selectedOrder.status === "delivered" && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-3">
                  Apakah Anda sudah menerima pesanan ini? Konfirmasi penerimaan untuk menyelesaikan transaksi.
                </p>
                <Button
                  onClick={() => handleCompleteOrder(selectedOrder.id)}
                  className="w-full"
                >
                  <CheckCircle size={18} />
                  Confirm Receipt & Complete Order
                </Button>
              </div>
            )}

            {selectedOrder.status === "in-transit" && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  📦 Pesanan Anda sedang dalam perjalanan. Estimasi tiba dalam 1-2 hari kerja.
                </p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </CustomerLayout>
  );
}