# GreenLink Marketplace - Panduan Lengkap

## 🌿 Tentang GreenLink

GreenLink adalah platform marketplace untuk produk dan jasa lingkungan dengan sistem verifikasi admin yang ketat.

## 👥 Role & Akses

### 1. **Customer** (Pembeli)
- **Login**: Pilih role "Customer" di halaman login (`/login`)
- **Fitur**:
  - Browse produk eco-friendly yang sudah diverifikasi
  - Tambah ke keranjang & checkout
  - Tracking pesanan real-time dengan timeline
  - Konfirmasi penerimaan barang
  - View order history

### 2. **Vendor** (Penjual)
- **Login**: Pilih role "Vendor" di halaman login (`/login`)
- **Fitur**:
  - Upload produk baru (akan masuk status "Pending Review")
  - Lihat status approval produk (Approved/Pending/Rejected)
  - Edit & hapus produk
  - Kelola pesanan
  - Dashboard analytics

### 3. **Administrator** (Verifikator)
- **Login**: Pilih role "Admin" di halaman login (`/login`)
- **Fitur**:
  - Verifikasi produk dari vendor
  - Approve atau Reject produk dengan alasan
  - Dashboard statistik approval
  - Monitoring semua produk di platform

## 📦 Sistem Order Tracking

Customer dapat tracking pesanan dengan status:
1. ✅ **Order Placed** - Pesanan dibuat
2. ✅ **Payment Confirmed** - Pembayaran dikonfirmasi
3. ✅ **Processing** - Vendor sedang memproses
4. 🚚 **Shipped** - Barang dikirim (dengan tracking number)
5. 📍 **In Transit** - Dalam perjalanan
6. 📬 **Delivered** - Sampai di tujuan
7. ✨ **Completed** - Customer konfirmasi terima barang

## 🔐 Status Approval Produk

### Approved ✓
- Produk muncul di marketplace
- Customer bisa beli
- Badge hijau "Approved"

### Pending Review ⏳
- Produk menunggu verifikasi admin
- Tidak muncul di marketplace
- Badge kuning "Pending Review"
- Estimasi review: 1-2 hari kerja

### Rejected ✗
- Produk ditolak admin
- Tidak muncul di marketplace
- Badge merah "Rejected"
- Vendor bisa lihat alasan penolakan

## 🚀 Quick Start

### Untuk Customer:
1. Login sebagai Customer di `/login`
2. Browse produk di `/customer/products`
3. Tambah ke cart & checkout
4. Track pesanan di `/customer/orders`
5. Konfirmasi saat barang diterima

### Untuk Vendor:
1. Login sebagai Vendor di `/login`
2. Upload produk di `/vendor/products`
3. Tunggu approval dari Admin (1-2 hari)
4. Produk approved akan muncul di marketplace
5. Kelola orders di `/vendor/orders`

### Untuk Admin:
1. Login sebagai Admin di `/login`
2. Lihat pending products di `/admin/dashboard`
3. Review detail produk di `/admin/products`
4. Approve atau Reject dengan alasan jelas
5. Monitor statistik approval

## 📊 Data Mock

File: `/src/app/data/mockData.ts`

- **8 produk** dengan berbagai status approval
- **3 orders** dengan tracking timeline
- Produk ID 3, 7 = Pending Review
- Produk ID 8 = Rejected
- Sisanya = Approved

## 🎨 Tech Stack

- **React** + TypeScript
- **React Router** (Data mode)
- **Tailwind CSS v4**
- **Motion** (animations)
- **Lucide React** (icons)
- **Recharts** (charts)

## 📝 Catatan Penting

1. **Product Approval**: Semua produk baru otomatis masuk status "Pending" dan butuh approval admin
2. **Order Tracking**: Customer bisa lihat real-time tracking dengan timeline visual
3. **Rejection Reason**: Admin wajib kasih alasan saat reject produk
4. **Mock Data**: Ini masih frontend-only, data belum persistent (refresh = reset)

## 🔗 Routes Penting

```
/                           → Landing page
/login                      → Login (pilih role)
/register                   → Register

/customer/dashboard         → Customer home
/customer/products          → Browse products (approved only)
/customer/orders           → Order tracking

/vendor/dashboard          → Vendor home
/vendor/products           → Manage products + approval status
/vendor/orders             → Manage orders

/admin/dashboard           → Admin home + pending products
/admin/products            → Verify all products
```

## 💡 Tips

- **Vendor**: Upload produk dengan deskripsi detail agar cepat di-approve
- **Admin**: Berikan alasan jelas saat reject agar vendor bisa perbaiki
- **Customer**: Konfirmasi terima barang untuk complete order
- Semua role bisa akses `/profile` untuk edit profile

---

**Dibuat dengan 💚 untuk lingkungan yang lebih baik**
