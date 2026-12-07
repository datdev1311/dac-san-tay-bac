import { useEffect, useState } from 'react';
import { X, Phone, MessageCircle, Facebook } from 'lucide-react';
import type { ContactPerson } from '@/lib/supabase';

interface Props {
  contacts: ContactPerson[];
  productName?: string;
  onClose: () => void;
}

export default function ContactModal({ contacts, productName, onClose }: Props) {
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
        className={`relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl transition-all duration-200 ${
          visible ? 'translate-y-0 scale-100' : 'translate-y-4 scale-95'
        }`}
      >
        <button
          onClick={close}
          className="absolute right-4 top-4 z-10 rounded-full p-1.5 text-stone-400 transition hover:bg-white/20 hover:text-white"
          aria-label="Đóng"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="rounded-t-2xl bg-gradient-to-r from-amber-700 to-amber-600 px-6 py-5 text-center">
          <h3 className="text-lg font-bold text-white">
            {productName ? `Liên hệ đặt: ${productName}` : 'Thông tin liên hệ'}
          </h3>
          <p className="mt-1 text-sm text-amber-100">
            Chọn người tư vấn phù hợp để được hỗ trợ nhanh nhất
          </p>
        </div>

        <div className="space-y-4 px-5 py-5">
          {contacts.map((contact) => (
            <div key={contact.id} className="rounded-xl border border-stone-200 p-4">
              <div className="flex items-center gap-3">
                {contact.avatar_url ? (
                  <img
                    src={contact.avatar_url}
                    alt={contact.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-lg font-bold text-amber-700">
                    {contact.name ? contact.name.charAt(0) : 'LH'}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-stone-900">{contact.name || 'Người tư vấn'}</p>
                  <p className="text-xs text-stone-500">Tư vấn đặt hàng</p>
                </div>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {contact.phone && (
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-100"
                  >
                    <Phone className="h-4 w-4" /> Gọi điện
                  </a>
                )}
                {contact.zalo_url && (
                  <a
                    href={contact.zalo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
                  >
                    <MessageCircle className="h-4 w-4" /> Zalo
                  </a>
                )}
                {contact.facebook_url && (
                  <a
                    href={contact.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                  >
                    <Facebook className="h-4 w-4" /> Facebook
                  </a>
                )}
              </div>
            </div>
          ))}
          {contacts.length === 0 && (
            <p className="py-4 text-center text-sm text-stone-500">
              Chưa có thông tin liên hệ. Vui lòng quay lại sau.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
