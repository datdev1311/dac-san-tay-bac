import { useCallback, useEffect, useState } from 'react';
import { supabase, fetchSiteData, type Banner, type ContactInfo, type Product, type Review } from '@/lib/supabase';
import Home from '@/pages/Home';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';

function useSiteData() {
  const [data, setData] = useState<{
    products: Product[];
    banners: Banner[];
    reviews: Review[];
    contact: ContactInfo;
  }>({ products: [], banners: [], reviews: [], contact: {
    name: '', phone: '', zalo_url: '', facebook_url: '', avatar_url: '',
  } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const result = await fetchSiteData();
      setData(result);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Không tải được dữ liệu');
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, reload: load };
}

function App() {
  const isAdminRoute = window.location.pathname === '/admin';
  const [loggedIn, setLoggedIn] = useState(sessionStorage.getItem('admin_auth') === '1');
  const { data, loading, error, reload } = useSiteData();

  useEffect(() => {
    if (!isAdminRoute || loggedIn) reload();
  }, [isAdminRoute, loggedIn, reload]);

  useEffect(() => {
    const channel = supabase
      .channel('site-data')
      .on('postgres_changes', { event: '*', schema: 'public' }, () => reload())
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [reload]);

  if (isAdminRoute) {
    if (!loggedIn) return <AdminLogin onSuccess={() => setLoggedIn(true)} />;
    return (
      <AdminDashboard
        products={data.products}
        banners={data.banners}
        reviews={data.reviews}
        contact={data.contact}
        onChange={reload}
      />
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-200 border-t-amber-700" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4 text-center">
        <div>
          <p className="text-lg font-semibold text-stone-800">Không tải được trang</p>
          <p className="mt-2 text-sm text-stone-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-full bg-amber-700 px-6 py-2 text-sm font-semibold text-white"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <Home
      products={data.products}
      banners={data.banners}
      reviews={data.reviews}
      contact={data.contact}
    />
  );
}

export default App;
