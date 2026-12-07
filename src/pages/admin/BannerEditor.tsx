import { useState } from 'react';
import { supabase, type Banner } from '@/lib/supabase';

interface Props {
  banners: Banner[];
  onChange: () => void;
}

const blank: Omit<Banner, 'id'> = {
  media_url: '',
  media_type: 'image',
  title: '',
  subtitle: '',
  sort_order: 0,
};

const inputCls =
  'w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-200';

export default function BannerEditor({ banners, onChange }: Props) {
  const [editing, setEditing] = useState<Banner | null>(null);
  const [draft, setDraft] = useState<Omit<Banner, 'id'>>(blank);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const startNew = () => {
    setEditing(null);
    setDraft(blank);
    setShowForm(true);
  };

  const startEdit = (b: Banner) => {
    setEditing(b);
    setDraft({ ...b });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setDraft(blank);
    setError('');
  };

  const save = async () => {
    if (!draft.media_url.trim()) {
      setError('Vui lòng nhập link ảnh hoặc video.');
      return;
    }
    setSaving(true);
    setError('');
    const { error: err } = editing
      ? await supabase.from('banners').update(draft).eq('id', editing.id)
      : await supabase.from('banners').insert(draft);
    setSaving(false);
    if (err) {
      setError('Lưu thất bại: ' + err.message);
      return;
    }
    closeForm();
    onChange();
  };

  const remove = async (b: Banner) => {
    if (!confirm('Xóa banner này?')) return;
    const { error: err } = await supabase.from('banners').delete().eq('id', b.id);
    if (err) {
      alert('Xóa thất bại: ' + err.message);
      return;
    }
    onChange();
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-stone-900">Banner ({banners.length})</h2>
        <button
          onClick={startNew}
          className="rounded-full bg-amber-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-800"
        >
          + Thêm banner
        </button>
      </div>

      {showForm && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-4 font-semibold text-stone-900">{editing ? 'Sửa banner' : 'Thêm banner mới'}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-stone-700">
              Link ảnh / video *
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.media_url}
                onChange={(e) => setDraft({ ...draft, media_url: e.target.value })}
                placeholder="https://..."
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Loại
              <select
                className={`mt-1 ${inputCls}`}
                value={draft.media_type}
                onChange={(e) => setDraft({ ...draft, media_type: e.target.value as 'image' | 'video' })}
              >
                <option value="image">Ảnh</option>
                <option value="video">Video</option>
              </select>
            </label>
            <label className="text-sm font-medium text-stone-700">
              Tiêu đề
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="VD: Tinh hoa núi rừng Tây Bắc"
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Mô tả ngắn
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.subtitle}
                onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Thứ tự hiển thị
              <input
                type="number"
                className={`mt-1 ${inputCls}`}
                value={draft.sort_order}
                onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })}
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
        {banners.map((b) => (
          <div key={b.id} className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
            {b.media_type === 'video' ? (
              <video src={b.media_url} className="h-32 w-full object-cover" muted />
            ) : (
              <img src={b.media_url} alt={b.title} className="h-32 w-full object-cover" />
            )}
            <div className="p-3">
              <p className="truncate font-semibold text-stone-900">
                {b.title || 'Không tiêu đề'}{' '}
                <span className="ml-1 rounded bg-stone-100 px-1.5 py-0.5 text-xs text-stone-500">{b.media_type}</span>
              </p>
              <p className="truncate text-xs text-stone-500">{b.subtitle || '—'}</p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => startEdit(b)}
                  className="flex-1 rounded-lg border border-amber-300 py-1.5 text-sm font-medium text-amber-700 transition hover:bg-amber-50"
                >
                  Sửa
                </button>
                <button
                  onClick={() => remove(b)}
                  className="flex-1 rounded-lg border border-red-200 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  Xóa
                </button>
              </div>
            </div>
          </div>
        ))}
        {banners.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-stone-500">Chưa có banner nào.</p>
        )}
      </div>
    </div>
  );
}
