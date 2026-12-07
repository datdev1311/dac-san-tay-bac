import { useState } from 'react';
import { Save, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase, type ContactInfo } from '@/lib/supabase';

interface Props {
  contact: ContactInfo;
  onChange: () => void;
}

const inputCls =
  'w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-200';

export default function ContactEditor({ contact, onChange }: Props) {
  const [draft, setDraft] = useState<ContactInfo>(contact);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const save = async () => {
    setSaving(true);
    setError('');
    setSaved(false);
    const { error: err } = await supabase
      .from('settings')
      .update({ data: draft, updated_at: new Date().toISOString() })
      .eq('id', 1);
    setSaving(false);
    if (err) {
      setError('Lưu thất bại: ' + err.message);
      return;
    }
    setSaved(true);
    onChange();
    setTimeout(() => setSaved(false), 3000);
  };

  const fields: { key: keyof ContactInfo; label: string; placeholder: string }[] = [
    { key: 'name', label: 'Tên người / đơn vị liên hệ', placeholder: 'VD: Đặc Sản Tây Bắc' },
    { key: 'phone', label: 'Số điện thoại', placeholder: 'VD: 0912 345 678' },
    { key: 'zalo_url', label: 'Link Zalo', placeholder: 'https://zalo.me/...' },
    { key: 'facebook_url', label: 'Link Facebook', placeholder: 'https://facebook.com/...' },
    { key: 'avatar_url', label: 'Link ảnh đại diện', placeholder: 'https://...' },
  ];

  return (
    <div>
      <h2 className="mb-4 text-lg font-bold text-stone-900">Thông tin liên hệ</h2>
      <div className="max-w-xl rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        {draft.avatar_url && (
          <img src={draft.avatar_url} alt="Ảnh đại diện" className="mb-4 h-20 w-20 rounded-full object-cover" />
        )}
        <div className="grid gap-4">
          {fields.map((f) => (
            <label key={f.key} className="text-sm font-medium text-stone-700">
              {f.label}
              <input
                className={`mt-1 ${inputCls}`}
                value={draft[f.key]}
                onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
                placeholder={f.placeholder}
              />
            </label>
          ))}
        </div>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        {saved && (
          <p className="mt-3 flex items-center gap-1.5 text-sm text-green-700">
            <CheckCircle2 className="h-4 w-4" /> Đã lưu!
          </p>
        )}
        <button
          onClick={save}
          disabled={saving}
          className="mt-5 flex items-center gap-2 rounded-full bg-green-700 px-6 py-2 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? 'Đang lưu...' : 'Lưu thông tin'}
        </button>
      </div>
    </div>
  );
}
