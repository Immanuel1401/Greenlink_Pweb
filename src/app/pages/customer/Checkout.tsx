import { useState } from "react";
import { useNavigate } from "react-router";
import { CustomerLayout } from "../../components/CustomerLayout";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Modal } from "../../components/Modal";
import { products } from "../../data/mockData";
import { motion } from "motion/react";
import { CreditCard, Wallet, Building, CheckCircle } from "lucide-react";

export function Checkout() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const cartItems = [
    { product: products[0], quantity: 2 },
    { product: products[1], quantity: 1 },
  ];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = 25000;
  const total = subtotal + shipping;

  const handleConfirmOrder = () => {
    setShowSuccessModal(true);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    navigate("/customer/orders");
  };

  const paymentMethods = [
    { id: "credit-card", name: "Credit Card", icon: <CreditCard size={24} /> },
    { id: "e-wallet", name: "E-Wallet", icon: <Wallet size={24} /> },
    { id: "bank-transfer", name: "Bank Transfer", icon: <Building size={24} /> },
  ];

  return (
    <CustomerLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Shipping Address
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Full Name" placeholder="John Doe" required />
                <Input label="Phone Number" placeholder="+62 812-3456-7890" required />
                <div className="md:col-span-2">
                  <Input label="Address" placeholder="Street address" required />
                </div>
                <Input label="City" placeholder="Jakarta" required />
                <Input label="Postal Code" placeholder="12345" required />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Payment Method
              </h2>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === method.id
                        ? "border-[#2E7D32] bg-[#E8F5E9]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={
                          paymentMethod === method.id
                            ? "text-[#2E7D32]"
                            : "text-gray-600"
                        }
                      >
                        {method.icon}
                      </div>
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                  </button>
                ))}
              </div>

              {paymentMethod === "credit-card" && (
                <div className="space-y-4">
                  <Input label="Card Number" placeholder="1234 5678 9012 3456" required />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Expiry Date" placeholder="MM/YY" required />
                    <Input label="CVV" placeholder="123" required />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Order Details
              </h2>

              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm line-clamp-2">
                        {item.product.name}
                      </h4>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <div className="font-semibold text-sm">
                      Rp {(item.product.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rp {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Rp {shipping.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span className="text-[#2E7D32]">
                      Rp {total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleConfirmOrder}
              >
                Confirm Order
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={handleCloseModal}
        title="Order Confirmed!"
        size="md"
      >
        <div className="text-center py-6">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600" size={48} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Thank you for your order!
          </h3>
          <p className="text-gray-600 mb-6">
            Your order has been successfully placed. We'll send you a confirmation
            email shortly.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="text-sm text-gray-600 mb-1">Order Number</div>
            <div className="text-xl font-bold text-[#2E7D32]">#ORD-{Date.now()}</div>
          </div>
          <Button variant="primary" size="lg" fullWidth onClick={handleCloseModal}>
            View My Orders
          </Button>
        </div>
      </Modal>
    </CustomerLayout>
  );
}
