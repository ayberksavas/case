# Soru: FAQ (SSS) Modülü Oluşturma

**Süre:** ~10 dakika  
**Seviye:** Application Engineer  
**Konu:** Node.js / Express / TypeORM — Model-View-API pattern

---

## Bağlam

Bu projede backend modülleri şu yapıyı takip eder:

```
general/<modül>/
├── models/<entity>.model.ts   ← TypeORM Entity
├── views/<entity>.view.ts     ← Request handler fonksiyonları
└── api.ts                     ← Express Router + middleware + validation
```

**Referans modül:** `general/announcement/` klasörünü incele ve aynı pattern'i takip et.

---

## Görev

Sistem yöneticilerinin SSS (Sıkça Sorulan Sorular) oluşturup silebileceği, tüm kullanıcıların aktif SSS'leri görebileceği bir **`faq`** modülü oluştur.

---

## 1. Model — `general/faq/models/faq.model.ts`

`Faq` adında bir TypeORM entity oluştur:

| Alan       | Tip              | Detay                                        |
|------------|------------------|----------------------------------------------|
| `id`       | UUID             | `@PrimaryGeneratedColumn("uuid")`            |
| `question` | varchar(500)     | Zorunlu                                      |
| `answer`   | text             | Zorunlu                                      |
| `isActive` | boolean          | Default `true`, DB column adı: `is_active`   |

- `BaseEntity`'den extend et (`core/database/base.model`'dan import).
- Tablo adı: `faqs`

---

## 2. View — `general/faq/views/faq.view.ts`

4 handler fonksiyonu yaz:

| Fonksiyon      | Ne yapmalı                                                                                  |
|----------------|---------------------------------------------------------------------------------------------|
| `getActiveFaqs`| `isActive: true` olan tüm FAQ'ları getir. `successResponse` ile dön.                        |
| `getFaqById`   | `req.params.id` ile bul. Bulunamazsa `AppError` ile 404. `successResponse` ile dön.         |
| `createFaq`    | `req.body`'den `question`, `answer`, `is_active` al. `createdBy`'a `req.user.userId` ata. Status 201 ile dön. |
| `deleteFaq`    | `req.params.id` ile bul. Bulunamazsa 404. Sil ve `successResponse` ile dön.                 |

**Kurallar:**
- Her handler `asyncHandler` ile sarılmalı.
- Repository: `AppDataSource.getRepository(Faq)`

**Kullanılacak importlar:**

```typescript
import { AppDataSource } from "../../../core/database/config";
import { asyncHandler, AppError } from "../../../core/middlewares/error.middleware";
import { successResponse } from "../../../core/utils/response";
```

---

## 3. API — `general/faq/api.ts`

Express Router oluştur ve şu route'ları tanımla:

| Method     | Path   | Middleware                                          | Handler        |
|------------|--------|-----------------------------------------------------|----------------|
| `GET`      | `/active` | `authenticate`                                   | `getActiveFaqs`|
| `GET`      | `/:id` | `authenticate`, `validate([param("id").isUUID()])` | `getFaqById`   |
| `POST`     | `/`    | `authenticate`, `authorize("super_admin", "system")`, `validate([question zorunlu, answer zorunlu, is_active opsiyonel boolean])` | `createFaq` |
| `DELETE`   | `/:id` | `authenticate`, `authorize("super_admin", "system")`, `validate([param("id").isUUID()])` | `deleteFaq` |

**Kullanılacak importlar:**

```typescript
import { Router } from "express";
import { body, param } from "express-validator";
import { validate } from "../../core/middlewares/validator.middleware";
import { authenticate, authorize } from "../../core/middlewares/auth.middleware";
```

---

## 4. Entegrasyon

İki mevcut dosyayı güncelle:

1. **`core/database/entities.ts`** — `Faq`'ı import et ve `entities` array'ine ekle.
2. **`routes.ts`** — FAQ router'ını import et ve `router.use("/faq", faqRouter)` ile mount et.

---

## Teslim Edilecekler

| #  | Dosya                                  | İşlem      |
|----|----------------------------------------|------------|
| 1  | `general/faq/models/faq.model.ts`      | Yeni       |
| 2  | `general/faq/views/faq.view.ts`        | Yeni       |
| 3  | `general/faq/api.ts`                   | Yeni       |
| 4  | `core/database/entities.ts`            | Düzenleme  |
| 5  | `routes.ts`                            | Düzenleme  |

---

## Değerlendirme

| Kriter                | Puan |
|-----------------------|------|
| Model doğruluğu       | 25   |
| View handler'ları     | 30   |
| API route + middleware | 25   |
| Entegrasyon           | 20   |
| **Toplam**            | **100** |

---

## İpucu

`general/announcement/` modülünü referans al — aynı pattern'in daha kapsamlı hali orada mevcut.
