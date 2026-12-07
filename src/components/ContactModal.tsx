import { useEffect, useState } from 'react';
import { X, Phone, MessageCircle, Facebook } from 'lucide-react';
import type { ContactInfo } from '@/lib/supabase';

interface Props {
  contact: ContactInfo;
  productName?: string;
  onClose: () => void;
}

export default function ContactModal({ contact, productName, onClose }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const close = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="absolute inset-0 bg-stone-950/70 backdrop-blur-sm" onClick={close} />
      <div
        className={`relative w-full max-w-md rounded-2xl bg-white shadow-2xl transition-all duration-200 ${
          visible ? 'translate-y-0 scale-100' : 'translate-y-4 scale-95'
        }`}
      >
        <button
          onClick={close}
          className="absolute right-4 top-4 rounded-full p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
          aria-label="Đóng"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="rounded-t-2xl bg-gradient-to-r from-amber-700 to-amber-600 px-6 py-5 text-center">
          {contact.avatar_url ? (
            <img
              src={contact.avatar_url}
              alt={contact.name}
              className="mx-auto mb-3 h-16 w-16 rounded-full border-2 border-white/60 object-cover"
            />
          ) : (
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-2xl font-bold text-white">
              {contact.name ? contact.name.charAt(0) : 'DH'}
            </div>
          )}
          <h3 className="text-lg font-bold text-white">
            {productName ? `Liên hệ đặt: ${productName}` : 'Thông tin liên hệ'}
          </h3>
          <p className="mt-1 text-sm text-amber-100">
            {contact.name || 'Đặc Sản Tây Bắc'} — gọi hoặc nhắn tin để được tư vấn
          </p>
        </div>

        <div className="space-y-3 px-6 py-6">
          {contact.phone && (
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-4 rounded-xl border border-stone-200 px-4 py-3 transition hover:border-amber-500 hover:bg-amber-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-stone-500">Hotline</span>
                <span className="font-semibold text-stone-800">{contact.phone}</span>
              </span>
            </a>
          )}
          {contact.zalo_url && (
            <a
              href={contact.zalo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-stone-200 px-4 py-3 transition hover:border-amber-500 hover:bg-amber-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-stone-500">Nhắn Zalo</span>
                <span className="font-semibold text-stone-800">Chat qua Zalo</span>
              </span>
            </a>
          )}
          {contact.facebook_url && (
            <a
              href={contact.facebook_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-stone-200 px-4 py-3 transition hover:border-amber-500 hover:bg-amber-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <Facebook className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-stone-500">Facebook</span>
                <span className="font-semibold text-stone-800">Nhắn tin Facebook</span>
              </span>
            </a>
          )}
          {!contact.phone && !contact.zalo_url && !contact.facebook_url && (
            <p className="py-4 text-center text-sm text-stone-500">
              Chưa có thông tin liên hệ. Vui lòng quay lại sau.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
