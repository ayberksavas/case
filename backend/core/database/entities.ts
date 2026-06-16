// NOT: Bu mevcut bir dosyadır. Gerçek projede sadece aşağıdaki iki satırı
// (import + entities array'ine ekleme) mevcut dosyaya entegre et.

import { Faq } from "../../general/faq/models/faq.model";
// ... diğer entity importları (Announcement, vb.)

export const entities = [
  Faq,
  // ... diğer entity'ler
];
