# Soru: FAQ Listeleme Sayfası (Frontend)

**Süre:** ~10 dakika  

**Seviye:** Application Engineer  
**Konu:** Next.js / React / SWR / shadcn UI

---

## Bağlam

Bu projede frontend şu stack'i kullanır:

- **Next.js 16** (App Router, `"use client"` sayfalar)
- **SWR** ile veri çekme, `useSWR` key olarak `[url, token]`
- **apiClient** ile mutation (post, delete)
- **next-auth** ile session / token yönetimi
- **shadcn/ui** bileşenleri (`Button`, `Card`, `Input`, `Dialog`, `Badge`, `Label`)
- **react-hot-toast** ile bildirimler
- **lucide-react** ile ikonlar

**Referans dosyalar:**

- `lib/hooks/use-announcements.ts` — SWR hook örneği
- `app/system/duyurular/page.tsx` — Tam CRUD sayfa örneği
- `lib/api.ts` — `fetcher` ve `apiClient`
- `lib/hooks/use-api.ts` — `useApi` ve `useMutate` helper'ları

---

## Görev

Backend'deki `/api/faq` endpointlerini kullanan bir **FAQ yönetim sayfası** oluştur. Sayfa aktif FAQ'ları listeler, yeni FAQ oluşturabilir ve silebilir.

---

## 1. SWR Hook — `lib/hooks/use-faqs.ts`

`useAnnouncements` hook'unu referans alarak bir `useFaqs` hook'u yaz:

```typescript
"use client";
```

**Gereksinimler:**

- `Faq` interface tanımla: `id` (string), `question` (string), `answer` (string), `isActive` (boolean), `createdAt` (string)
- `useFaqs()` fonksiyonu: `/api/faq/active` endpoint'ini çağır
- `useSession()` ile token al, token yoksa SWR key `null` olsun
- Return: `{ faqs, isLoading, error, mutate }`
- SWR options: `revalidateOnFocus: false`

**Kullanılacak importlar:**

```typescript
import useSWR from "swr";
import { fetcher } from "../api";
import { useSession } from "next-auth/react";
```

---

## 2. Sayfa — `app/system/faqs/page.tsx`

Aşağıdaki özelliklere sahip bir `"use client"` sayfa oluştur:

### 2a. State

| State            | Tip                | Başlangıç | Açıklama                     |
|------------------|--------------------|-----------|-------------------------------|
| `dialogOpen`     | boolean            | `false`   | Oluşturma dialog'u açık mı   |
| `deleteOpen`     | boolean            | `false`   | Silme onay dialog'u açık mı  |
| `deleting`       | `Faq \| null`      | `null`    | Silinecek FAQ                 |
| `question`       | string             | `""`      | Form: soru metni              |
| `answer`         | string             | `""`      | Form: cevap metni             |
| `saving`         | boolean            | `false`   | Kayıt işlemi devam ediyor mu |

### 2b. Fonksiyonlar

| Fonksiyon      | Ne yapmalı                                                                                |
|----------------|-------------------------------------------------------------------------------------------|
| `handleCreate` | `apiClient.post("/api/faq", { question, answer }, token)` ile oluştur. Başarıda `toast.success`, hatada `toast.error`. Dialog'u kapat ve `mutate()` çağır. `saving` state'ini yönet. |
| `handleDelete` | `apiClient.delete(\`/api/faq/${deleting.id}\`, token)` ile sil. Toast ile bildirim. Dialog'u kapat ve `mutate()` çağır. |

### 2c. UI Yapısı

```
┌─────────────────────────────────────────────┐
│  [HelpCircle icon] SSS Yönetimi             │
│  Sıkça sorulan soruları yönetin     [+ Yeni]│
├─────────────────────────────────────────────┤
│                                             │
│  ┌─ Card ─────────────────────────────────┐ │
│  │ Soru metni buraya             [Trash2] │ │
│  │ Cevap metni buraya...                  │ │
│  └────────────────────────────────────────┘ │
│                                             │
│  ┌─ Card ─────────────────────────────────┐ │
│  │ Başka bir soru                [Trash2] │ │
│  │ Başka bir cevap...                     │ │
│  └────────────────────────────────────────┘ │
│                                             │
│  (Loading state: Loader2 spinner)           │
│  (Empty state: "Henüz SSS bulunmuyor")      │
└─────────────────────────────────────────────┘
```

**UI Kuralları:**

- Her FAQ bir `Card` içinde gösterilsin
- Soru `font-semibold`, cevap `text-sm text-muted-foreground`
- Sil butonu `variant="ghost"` + `Trash2` ikonu
- Loading durumunda `Loader2` spinner göster
- Boş durumda bir mesaj ve "İlk SSS'yi oluştur" butonu göster

### 2d. Oluşturma Dialog'u

`Dialog` bileşeni ile:

- `question` için `Input` (placeholder: "Soru")
- `answer` için `textarea` veya `Input` (placeholder: "Cevap")
- İptal ve Oluştur butonları
- `saving` durumunda buton disabled + `Loader2` spinner

### 2e. Silme Onay Dialog'u

`Dialog` bileşeni ile:

- "Bu SSS'yi silmek istediğinize emin misiniz?" mesajı
- İptal ve Sil (`variant="destructive"`) butonları

---

## Kullanılacak importlar (sayfa)

```typescript
"use client";

import { useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { apiClient } from "@/lib/api";
import { useFaqs, type Faq } from "@/lib/hooks/use-faqs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import toast from "react-hot-toast";
import { Plus, Trash2, Loader2, HelpCircle } from "lucide-react";
```

---

## Teslim Edilecekler

| # | Dosya                              | İşlem |
|---|------------------------------------|-------|
| 1 | `lib/hooks/use-faqs.ts`            | Yeni  |
| 2 | `app/system/faqs/page.tsx`         | Yeni  |

---

## Değerlendirme

| Kriter                          | Puan |
|---------------------------------|------|
| SWR hook doğruluğu              | 25   |
| API çağrıları (create + delete) | 25   |
| UI bileşen kullanımı            | 20   |
| State yönetimi                  | 15   |
| Loading / empty / error states  | 15   |
| **Toplam**                      | **100** |

---

## İpucu

`app/system/duyurular/page.tsx` sayfasını referans al. Aynı pattern'in basitleştirilmiş hali isteniyor: dosya yükleme, arama, pagination, rich text editor **yok** — sadece sade bir liste + oluştur + sil.
