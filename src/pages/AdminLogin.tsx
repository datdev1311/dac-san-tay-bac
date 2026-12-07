import { useState } from 'react';
import { Lock, User, Loader2, AlertCircle } from 'lucide-react';

interface Props {
  onSuccess: () => void;
}

export default function AdminLogin({ onSuccess }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      if (username.trim() === 'datnh' && password === 'datdeptrai') {
        sessionStorage.setItem('admin_auth', '1');
        onSuccess();
      } else {
        setError('Tên đăng nhập hoặc mật khẩu không đúng.');
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-900 px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl"
      >
        <div className="mb-6 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
            <Lock className="h-7 w-7 text-amber-700" />
          </span>
          <h1 className="text-xl font-bold text-stone-900">Trang quản trị</h1>
          <p className="mt-1 text-sm text-stone-500">Đăng nhập để cấu hình website</p>
        </div>

        <label className="block text-sm font-medium text-stone-700">
          Tên đăng nhập
          <div className="relative mt-1">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-stone-300 py-2.5 pl-10 pr-3 text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-200"
              placeholder="Nhập tên đăng nhập"
              autoFocus
            />
          </div>
        </label>

        <label className="mt-4 block text-sm font-medium text-stone-700">
          Mật khẩu
          <div className="relative mt-1">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-stone-300 py-2.5 pl-10 pr-3 text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-200"
              placeholder="Nhập mật khẩu"
            />
          </div>
        </label>

        {error && (
          <p className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber-700 py-3 font-semibold text-white transition hover:bg-amber-800 disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Đăng nhập
        </button>
      </form>
    </div>
  );
}
