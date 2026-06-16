# FAQ (SSS) Modülü — Uçtan Uca

Sistem yöneticilerinin SSS oluşturup silebildiği, tüm kullanıcıların aktif SSS'leri
görebildiği tek bir özellik. İki katmandan oluşur:

- **backend/** — Node.js / Express / TypeORM (Model–View–API pattern)
- **frontend/** — Next.js 16 / React / SWR / shadcn UI

```
case/
├── backend/
│   ├── general/faq/
│   │   ├── models/faq.model.ts   ← TypeORM entity (tablo: faqs)
│   │   ├── views/faq.view.ts     ← 4 handler (get active, get by id, create, delete)
│   │   └── api.ts                ← Express router + auth + validation
│   ├── core/database/entities.ts ← entity kaydı (entegrasyon)
│   ├── routes.ts                 ← /faq mount (entegrasyon)
│   └── faq-module.md             ← backend görev tanımı
└── frontend/
    ├── lib/hooks/use-faqs.ts     ← SWR hook (Faq tipi + useFaqs)
    ├── app/system/faqs/page.tsx  ← liste + oluştur + sil sayfası
    └── faq-frontend.md           ← frontend görev tanımı
```

## API Kontratı (iki katmanın buluştuğu yer)

| Frontend çağrısı | HTTP | Backend route | Yetki |
|---|---|---|---|
| `useFaqs()` | `GET /api/faq/active` | `getActiveFaqs` | `authenticate` |
| — | `GET /api/faq/:id` | `getFaqById` | `authenticate` |
| `apiClient.post("/api/faq", {question, answer})` | `POST /api/faq` | `createFaq` (201) | `authenticate` + `authorize("super_admin","system")` |
| `apiClient.delete("/api/faq/:id")` | `DELETE /api/faq/:id` | `deleteFaq` | `authenticate` + `authorize("super_admin","system")` |

### Veri modeli

| Alan | Backend (entity) | Frontend (interface) |
|---|---|---|
| `id` | `uuid` PK | `string` |
| `question` | `varchar(500)` | `string` |
| `answer` | `text` | `string` |
| `isActive` | `is_active` boolean, default `true` | `boolean` |
| `createdAt` | `BaseEntity`'den gelir | `string` |

**Notlar**
- Frontend create'te `is_active` göndermez; backend opsiyonel kabul eder, DB default'u `true`.
- Response'ta entity property `isActive` (camelCase) döner; frontend interface'i de `isActive` bekler — uyumlu.
- `createdAt` frontend'de kullanılır; backend tarafında `BaseEntity`'nin sağladığı varsayılır.

## Çalıştırma

Bu klasör görev dosyalarını + yazılan kodu içerir; tek başına ayağa kalkan bir
runtime değildir. Her katman ait olduğu asıl projeye taşınarak çalışır:

- **backend/** → Express projesindeki `general/`, `core/`, `routes.ts` ile birleştirilir.
- **frontend/** → Next.js projesindeki `lib/`, `app/` altına kopyalanır; sayfa `…/system/faqs` rotasında açılır.

> IDE'de görünen TS/JSX hataları bu klasörde `node_modules` olmadığı içindir; asıl projelerde kaybolur.
