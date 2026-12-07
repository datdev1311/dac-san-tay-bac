import { useState } from 'react';
import { supabase, type ContactPerson } from '@/lib/supabase';

interface Props {
  contacts: ContactPerson[];
  onChange: () => void;
}

const blank: Omit<ContactPerson, 'id'> = {
  name: '',
  phone: '',
  zalo_url: '',
  facebook_url: '',
  avatar_url: '',
  sort_order: 0,
};

const inputCls =
  'w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-200';

export default function ContactEditor({ contacts, onChange }: Props) {
  const [editing, setEditing] = useState<ContactPerson | null>(null);
  const [draft, setDraft] = useState<Omit<ContactPerson, 'id'>>(blank);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const startNew = () => {
    setEditing(null);
    setDraft({ ...blank });
    setError('');
    setShowForm(true);
  };

  const startEdit = (contact: ContactPerson) => {
    setEditing(contact);
    setDraft({
      name: contact.name,
      phone: contact.phone,
      zalo_url: contact.zalo_url,
      facebook_url: contact.facebook_url,
      avatar_url: contact.avatar_url,
      sort_order: contact.sort_order,
    });
    setError('');
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setDraft({ ...blank });
    setError('');
  };

  const save = async () => {
    if (!draft.name.trim()) {
      setError('Vui lòng nhập tên người liên hệ.');
      return;
    }
    if (!draft.phone.trim() && !draft.zalo_url.trim() && !draft.facebook_url.trim()) {
      setError('Vui lòng nhập ít nhất số điện thoại, link Zalo hoặc link Facebook.');
      return;
    }

    setSaving(true);
    setError('');
    const { error: err } = editing
      ? await supabase.from('contacts').update(draft).eq('id', editing.id)
      : await supabase.from('contacts').insert(draft);
    setSaving(false);

    if (err) {
      setError('Lưu thất bại: ' + err.message);
      return;
    }

    closeForm();
    onChange();
  };

  const remove = async (contact: ContactPerson) => {
    if (!confirm(`Xóa thông tin liên hệ của "${contact.name}"?`)) return;
    const { error: err } = await supabase.from('contacts').delete().eq('id', contact.id);
    if (err) {
      alert('Xóa thất bại: ' + err.message);
      return;
    }
    onChange();
  };

  const updateDraft = (key: keyof Omit<ContactPerson, 'id'>, value: string | number) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-stone-900">Thông tin liên hệ ({contacts.length})</h2>
          <p className="mt-1 text-sm text-stone-500">Thêm nhiều người để khách chọn đúng đầu mối tư vấn.</p>
        </div>
        <button
          onClick={startNew}
          className="rounded-full bg-amber-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-800"
        >
          + Thêm liên hệ
        </button>
      </div>

      {showForm && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-4 font-semibold text-stone-900">
            {editing ? `Sửa: ${editing.name}` : 'Thêm người liên hệ mới'}
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-stone-700">
              Tên người / đơn vị *
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.name}
                onChange={(e) => updateDraft('name', e.target.value)}
                placeholder="VD: Chị Lan - tư vấn đơn hàng"
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Số điện thoại
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.phone}
                onChange={(e) => updateDraft('phone', e.target.value)}
                placeholder="VD: 0912 345 678"
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Link Zalo
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.zalo_url}
                onChange={(e) => updateDraft('zalo_url', e.target.value)}
                placeholder="https://zalo.me/..."
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Link Facebook
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.facebook_url}
                onChange={(e) => updateDraft('facebook_url', e.target.value)}
                placeholder="https://facebook.com/..."
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Link ảnh đại diện
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.avatar_url}
                onChange={(e) => updateDraft('avatar_url', e.target.value)}
                placeholder="https://..."
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Thứ tự hiển thị
              <input
                type="number"
                className={`mt-1 ${inputCls}`}
                value={draft.sort_order}
                onChange={(e) => updateDraft('sort_order', Number(e.target.value))}
              />
            </label>
          </div>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <div className="mt-4 flex gap-3">
            <button
              onClick={save}
              disabled={saving}
              className="rounded-full bg-green-700 px-6 py-2 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-60"
            >
              {saving ? 'Đang lưu...' : 'Lưu'}
            </button>
            <button
              onClick={closeForm}
              className="rounded-full border border-stone-300 px-6 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100"
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact) => (
          <div key={contact.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              {contact.avatar_url ? (
                <img src={contact.avatar_url} alt={contact.name} className="h-14 w-14 rounded-full object-cover" />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-lg font-bold text-amber-700">
                  {contact.name.charAt(0)}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-stone-900">{contact.name}</p>
                <p className="mt-1 truncate text-sm text-stone-600">{contact.phone || 'Chưa có số điện thoại'}</p>
                <p className="mt-1 text-xs text-stone-500">Thứ tự {contact.sort_order}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => startEdit(contact)}
                className="flex-1 rounded-lg border border-amber-300 py-1.5 text-sm font-medium text-amber-700 transition hover:bg-amber-50"
              >
                Sửa
              </button>
              <button
                onClick={() => remove(contact)}
                className="flex-1 rounded-lg border border-red-200 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
        {contacts.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-stone-500">Chưa có người liên hệ nào.</p>
        )}
      </div>
    </div>
  );
}
