// NOT: Bu mevcut bir dosyadır. Gerçek projede sadece aşağıdaki import ve
// router.use satırını mevcut dosyaya entegre et.

import { Router } from "express";
import faqRouter from "./general/faq/api";
// ... diğer router importları (announcementRouter, vb.)

const router = Router();

router.use("/faq", faqRouter);
// ... diğer router.use(...) tanımları

export default router;
