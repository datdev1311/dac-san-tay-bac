import { useEffect, useState } from 'react';
import {
  Phone,
  Flame,
  Package,
  Leaf,
  Truck,
  ShieldCheck,
  HandHeart,
  Gift,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import type { Banner, ContactPerson, Product, Review } from '@/lib/supabase';
import ContactModal from '@/components/ContactModal';
import Stars from '@/components/Stars';

interface Props {
  products: Product[];
  banners: Banner[];
  reviews: Review[];
  contacts: ContactPerson[];
}

function useSlideshow(length: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % length), 6000);
    return () => clearInterval(t);
  }, [length]);
  return [index, setIndex] as const;
}

export default function Home({ products, banners, reviews, contacts }: Props) {
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [showContact, setShowContact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useSlideshow(banners.length);

  const openContact = (p: Product | null) => {
    setModalProduct(p);
    setShowContact(true);
  };

  const banner = banners[slide];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-stone-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-700 font-bold text-white">
              TS
            </span>
            <span className="text-lg font-bold tracking-tight text-stone-900">
              Tây Bắc <span className="text-amber-700">Store</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
            <a href="#products" className="transition hover:text-amber-700">Sản phẩm</a>
            <a href="#reviews" className="transition hover:text-amber-700">Đánh giá</a>
            <a href="#story" className="transition hover:text-amber-700">Câu chuyện</a>
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => openContact(null)}
              className="hidden rounded-full bg-amber-700 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-amber-800 sm:block"
            >
              Liên hệ
            </button>
            <button
              className="rounded-lg p-2 text-stone-700 md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-stone-200 bg-stone-50 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1 text-stone-700">
              <a href="#products" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100">Sản phẩm</a>
              <a href="#reviews" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100">Đánh giá</a>
              <a href="#story" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100">Câu chuyện</a>
              <button
                onClick={() => { setMenuOpen(false); openContact(null); }}
                className="mt-1 rounded-lg bg-amber-700 px-3 py-2 text-left font-semibold text-white"
              >
                Liên hệ
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Hero banner */}
      <section className="relative h-[420px] overflow-hidden bg-stone-900 md:h-[520px]">
        {banners.map((b, i) => (
          <div
            key={b.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          >
            {b.media_type === 'video' && b.media_url ? (
              <video src={b.media_url} className="h-full w-full object-cover" autoPlay muted loop playsInline />
            ) : (
              b.media_url && (
                <img src={b.media_url} alt={b.title} className="h-full w-full object-cover" />
              )
            )}
          </div>
        ))}
        {banners.length === 0 && (
          <img
            src="https://images.pexels.com/photos/37667909/pexels-photo-37667909.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Vùng núi Tây Bắc"
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-stone-950/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-200 backdrop-blur">
                <Leaf className="h-3.5 w-3.5" /> Đặc sản núi rừng Tây Bắc
              </p>
              <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
                {banner?.title || 'Tinh hoa núi rừng Tây Bắc'}
              </h1>
              <p className="mt-4 max-w-xl text-base text-stone-200 md:text-lg">
                {banner?.subtitle || 'Chuẩn vị bản địa, tẩm ướp thủ công — từ bản làng đến gian bếp của bạn.'}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#products"
                  className="rounded-full bg-amber-600 px-7 py-3 font-semibold text-white shadow-lg transition hover:bg-amber-500"
                >
                  Xem sản phẩm
                </a>
                <button
                  onClick={() => openContact(null)}
                  className="rounded-full border border-white/40 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Liên hệ tư vấn
                </button>
              </div>
            </div>
          </div>
        </div>
        {banners.length > 1 && (
          <>
            <button
              onClick={() => setSlide((slide - 1 + banners.length) % banners.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur transition hover:bg-white/30"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={() => setSlide((slide + 1) % banners.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur transition hover:bg-white/30"
              aria-label="Ảnh sau"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={`Chuyển slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === slide ? 'w-8 bg-amber-400' : 'w-2 bg-white/50 hover:bg-white/70'}`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: ShieldCheck, title: 'Chất lượng tốt nhất', desc: 'Sản phẩm được chọn lựa kỹ càng' },
            { icon: Truck, title: 'Vận chuyển toàn quốc', desc: 'Nhận hàng sau 1–3 ngày' },
            { icon: Package, title: 'Được hoàn trả hàng', desc: 'Hàng hư hỏng do vận chuyển được đổi trả' },
            { icon: HandHeart, title: 'Tư vấn tận tâm', desc: 'Giải đáp từ chọn món đến cách chế biến' },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-md"
            >
              <f.icon className="mb-3 h-8 w-8 text-amber-700" />
              <h3 className="font-semibold text-stone-900">{f.title}</h3>
              <p className="mt-1 text-sm text-stone-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-amber-700">Được Quý khách tin chọn</p>
          <h2 className="mt-2 text-3xl font-bold text-stone-900 md:text-4xl">Sản phẩm đặc sản</h2>
        </div>
        {products.length === 0 ? (
          <p className="py-12 text-center text-stone-500">Sản phẩm sẽ sớm được cập nhật.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-square overflow-hidden bg-stone-100">
                  {p.image_url ? (
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-4xl">🌿</div>
                  )}
                  {p.is_hot && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow">
                      <Flame className="h-3 w-3" /> HOT
                    </span>
                  )}
                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow ${
                      p.stock > 0 ? 'bg-green-600 text-white' : 'bg-stone-700 text-stone-200'
                    }`}
                  >
                    {p.stock > 0 ? `Còn ${p.stock}` : 'Hết hàng'}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-semibold leading-snug text-stone-900">{p.name}</h3>
                  <p className="mt-1 line-clamp-2 flex-1 text-sm text-stone-500">{p.description}</p>
                  {(p.gift_condition || p.gift_product) && (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
                      <p className="flex items-center gap-1.5 font-bold text-amber-800">
                        <Gift className="h-3.5 w-3.5" /> Quà tặng kèm
                      </p>
                      {p.gift_condition && <p className="mt-1"><span className="font-semibold">Điều kiện:</span> {p.gift_condition}</p>}
                      {p.gift_product && <p className="mt-1"><span className="font-semibold">Được tặng:</span> {p.gift_product}</p>}
                    </div>
                  )}
                  <button
                    onClick={() => openContact(p)}
                    className="mt-4 w-full rounded-full bg-amber-700 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-800"
                  >
                    Liên hệ đặt hàng
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-20 bg-stone-100 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-amber-700">Khách hàng nói gì</p>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 md:text-4xl">Đánh giá của người dùng</h2>
          </div>
          {reviews.length === 0 ? (
            <p className="py-8 text-center text-stone-500">Chưa có đánh giá nào.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <figure
                  key={r.id}
                  className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:shadow-lg"
                >
                  <Stars rating={r.rating} />
                  <blockquote className="mt-3 text-sm leading-relaxed text-stone-600">“{r.comment}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    {r.image_url ? (
                      <img src={r.image_url} alt={r.name} className="h-11 w-11 rounded-full object-cover" />
                    ) : (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
                        {r.name.charAt(0)}
                      </span>
                    )}
                    <span className="font-semibold text-stone-800">{r.name}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src="https://images.pexels.com/photos/37650250/pexels-photo-37650250.jpeg?auto=compress&cs=tinysrgb&w=1000"
            alt="Ruộng bậc thang Tây Bắc"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
          />
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-amber-700">Câu chuyện của chúng tôi</p>
            <h2 className="mt-2 text-3xl font-bold text-stone-900 md:text-4xl">
              Từ bản nhỏ đến gian bếp của Quý khách
            </h2>
            <p className="mt-4 leading-relaxed text-stone-600">
              Chúng tôi là những đứa con của vùng Tây Bắc. Tuổi thơ gắn với chăn trâu, hái nấm, bẻ măng rừng và những
              món ăn chỉ Tây Bắc mới có. Lên thành phố, tôi nhận ra nhiều món “đặc sản” bán ở đó chưa đúng vị quê nhà.
            </p>
            <p className="mt-3 leading-relaxed text-stone-600">
              Vậy là chúng tôi trở về, bắt tay vào công việc với một lời hứa: đặt chất lượng lên hàng đầu, tẩm ướp đúng
              chuẩn vị của người Tây Bắc.
            </p>
            <button
              onClick={() => openContact(null)}
              className="mt-6 rounded-full bg-amber-700 px-7 py-3 font-semibold text-white shadow transition hover:bg-amber-800"
            >
              Liên hệ với chúng tôi
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 py-12 text-stone-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-700 font-bold text-white">TS</span>
              <span className="text-lg font-bold text-white">Tây Bắc Store</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed">
              Cung cấp đặc sản chuẩn vị núi rừng Tây Bắc — từ thịt gác bếp, măng rừng đến mật ong nguyên chất.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white">Liên hệ</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {contacts.map((contact) => (
                <li key={contact.id} className="border-b border-stone-800 pb-3 last:border-0">
                  <p className="font-semibold text-white">{contact.name || 'Người tư vấn'}</p>
                  {contact.phone && (
                    <a href={`tel:${contact.phone}`} className="mt-1 flex items-center gap-2 transition hover:text-amber-400">
                      <Phone className="h-4 w-4" /> {contact.phone}
                    </a>
                  )}
                  <div className="mt-1 flex gap-3">
                    {contact.zalo_url && <a href={contact.zalo_url} target="_blank" rel="noopener noreferrer" className="transition hover:text-amber-400">Zalo</a>}
                    {contact.facebook_url && <a href={contact.facebook_url} target="_blank" rel="noopener noreferrer" className="transition hover:text-amber-400">Facebook</a>}
                  </div>
                </li>
              ))}
              {contacts.length === 0 && (
                <li className="text-stone-500">Nhấn nút “Liên hệ” để xem thông tin.</li>
              )}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Giờ tư vấn</h3>
            <p className="mt-3 text-sm">09:00 – 17:00, Thứ Hai – Chủ Nhật</p>
            <button
              onClick={() => openContact(null)}
              className="mt-4 rounded-full bg-amber-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600"
            >
              Nhận tư vấn ngay
            </button>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Tây Bắc Store. Mọi quyền được bảo lưu.
        </p>
      </footer>

      {/* Floating contact button */}
      <button
        onClick={() => openContact(null)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-green-600 px-5 py-3.5 font-semibold text-white shadow-2xl transition hover:scale-105 hover:bg-green-500"
      >
        <Phone className="h-5 w-5" /> Liên hệ
      </button>

      {showContact && (
        <ContactModal
          contacts={contacts}
          productName={modalProduct?.name}
          onClose={() => setShowContact(false)}
        />
      )}
    </div>
  );
}
