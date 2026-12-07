import { useState } from 'react';
import { LogOut, Loader2, Package, Image as ImageIcon, Phone, MessageSquare, ExternalLink } from 'lucide-react';
import type { Banner, ContactInfo, Product, Review } from '@/lib/supabase';
import ProductEditor from './admin/ProductEditor';
import BannerEditor from './admin/BannerEditor';
import ContactEditor from './admin/ContactEditor';
import ReviewEditor from './admin/ReviewEditor';

interface Props {
  products: Product[];
  banners: Banner[];
  reviews: Review[];
  contact: ContactInfo;
  onChange: () => void;
}

type Tab = 'products' | 'banners' | 'contact' | 'reviews';

const tabs: { key: Tab; label: string; icon: typeof Package }[] = [
  { key: 'products', label: 'Sản phẩm', icon: Package },
  { key: 'banners', label: 'Banner', icon: ImageIcon },
  { key: 'contact', label: 'Liên hệ', icon: Phone },
  { key: 'reviews', label: 'Đánh giá', icon: MessageSquare },
];

export default function AdminDashboard({ products, banners, reviews, contact, onChange }: Props) {
  const [tab, setTab] = useState<Tab>('products');
  const [saving, setSaving] = useState(false);

  const logout = () => {
    sessionStorage.removeItem('admin_auth');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-stone-100">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-700 font-bold text-white">TS</span>
            <span className="font-bold text-stone-900">Quản trị website</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-50"
            >
              <ExternalLink className="h-4 w-4" /> Xem trang chính
            </a>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <LogOut className="h-4 w-4" /> Đăng xuất
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition ${
                tab === t.key
                  ? 'border-amber-700 text-amber-700'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {saving && (
          <div className="mb-4 flex items-center gap-2 text-sm text-stone-500">
            <Loader2 className="h-4 w-4 animate-spin" /> Đang tải dữ liệu...
          </div>
        )}
        {tab === 'products' && <ProductEditor products={products} onChange={onChange} />}
        {tab === 'banners' && <BannerEditor banners={banners} onChange={onChange} />}
        {tab === 'contact' && <ContactEditor contact={contact} onChange={onChange} />}
        {tab === 'reviews' && <ReviewEditor reviews={reviews} onChange={onChange} />}
      </main>
    </div>
  );
}
