# Project memory

## Product intent & audience

- Vietnamese e-commerce showcase site inspired by dacsantaybac.vn (Northwest specialty foods), but **prices are never shown** — each product uses a "Liên hệ đặt hàng" button that opens a popup with contact info.
- Public storefront + a configuration-only admin panel at `/admin` for managing all homepage content.
- Deployed at `https://tay-bac-specialties-cayv.bolt.host`.

## Brand personality & voice

- Vietnamese-language UI; warm, artisanal, local-specialty feel.

## Visual design & UX direction

- Vite + React, Tailwind, lucide-react icons, `@/` path alias.
- Storefront sections: auto-rotating banner slider (image or video, with slide controls), product grid with image, name, short description (line-clamped), red "HOT" badge, "Còn X / Hết hàng" stock label, "Liên hệ đặt hàng" → contact popup (avatar, clickable hotline, Zalo link, Facebook link), user-review carousel (avatar, name, comment, 5 stars), brand story section, footer, floating contact button (bottom-right).
- Admin: login gate then 4 tabs — Sản phẩm (CRUD with sort order, hot flag, stock), Banner (image/video + title/desc), Liên hệ (name, phone, Zalo, Facebook, avatar), Đánh giá (avatar, name, comment, 1–5 stars).

## Decisions, constraints & rationale

- Backend: Supabase. Schema mirrors the existing live database — 5 tables: `products` (name, description, image, quantity, hot flag, sort order, gift-condition flag, is-a-gift flag), `banners` (image/video, title, description, sort), `settings` (legacy config), `reviews` (name, image, comment, stars, sort), `contacts` (multiple contacts: phone, Zalo, Facebook, avatar, sort). Applied migrations: `20261207032614_create_site_config_tables.sql`, `20261207063727_add_contacts_and_product_gifts.sql`.
- `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` exist in env but have no real values; must be supplied by user (cannot be guessed).
- Admin auth is simple client-side login (user `datnh`, pass `datdeptrai`) — intentionally not high security; acceptable as content-hiding only.
- No price field anywhere per user requirement.

## Open questions & assumptions

- Real Supabase URL/anon key pending from user; env placeholders currently empty.
- Real contact details (phone, Zalo, Facebook) not yet provided — placeholders seeded.
- Product gift fields (`is-gift`/gift-condition) recently added via migration — how they surface on the storefront UI still to be confirmed.
- Stock count: currently manually managed in admin; whether it should auto-decrement is undecided.