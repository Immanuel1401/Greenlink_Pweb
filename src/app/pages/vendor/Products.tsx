import { useEffect, useState } from "react";
import { VendorLayout } from "../../components/VendorLayout";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Modal } from "../../components/Modal";
import { Plus, Edit2, Trash2, Loader2, Package, CheckCircle, Clock, XCircle, Upload, ImageIcon, Leaf, ShieldAlert, Sparkles, Briefcase } from "lucide-react";
import { supabase } from "../../data/supabaseClient";

interface Product {
  id: string | number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  approval_status: "pending" | "approved" | "rejected";
  type: "product" | "service";
  carbon_reduction: string;
  environmental_impact: string;
  sustainability_benefits: string;
}

export function VendorProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  // State untuk Modal & Form
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    image: "",
    description: "",
    type: "product", // Default sebagai barang fisik
    carbon_reduction: "",
    environmental_impact: "",
    sustainability_benefits: "",
  });

  // READ: Ambil produk/jasa khusus milik vendor yang sedang login
  const fetchVendorProducts = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("vendor_id", user.id)
        .order("id", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error("Gagal mengambil data produk:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorProducts();
  }, []);

  // UPLOAD: Pengunggah gambar ke Supabase Storage Bucket
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("product-images")
        .getPublicUrl(filePath);

      if (data?.publicUrl) {
        setFormData((prev) => ({ ...prev, image: data.publicUrl }));
      }
    } catch (err) {
      console.error("Gagal mengunggah gambar:", err);
      alert("Gagal mengunggah gambar ke server.");
    } finally {
      setUploading(false);
    }
  };

  // Handle buka modal untuk Tambah atau Edit
  const openModal = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        stock: product.stock.toString(),
        category: product.category,
        image: product.image,
        description: (product as any).description || "",
        type: product.type || "product",
        carbon_reduction: product.carbon_reduction || "",
        environmental_impact: product.environmental_impact || "",
        sustainability_benefits: product.sustainability_benefits || "",
      });
    } else {
      setEditingProduct(null);
      setFormData({ 
        name: "", price: "", stock: "", category: "", image: "", description: "",
        type: "product", carbon_reduction: "", environmental_impact: "", sustainability_benefits: "" 
      });
    }
    setIsModalOpen(true);
  };

  // CREATE & UPDATE: Kirim muatan lengkap ke database Supabase
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setActionLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", user.id)
        .single();

      // SINKRONISASI PAYLOAD: Masukkan parameter tipe dinamis dan 3 pilar Eco-Metrics
      const payload = {
        name: formData.name,
        price: parseInt(formData.price),
        stock: parseInt(formData.stock),
        category: formData.category,
        image: formData.image || "",
        vendor_id: user.id,
        vendor_name: profile?.name || user.email?.split("@")[0] || "Vendor",
        approval_status: "pending", // Reset ke pending setiap kali diubah agar dikurasi ulang oleh admin
        description: formData.description,
        type: formData.type,
        carbon_reduction: formData.carbon_reduction || "0.5 kg CO₂e",
        environmental_impact: formData.environmental_impact || "Mengurangi dampak jejak ekologis.",
        sustainability_benefits: formData.sustainability_benefits || "Mendukung ekonomi sirkular ramah lingkungan.",
      };

      if (editingProduct) {
        const { error } = await supabase
          .from("products")
          .update(payload)
          .eq("id", editingProduct.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("products")
          .insert([payload]);
        if (error) throw error;
      }

      setIsModalOpen(false);
      fetchVendorProducts();
    } catch (err) {
      console.error("Gagal menyimpan produk:", err);
      alert("Terjadi kesalahan saat menyimpan produk.");
    } finally {
      setActionLoading(false);
    }
  };

  // DELETE: Hapus item dari database
  const handleDelete = async (id: string | number) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus katalog ini?")) return;
    try {
      setActionLoading(true);
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", id);
      
      if (error) throw error;
      fetchVendorProducts();
    } catch (err) {
      console.error("Gagal menghapus produk:", err);
      alert("Gagal menghapus produk.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <VendorLayout>
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Manage Catalog</h1>
            <p className="text-sm text-gray-500 font-medium mt-1">Add, update, and track your eco products or green services</p>
          </div>
          <Button 
            onClick={() => openModal()} 
            className="bg-[#2E7D32] hover:bg-[#256629] text-white rounded-xl px-5 py-3 flex items-center gap-2 font-bold shadow-md transition-all active:scale-95"
          >
            <Plus size={18} /> Add Item Catalog
          </Button>
        </div>

        {/* List Grid Item */}
        {loading ? (
          <div className="text-center py-20 text-gray-400 flex flex-col items-center justify-center gap-2">
            <Loader2 className="animate-spin text-[#2E7D32]" size={40} />
            <p className="font-medium text-sm">Menghubungkan ke inventaris gudang...</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const isItemService = product.type === "service";
              return (
                <div key={product.id} className="bg-white rounded-3xl border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all duration-300">
                  <div>
                    <div className="relative h-48 w-full bg-gray-50 overflow-hidden">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300 font-bold bg-gray-100">NO IMAGE</div>
                      )}
                      
                      {/* Badge Status Verifikasi Kurasi Admin */}
                      <div className="absolute top-4 right-4">
                        {product.approval_status === "approved" && (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500 text-white rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm"><CheckCircle size={12}/> Approved</span>
                        )}
                        {product.approval_status === "pending" && (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-white rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm"><Clock size={12}/> Pending</span>
                        )}
                        {product.approval_status === "rejected" && (
                          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500 text-white rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm"><XCircle size={12}/> Rejected</span>
                        )}
                      </div>

                      {/* Badge Jenis Item: Product vs Service */}
                      <span className={`absolute bottom-4 left-4 text-[9px] font-black text-white px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm flex items-center gap-1 ${
                        isItemService ? "bg-[#52B69A]" : "bg-[#2E7D32]"
                      }`}>
                        {isItemService ? <Briefcase size={10} /> : <Package size={10} />}
                        {product.type || "product"}
                      </span>
                    </div>
                    
                    <div className="p-6 space-y-2">
                      <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-md uppercase tracking-wider">{product.category}</span>
                      <h3 className="font-black text-xl text-gray-800 tracking-tight line-clamp-1 mt-1">{product.name}</h3>
                      
                      <div className="flex justify-between items-center pt-1">
                        <p className="font-black text-gray-900 text-md">Rp {product.price.toLocaleString("id-ID")}</p>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                          {isItemService ? "Kuota Slot: " : "Stok: "}
                          <span className={product.stock > 0 ? "text-gray-700 font-black" : "text-red-500 font-black"}>
                            {isItemService ? "Unlimited" : product.stock}
                          </span>
                        </p>
                      </div>

                      {/* Tampilan Ringkas Preview Karbon Ekologis */}
                      <div className="mt-3 pt-2 border-t border-dashed border-gray-100 flex items-center gap-1 text-[10px] font-bold text-[#2E7D32]">
                        <Leaf size={11} className="fill-[#2E7D32]" />
                        <span>Est. Karbon: {product.carbon_reduction || "0.5 kg CO₂e"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-gray-50 flex gap-2 mt-2">
                    <button onClick={() => openModal(product)} disabled={actionLoading} className="flex-1 py-3 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50">
                      <Edit2 size={14} /> Edit
                    </button>
                    <button onClick={() => handleDelete(product.id)} disabled={actionLoading} className="py-3 px-4 bg-red-50 hover:bg-red-100 text-red-500 rounded-xl font-bold transition-colors disabled:opacity-50">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-gray-200 rounded-[2rem] text-center py-16 text-gray-400 flex flex-col items-center justify-center">
            <Package size={48} className="text-gray-300 mb-3" />
            <h3 className="font-bold text-lg text-gray-700">Belum Ada Item</h3>
            <p className="text-sm max-w-xs mt-1">Mulai isi tokomu dengan produk atau layanan jasa pertamamu sekarang.</p>
          </div>
        )}

        {/* Modal Form Tambah/Edit Lengkap */}
        <Modal isOpen={isModalOpen} onClose={() => !actionLoading && !uploading && setIsModalOpen(false)} title={editingProduct ? "Edit Catalog Item" : "Add New Catalog Item"} size="md">
          <form onSubmit={handleSubmit} className="space-y-4 p-1 max-h-[75vh] overflow-y-auto pr-1 custom-scrollbar">
            
            {/* INPUT RADIO SELECTOR: Memilih Sifat Dasar Item */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Catalog Type</label>
              <div className="grid grid-cols-2 gap-3">
                <label className={`p-4 border rounded-2xl flex items-center gap-3 cursor-pointer transition-all ${formData.type === "product" ? "border-[#2E7D32] bg-green-50/30 font-black text-[#2E7D32]" : "border-gray-100 bg-white text-gray-500"}`}>
                  <input type="radio" name="type" value="product" checked={formData.type === "product"} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="accent-[#2E7D32]" />
                  <span className="text-sm">📦 Physical Product</span>
                </label>
                <label className={`p-4 border rounded-2xl flex items-center gap-3 cursor-pointer transition-all ${formData.type === "service" ? "border-[#52B69A] bg-teal-50/30 font-black text-[#52B69A]" : "border-gray-100 bg-white text-gray-500"}`}>
                  <input type="radio" name="type" value="service" checked={formData.type === "service"} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="accent-[#52B69A]" />
                  <span className="text-sm">📅 Green Service</span>
                </label>
              </div>
            </div>

            <Input label="Item Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Reusable Bamboo Straw / Consulting Session" required disabled={actionLoading} />
            
            {/* GRID HARGA & STOK/KUOTA: Dibuat Adaptif Mengikuti Pilihan Vendor */}
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label={formData.type === "service" ? "Tarif Layanan (Rupiah)" : "Harga Barang (Rupiah)"} 
                type="number" 
                value={formData.price} 
                onChange={(e) => setFormData({ ...formData, price: e.target.value })} 
                placeholder={formData.type === "service" ? "e.g. 150000" : "e.g. 45000"} 
                required 
                disabled={actionLoading} 
              />
              
              <Input 
                // Label berubah dinamis agar vendor paham fungsinya sesuai tipe katalog
                label={formData.type === "service" ? "Kuota Slot Tersedia" : "Stok Barang"} 
                type="number" 
                value={formData.stock} 
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })} 
                placeholder={formData.type === "service" ? "e.g. 5 (Sesi/Hari)" : "e.g. 25"} 
                required 
                disabled={actionLoading} 
              />
            </div>

            {/* Dropdown Kategori / Ketikan Bebas untuk Jasa */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Category</label>
              {formData.type === "product" ? (
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-5 py-4 border border-gray-100 bg-gray-50/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32] font-medium text-sm transition-all cursor-pointer disabled:opacity-50" required disabled={actionLoading}>
                  <option value="" disabled hidden>Select a category</option>
                  <option value="Zero Waste">Zero Waste</option>
                  <option value="Eco Fashion">Eco Fashion</option>
                  <option value="Organic Care">Organic Care</option>
                  <option value="Sustainable Home">Sustainable Home</option>
                  <option value="Upcycled Craft">Upcycled Craft</option>
                </select>
              ) : (
                <Input value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} placeholder="e.g. E-Waste Handling, Eco Education, Carbon Offset" required disabled={actionLoading} />
              )}
            </div>

            {/* --- FORM PANEL BARU: INPUT ECO-METRICS MANDATORI --- */}
            <div className="p-5 bg-[#E8F5E9]/30 rounded-[2rem] border border-green-100/60 space-y-4">
              <div className="flex items-center gap-2 text-[#2E7D32] font-black text-xs uppercase tracking-wider mb-1">
                <Leaf size={14} className="fill-[#2E7D32]" />
                <span>Eco Verification Metrics</span>
              </div>
              
              <Input label="Estimasi Pengurangan Karbon" value={formData.carbon_reduction} onChange={(e) => setFormData({ ...formData, carbon_reduction: e.target.value })} placeholder="e.g. 1.8 kg CO₂e" required disabled={actionLoading} />
              
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 flex items-center gap-1 uppercase tracking-wider ml-1">
                  <ShieldAlert size={12} className="text-amber-600" /> Dampak Lingkungan Langsung
                </label>
                <textarea value={formData.environmental_impact} onChange={(e) => setFormData({ ...formData, environmental_impact: e.target.value })} placeholder="Jelaskan kontribusi instan barang/jasa ini terhadap kelestarian alam..." rows={2} className="w-full px-5 py-3 border border-gray-100 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32] font-medium text-xs transition-all disabled:opacity-50" required disabled={actionLoading} />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 flex items-center gap-1 uppercase tracking-wider ml-1">
                  <Sparkles size={12} className="text-blue-600" /> Manfaat Keberlanjutan Sirkular
                </label>
                <textarea value={formData.sustainability_benefits} onChange={(e) => setFormData({ ...formData, sustainability_benefits: e.target.value })} placeholder="Jelaskan dampak sirkular atau siklus hidup produk jangka panjang..." rows={2} className="w-full px-5 py-3 border border-gray-100 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32] font-medium text-xs transition-all disabled:opacity-50" required disabled={actionLoading} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">General Description</label>
              <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Jelaskan detail spesifikasi teknis barang atau rincian agenda jasa..." rows={2} className="w-full px-5 py-4 border border-gray-100 bg-gray-50/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#2E7D32] font-medium text-sm transition-all disabled:opacity-50" disabled={actionLoading} />
            </div>
            
            {/* IMAGE UPLOADER */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Product Image</label>
              <div className="flex gap-4 items-center p-4 bg-gray-50/50 border border-gray-100 rounded-2xl relative group/img">
                <div className="w-16 h-16 bg-white border border-gray-100 rounded-xl flex items-center justify-center overflow-hidden shrink-0 shadow-sm relative">
                  {formData.image ? (
                    <>
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setFormData((prev) => ({ ...prev, image: "" }))} className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity text-white rounded-xl" disabled={actionLoading || uploading}>
                        <Trash2 size={16} className="text-red-200 hover:text-red-400" />
                      </button>
                    </>
                  ) : (
                    <ImageIcon className="text-gray-300" size={24} />
                  )}
                </div>

                <div className="flex-1 relative">
                  <input type="file" accept="image/*" onChange={handleImageUpload} disabled={actionLoading || uploading} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                  <div className="w-full py-3 px-4 border border-dashed border-gray-200 bg-white hover:bg-gray-50 rounded-xl font-bold text-xs text-gray-600 flex items-center justify-center gap-2 transition-colors">
                    {uploading ? (
                      <>
                        <Loader2 className="animate-spin text-[#2E7D32]" size={14} />
                        <span>Uploading file...</span>
                      </>
                    ) : (
                      <>
                        <Upload size={14} className="text-[#2E7D32]" />
                        <span>{formData.image ? "Change Image File" : "Choose Image File"}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" className="flex-1 rounded-xl py-4 font-bold border-gray-100" onClick={() => setIsModalOpen(false)} disabled={actionLoading || uploading}>Cancel</Button>
              <Button type="submit" variant="primary" className="flex-1 rounded-xl py-4 font-bold bg-[#2E7D32] flex items-center justify-center gap-2 shadow-lg shadow-green-100" disabled={actionLoading || uploading}>
                {actionLoading ? <Loader2 className="animate-spin" size={16} /> : "Submit to Admin"}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </VendorLayout>
  );
}