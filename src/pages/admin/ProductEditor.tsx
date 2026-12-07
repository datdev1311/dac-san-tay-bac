import { useState } from 'react';
import { supabase, type Product } from '@/lib/supabase';

interface Props {
  products: Product[];
  onChange: () => void;
}

const blank: Omit<Product, 'id'> = {
  name: '',
  description: '',
  image_url: '',
  stock: 0,
  is_hot: false,
  sort_order: 0,
  gift_condition: '',
  gift_product: '',
};

const inputCls =
  'w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-200';

export default function ProductEditor({ products, onChange }: Props) {
  const [editing, setEditing] = useState<Product | null>(null);
  const [draft, setDraft] = useState<Omit<Product, 'id'>>(blank);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const startNew = () => {
    setEditing(null);
    setDraft(blank);
    setShowForm(true);
  };

  const startEdit = (p: Product) => {
    setEditing(p);
    setDraft({ ...p });
    setShowForm(true);
  };

  const save = async () => {
    if (!draft.name.trim()) {
      setError('Vui lòng nhập tên sản phẩm.');
      return;
    }
    setSaving(true);
    setError('');
    const { error: err } = editing
      ? await supabase.from('products').update(draft).eq('id', editing.id)
      : await supabase.from('products').insert(draft);
    setSaving(false);
    if (err) {
      setError('Lưu thất bại: ' + err.message);
      return;
    }
    setEditing(null);
    setDraft(blank);
    setShowForm(false);
    onChange();
  };

  const remove = async (p: Product) => {
    if (!confirm(`Xóa sản phẩm "${p.name}"?`)) return;
    const { error: err } = await supabase.from('products').delete().eq('id', p.id);
    if (err) {
      alert('Xóa thất bại: ' + err.message);
      return;
    }
    onChange();
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-stone-900">Sản phẩm ({products.length})</h2>
        <button
          onClick={startNew}
          className="rounded-full bg-amber-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-800"
        >
          + Thêm sản phẩm
        </button>
      </div>

      {showForm && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="mb-4 font-semibold text-stone-900">
            {editing ? `Sửa: ${editing.name}` : 'Thêm sản phẩm mới'}
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium text-stone-700">
              Tên sản phẩm *
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="VD: Thịt trâu gác bếp"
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
              Mô tả
              <textarea
                className={`mt-1 ${inputCls}`}
                rows={3}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                placeholder="Mô tả ngắn về sản phẩm"
              />
            </label>
            <label className="text-sm font-medium text-stone-700">
              Số lượng còn
              <input
                type="number"
                className={`mt-1 ${inputCls}`}
                value={draft.stock}
                min={0}
                onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}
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
            <label className="text-sm font-medium text-stone-700 md:col-span-2">
              Điều kiện nhận quà
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.gift_condition}
                onChange={(e) => setDraft({ ...draft, gift_condition: e.target.value })}
                placeholder="VD: Mua từ 1kg"
              />
            </label>
            <label className="text-sm font-medium text-stone-700 md:col-span-2">
              Sản phẩm / quà tặng được nhận
              <input
                className={`mt-1 ${inputCls}`}
                value={draft.gift_product}
                onChange={(e) => setDraft({ ...draft, gift_product: e.target.value })}
                placeholder="VD: Tặng túi đựng hút chân không"
              />
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
              <input
                type="checkbox"
                checked={draft.is_hot}
                onChange={(e) => setDraft({ ...draft, is_hot: e.target.checked })}
                className="h-4 w-4 accent-amber-700"
              />
              Sản phẩm hot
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
              onClick={() => { setEditing(null); setDraft(blank); setShowForm(false); setError(''); }}
              className="rounded-full border border-stone-300 px-6 py-2 text-sm font-semibold text-stone-600 transition hover:bg-stone-100"
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
              {p.image_url ? (
                <img src={p.image_url} alt={p.name} className="h-16 w-16 rounded-lg object-cover" />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-stone-100 text-2xl">🌿</div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-stone-900">
                  {p.name} {p.is_hot && <span className="ml-1 rounded bg-red-100 px-1.5 py-0.5 text-xs font-bold text-red-600">HOT</span>}
                </p>
                <p className="truncate text-xs text-stone-500">{p.description || '—'}</p>
                <p className="mt-1 text-xs text-stone-500">Còn {p.stock} · Thứ tự {p.sort_order}</p>
                {p.gift_product && <p className="mt-1 truncate text-xs font-medium text-amber-700">Quà: {p.gift_product}</p>}
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => startEdit(p)}
                className="flex-1 rounded-lg border border-amber-300 py-1.5 text-sm font-medium text-amber-700 transition hover:bg-amber-50"
              >
                Sửa
              </button>
              <button
                onClick={() => remove(p)}
                className="flex-1 rounded-lg border border-red-200 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-stone-500">Chưa có sản phẩm nào.</p>
        )}
      </div>
    </div>
  );
}
