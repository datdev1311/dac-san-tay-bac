import { useState } from 'react';
import { supabase, type Review } from '@/lib/supabase';
import Stars from '@/components/Stars';

interface Props {
  reviews: Review[];
  onChange: () => void;
}

const blank: Omit<Review, 'id'> = {
  name: '',
  comment: '',
  image_url: '',
  rating: 5,
  sort_order: 0,
};

const inputCls =
  'w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-200';

export default function ReviewEditor({ reviews, onChange }: Props) {
  const [editing, setEditing] = useState<Review | null>(null);
  const [draft, setDraft] = useState<Omit<Review, 'id'>>(blank);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const startNew = () => {
    setEditing(null);
    setDraft(blank);
    setShowForm(true);
  };

  const startEdit = (r: Review) => {
    setEditing(r);
    setDraft({ ...r });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
    setDraft(blank);
    setError('');
  };

  const save = async () => {
    if (!draft.name.trim()) {
      setError('Vui lòng nhập tên người đánh giá.');
      return;
    }
    setSaving(true);
    setError('');
    const { error: err } = editing
      ? await supabase.from('reviews').update(draft).eq('id', editing.id)
      : await supabase.from('reviews').insert(draft);
    setSaving(false);
    if (err) {
      setError('Lưu thất bại: ' + err.message);
      return;
    }
    closeForm();
    onChange();
  };

  const remove = async (r: Review) => {
    if (!confirm(`Xóa đánh giá của "${r.name}"?`)) return;
    const { error: err } = await supabase.from('reviews').delete().eq('id', r.id);
    if (err) {
      alert('Xóa thất bại: ' + err.message);
      return;
    }
    onChange();
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-stone-900">Đánh giá người dùng ({reviews.length})</h2>
        <button
          onClick={startNew}
          className="rounded-full bg-amber-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-800"
        >
          + Thêm đánh giá
        </button>
      </div>

      {showForm && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-4 font-semibold text-stone-900">{editing ? 'Sửa đánh giá' : 'Thêm đánh giá mới'}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-stone-700">
              Tên người đánh giá *
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="VD: Chị Lan Anh"
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Link ảnh
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.image_url}
                onChange={(e) => setDraft({ ...draft, image_url: e.target.value })}
                placeholder="https://..."
              />
            </label>
            <label className="text-sm font-medium text-stone-700 md:col-span-2">
              Bình luận
              <textarea
                className={`mt-1 ${inputCls}`}
                rows={3}
                value={draft.comment}
                onChange={(e) => setDraft({ ...draft, comment: e.target.value })}
                placeholder="Nội dung đánh giá..."
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Số sao
              <div className="mt-2 flex items-center gap-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDraft({ ...draft, rating: n })}
                    className={`rounded px-2 py-1 text-sm font-semibold transition ${
                      draft.rating === n ? 'bg-amber-700 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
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
        {reviews.map((r) => (
          <div key={r.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              {r.image_url ? (
                <img src={r.image_url} alt={r.name} className="h-11 w-11 rounded-full object-cover" />
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
                  {r.name.charAt(0)}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate font-semibold text-stone-900">{r.name}</p>
                <Stars rating={r.rating} />
              </div>
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-stone-500">{r.comment || '—'}</p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => startEdit(r)}
                className="flex-1 rounded-lg border border-amber-300 py-1.5 text-sm font-medium text-amber-700 transition hover:bg-amber-50"
              >
                Sửa
              </button>
              <button
                onClick={() => remove(r)}
                className="flex-1 rounded-lg border border-red-200 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-stone-500">Chưa có đánh giá nào.</p>
        )}
      </div>
    </div>
  );
}
