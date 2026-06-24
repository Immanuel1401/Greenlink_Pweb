import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router';
import { supabase } from '../data/supabaseClient';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps { allowedRole: 'customer' | 'vendor' | 'admin'; }

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRole }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkUserRole = async () => {
      try {
        // 1. Ambil data user yang sedang login session-nya
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (authError || !user) {
          setIsAuthorized(false);
          setIsLoading(false);
          return;
        }

        // 2. Tarik data role dari tabel profiles berdasarkan UUID user
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (profileError || !profile) {
          setIsAuthorized(false);
        } else if (profile.role === allowedRole) {
          // Jika role di database cocok dengan role yang diperbolehkan di halaman ini
          setIsAuthorized(true);
        } else {
          setIsAuthorized(false);
        }
      } catch (err) {
        console.error("Auth check error:", err);
        setIsAuthorized(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkUserRole();
  }, [allowedRole]);

  // Tampilkan loading sebentar saat sistem sedang mengecek ke Supabase
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-green-700 mb-2" size={40} />
        <p className="text-sm font-medium text-gray-500">Memverifikasi Hak Akses...</p>
      </div>
    );
  }

  // Jika lolos verifikasi, tampilkan halaman aslinya (Outlet)
  // Jika gagal, lempar paksa ke halaman login
  return isAuthorized ? <Outlet /> : <Navigate to="/login" replace />;
};