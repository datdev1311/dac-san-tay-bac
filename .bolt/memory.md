# Project memory

## Product intent & audience

- Vietnamese e-commerce showcase site inspired by dacsantaybac.vn (Northwest specialty foods), but **prices are never shown** — each product uses a "Liên hệ đặt hàng" button that opens a popup with contact info.
- Public storefront + a configuration-only admin panel at `/admin` for managing all homepage content.

## Brand personality & voice

- Vietnamese-language UI; warm, artisanal, local-specialty feel.

## Visual design & UX direction

- Vite + React, Tailwind, lucide-react icons, `@/` path alias.
- Storefront sections: auto-rotating banner slider (image or video, with slide controls), product grid with image, name, short description (line-clamped), red "HOT" badge, "Còn X / Hết hàng" stock label, "Liên hệ đặt hàng" → contact popup (avatar, clickable hotline, Zalo link, Facebook link), user-review carousel (avatar, name, comment, 5 stars), brand story section, footer, floating contact button (bottom-right).
- Admin: login gate then 4 tabs — Sản phẩm (CRUD with sort order, hot flag, stock), Banner (image/video + title/desc), Liên hệ (name, phone, Zalo, Facebook, avatar), Đánh giá (avatar, name, comment, 1–5 stars).

## Decisions, constraints & rationale

- Backend: Supabase (products, banners, contact_info, reviews tables); admin edits persist there and storefront reflects changes immediately.
- Admin auth is simple client-side login (user `datnh`, pass `datdeptrai`) — intentionally not high security; acceptable as content-hiding only.
- Seeded sample data: 4 products, 2 banners, 3 reviews, placeholder contact info.
- No price field anywhere per user requirement.

## Open questions & assumptions

- Real contact details (phone, Zalo, Facebook) not yet provided — placeholders seeded.
- Zalo/Facebook links assumed to be external URLs; review star rating configurable 1–5 though UI shows 5 stars in reference.
- Consider whether stock count should auto-decrement or stay manually managed in admin (currently manual).