import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

const PaymentVerification: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Tangkap data yang dilempar dari Checkout.tsx
  // Jika user mengakses halaman ini langsung lewat URL, pakai default dummy
  const { 
    orderId = "GL-000000", 
    totalAmount = 0, 
    itemsCount = 0 
  } = location.state || {};

  const [hasPaid, setHasPaid] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleVerification = () => {
    setErrorMessage('');

    // Validasi 1: Jika user belum memilih opsi sama sekali
    if (hasPaid === null) {
      setErrorMessage('Silakan pilih salah satu opsi di bawah terlebih dahulu!');
      return;
    }

    // Validasi 2: Jika user blak-blakan klik "Belum Bayar"
    if (hasPaid === false) {
      setErrorMessage('Maaf, silakan lakukan pembayaran ke rekening bank terlebih dahulu sebelum melakukan konfirmasi.');
      return;
    }

    // Skenario 3: User mengaku sudah bayar -> Jalankan loading epok-epok (simulasi)
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsConfirmed(true);
    }, 3000); // Loading pura-pura selama 3 detik
  };

  // Tampilan ketika sukses terverifikasi
  if (isConfirmed) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-md max-w-md w-full text-center border border-gray-100">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Confirmed!</h2>
          <p className="text-gray-600 text-sm mb-6">
            Thank you for your order! Your sustainable products are being prepared for a greener journey.
          </p>
          <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-4 mb-6">
            <span className="text-xs text-gray-400 block uppercase tracking-wider font-semibold">Order Tracking Number</span>
            <span className="text-xl font-bold text-green-700">#{orderId}</span>
          </div>
          <button 
            onClick={() => navigate('/customer/orders')} 
            className="w-full bg-green-700 hover:bg-green-800 text-white font-medium py-3 rounded-xl transition duration-200"
          >
            Track My Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-gray-100">
        
        {/* Header */}
        <div className="border-b border-gray-100 pb-4 mb-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Verifikasi Pembayaran Bank
          </h2>
          <p className="text-xs text-gray-500 mt-1">Satu langkah lagi untuk menyelesaikan pesananmu.</p>
        </div>

        {/* Ringkasan Orderan */}
        <div className="bg-gray-50 rounded-xl p-4 mb-5 border border-gray-200/60">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Ringkasan Pesanan</h3>
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>ID Pesanan</span>
            <span className="font-mono font-semibold text-gray-800">{orderId}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Jumlah Item</span>
            <span className="font-semibold text-gray-800">{itemsCount} Produk</span>
          </div>
          <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Total Tagihan</span>
            <span className="text-lg font-bold text-green-700">Rp {totalAmount.toLocaleString('id-ID')}</span>
          </div>
        </div>

        {/* Opsi Pertanyaan */}
        <div className="mb-5">
          <label className="text-sm font-semibold text-gray-700 block mb-3">
            Apakah Anda sudah melakukan transfer bank?
          </label>
          <div className="grid grid-cols-2 gap-3">
            {/* Opsi Sudah */}
            <button
              type="button"
              onClick={() => { setHasPaid(true); setErrorMessage(''); }}
              className={`p-3 rounded-xl border-2 text-center transition-all ${
                hasPaid === true
                  ? 'border-green-600 bg-green-50/50 text-green-700 font-semibold'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              Ya, Sudah Bayar
            </button>
            {/* Opsi Belum */}
            <button
              type="button"
              onClick={() => { setHasPaid(false); }}
              className={`p-3 rounded-xl border-2 text-center transition-all ${
                hasPaid === false
                  ? 'border-red-500 bg-red-50/50 text-red-700 font-semibold'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              Belum Bayar
            </button>
          </div>
        </div>

        {/* Alert Warning Error */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 text-red-700 text-xs leading-relaxed animate-fade-in">
            <svg className="w-4 h-4 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Tombol Konfirmasi Akhir */}
        <button
          onClick={handleVerification}
          disabled={isLoading}
          className={`w-full py-3 rounded-xl font-medium text-white flex items-center justify-center gap-2 transition duration-200 ${
            isLoading 
              ? 'bg-green-600/70 cursor-not-allowed' 
              : 'bg-green-700 hover:bg-green-800 active:scale-[0.99]'
          }`}
        >
          {isLoading ? (
            <>
              {/* Spinner Animasi Loading */}
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Mengecek Sistem...</span>
            </>
          ) : (
            <span>Konfirmasi Pembayaran</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default PaymentVerification;