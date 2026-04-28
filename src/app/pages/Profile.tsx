import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { CustomerLayout } from "../components/CustomerLayout";
import { VendorLayout } from "../components/VendorLayout";
import { AdminLayout } from "../components/AdminLayout";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Modal } from "../components/Modal";
import { motion } from "motion/react";
import { User, Mail, Phone, MapPin, Edit, LogOut } from "lucide-react";

export function Profile() {
  const navigate = useNavigate();
  const location = useLocation();
  const isVendor = location.pathname.includes("/vendor");
  const isAdmin = location.pathname.includes("/admin");
  const [showEditModal, setShowEditModal] = useState(false);

  const Layout = isAdmin ? AdminLayout : isVendor ? VendorLayout : CustomerLayout;
  
  const userRole = isAdmin ? "Admin" : isVendor ? "Vendor Account" : "Customer";

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-[#2E7D32] to-[#A5D6A7] rounded-full flex items-center justify-center mx-auto mb-4">
                <User size={48} className="text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                Ahmad Rizki
              </h2>
              <p className="text-gray-600 mb-4">
                {userRole}
              </p>
              <Button
                variant="outline"
                fullWidth
                onClick={() => setShowEditModal(true)}
              >
                <Edit className="mr-2" size={18} />
                Edit Profile
              </Button>
              <Button
                variant="outline"
                fullWidth
                className="mt-3 !text-red-600 !border-red-600 hover:!bg-red-50"
                onClick={handleLogout}
              >
                <LogOut className="mr-2" size={18} />
                Logout
              </Button>
            </div>
          </div>

          {/* Profile Information */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Personal Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <User className="text-[#2E7D32]" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">Full Name</div>
                    <div className="font-medium">Ahmad Rizki</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <Mail className="text-[#2E7D32]" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">Email</div>
                    <div className="font-medium">ahmad.rizki@email.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <Phone className="text-[#2E7D32]" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">Phone</div>
                    <div className="font-medium">+62 812-3456-7890</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <MapPin className="text-[#2E7D32]" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">Address</div>
                    <div className="font-medium">
                      Jl. Sudirman No. 123, Jakarta Pusat, 10220
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Account Settings
              </h3>
              <div className="space-y-3">
                <button className="w-full text-left p-4 hover:bg-gray-50 rounded-xl transition-colors">
                  <div className="font-medium text-gray-900">
                    Change Password
                  </div>
                  <div className="text-sm text-gray-600">
                    Update your password to keep your account secure
                  </div>
                </button>
                <button className="w-full text-left p-4 hover:bg-gray-50 rounded-xl transition-colors">
                  <div className="font-medium text-gray-900">
                    Notification Settings
                  </div>
                  <div className="text-sm text-gray-600">
                    Manage email and push notifications
                  </div>
                </button>
                <button className="w-full text-left p-4 hover:bg-gray-50 rounded-xl transition-colors">
                  <div className="font-medium text-gray-900">Privacy Settings</div>
                  <div className="text-sm text-gray-600">
                    Control your data and privacy preferences
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Profile"
        size="md"
      >
        <form onSubmit={(e) => { e.preventDefault(); setShowEditModal(false); }}>
          <div className="space-y-4">
            <Input label="Full Name" defaultValue="Ahmad Rizki" required />
            <Input
              label="Email"
              type="email"
              defaultValue="ahmad.rizki@email.com"
              required
            />
            <Input label="Phone" defaultValue="+62 812-3456-7890" required />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address <span className="text-red-500">*</span>
              </label>
              <textarea
                defaultValue="Jl. Sudirman No. 123, Jakarta Pusat, 10220"
                rows={3}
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
              onClick={() => setShowEditModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
}