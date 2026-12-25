# ماركت العباسي — مشروع جديد

## محتويات المشروع
- `index.html`: الصفحة الرئيسية ولوحة التحكم.
- `functions/api/config.js`: قراءة بيانات الصفحة من Cloudflare KV.
- `functions/api/admin.js`: تسجيل الدخول والحفظ وتغيير الرقم السري.
- `wrangler.toml`: تعريف ربط KV باسم `STORE`.

## إعداد Cloudflare (مرة واحدة)
1. أنشئ KV Namespace من Cloudflare Dashboard > Workers & Pages > KV.
2. سمّها `market-alabbasi-store`.
3. افتح مشروع Pages ثم Settings > Functions > KV namespace bindings.
4. أضف Binding:
   - Variable name: `STORE`
   - KV namespace: `market-alabbasi-store`
5. احفظ الإعدادات ثم أعد نشر المشروع (Deploy).

ملاحظة: إذا كنت تستخدم `wrangler.toml` للنشر عبر Wrangler، استبدل قيمة `id` بمعرّف KV الحقيقي. عند الربط من لوحة Pages مباشرة، يكفي إعداد Binding في لوحة المشروع.

## النشر من GitHub
ارفع محتويات هذا المجلد إلى جذر مستودع GitHub، بحيث يظهر `index.html` ومجلد `functions` في المستوى الرئيسي. اربط المستودع بمشروع Cloudflare Pages ثم انشره.

## لوحة التحكم
- الرقم السري الافتراضي لأول دخول: `242001`
- بعد الدخول غيّره فورًا من قسم "تغيير الرقم السري".
- لا يظهر الرقم السري على الصفحة العامة.
- الحفظ السحابي لا يعمل قبل إنشاء KV وربطها بالاسم `STORE`.

## ملاحظات
- رابط InstaPay يفتح الموقع الرسمي للتطبيق، ويُنسخ معرّف الحساب. لا يمكن ضمان فتح شاشة تحويل بمبلغ محدد من رابط ويب عام.
- تأكد من مراجعة أرقام الهاتف قبل نشر الصفحة.
