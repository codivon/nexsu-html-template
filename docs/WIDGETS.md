# ویجت‌های قالب NEXSU | NEXSU Widgets

> نسخه مستندات: 1.0.0 — متناسب با نسخه 1.0.0 قالب | Docs version matching template v1.0.0

**ویجت (ابزارک) در قالب نکسو چیست؟** هر بلوک مستقل و قابل‌جابجایی صفحه — از هیرو سینمایی و ریل محصولات گرفته تا اورلی جستجو، کشوی سبد خرید و حتی دکمه شناور بازگشت به بالا — یک «ویجت» تلقی می‌شود. قالب NEXSU یک قالب استاتیک RTL (راست‌به‌چپ) با HTML/CSS/JS خالص است و هیچ ابزار Build ندارد؛ بنابراین ویجت‌ها با کامنت‌های HTML مشخص و قابل مدیریت هستند.

**شیوه‌ی علامت‌گذاری | Marker convention:** ابتدای هر ویجت یک کامنت استاندارد قرار دارد:

```html
<!-- [NX-001] Cinematic 3D hero -->
<!-- [NX2-006] Duel hero — side VOLT -->
<!-- [NB-005] Editors' picks rail (drag slider) -->
<!-- [NA2-016] Sticky bottom reading progress bar -->
```

پیشوند شماره‌ها به صفحه‌ی مبدأ اشاره دارد: `NX` برای index.html، `NX2` برای index-2.html، `NB` برای blog.html، `NB2` برای blog-2.html، `NA` برای article.html و `NA2` برای article-2.html. شماره‌ها در هر صفحه یکتا و ترتیبی هستند.

**جابجایی یا حذف ایمن ویجت‌ها | Safe reorder/remove rules:**

1. ویجت‌های سراسری (NX-023 تا NX-030: فوتر، اورلی جستجو، کشوی سبد، سینی مقایسه، مودال منوی موبایل، منبع توست زنده، دکمه‌های شناور و ناوبری پایین موبایل) را **همیشه در انتهای body، بعد از تگ `</main>`** نگه دارید؛ اسکریپت `assets/js/main.js` به شناسه‌های ثابت آن‌ها (`#nxSearch`، `#nxCartDrawer`، `#nxCompareTray`، `#nxMobileNav`) وابسته است.
2. هدر (NX-003) و نوار خبری (NX-004) باید بالای `main` بمانند؛ لینک پرش (NX-002) باید اولین عنصر قابل‌تمرکز صفحه باشد.
3. ریل‌های درگ‌شونده نیازمند شناسه‌ی یکتا هستند؛ اگر ریل را حذف یا اضافه می‌کنید، مقدار `id` را با `data-rail-prev` و `data-rail-next` دکمه‌های ناوبری همان بخش هماهنگ کنید.
4. ویجت‌های تعاملی (آزمایشگاه FPS، مونتاژگر سیستم، کوییز، بنچمارک وار) با اتریبیوت‌های `data-*` و بدون شناسه‌ی ثابت کار می‌کنند؛ حذفشان امن است، اما کل بلاک را یکجا بردارید.
5. حذف ویجت‌های اسپرایت آیکون (`NX2-002` / اسپرایت SVG در ابتدای هر صفحه) ممنوع است؛ همه‌ی آیکون‌ها با `<use href="#i-...">` به آن وابسته‌اند.
6. پس از هر تغییر، صفحه را یک‌بار با تم روشن و یک‌بار با تم تاریک و در عرض موبایل بازبینی کنید.

---

## خلاصه‌ی شمارش ویجت‌ها | Widget Count Summary

تعداد برچسب‌ها با grep روی خود فایل‌ها شمارش شده و با محتوای واقعی فایل‌ها هم‌خوان است.

| فایل | پیشوند برچسب | تعداد برچسب کامنت (grep) | ویجت سطح بخش | ردیف مستندشده در این سند |
|---|---|---|---|---|
| index.html | `[NX-xxx]` | **۳۰** | ۱۱۶ واحد مستقل داخل بلوک‌ها | ۳۰ |
| index-2.html | `[NX2-xxx]` | **۴۰** | — (هر برچسب یک ویجت) | ۴۰ |
| blog.html | `[NB-xxx]` | **۲۳** | — (هر برچسب یک ویجت) | ۲۳ |
| blog-2.html | `[NB2-xxx]` | **۱۱** | — (هر برچسب یک ویجت) | ۱۱ |
| article.html | `[NA-xxx]` | **۲۳** | — (هر برچسب یک ویجت) | ۲۳ |
| article-2.html | `[NA2-xxx]` | **۱۷** | — (هر برچسب یک ویجت) | ۱۷ |
| **جمع کل** | — | **۱۴۴** | ۱۱۶ | ۱۴۴ |

**نکته درباره‌ی index.html:** برچسب‌های کامنت این صفحه عمداً در سطح «بلوک» تعریف شده‌اند (۳۰ بلوک بزرگ)، در حالی که هر بلوک چندین ویجت مستقل درون خود دارد (کارت محصول، شمارنده، چیپ فیلتر، آکاردئون و...). با شمارش سطح بخش، صفحه‌ی اصلی حدود **۱۱۶ ویجت مستقل** دارد؛ یعنی مجموع واحدهای قابل‌جابجایی صفحه اصلی بیش از **۱۴۰ واحد** است (۳۰ بلوک + ۱۱۶ زیرویجت). جدول تفصیلی این شمارش در بخش بعد آمده است.

---

## صفحه اصلی | index.html — ویجت‌های `[NX-xxx]`

| ID | نام ویجت | Widget Name | توضیح کوتاه | کلیدواژه کلاس/JS |
|---|---|---|---|---|
| NX-001 | هیرو سینمایی سه‌بعدی | Cinematic 3D Hero | تیتر کینتیک کلمه‌به‌کلمه، تصویر پارالاکس، کارت‌های شناور و چهار شمارنده آماری | `.nx-hero`, `.nx-kinetic`, `data-parallax`, `data-magnetic`, `data-count`, `.nx-hstat` |
| NX-002 | لینک پرش | Skip Link | لینک دسترسی‌پذیری «رفتن به محتوای اصلی» | `.nx-sr` |
| NX-003 | هدر و مگا‌منو | Header + Mega Menu | هدر چسبان با ناوبری، مگا‌منوی hover-intent، ماشه جستجو، سوییچ تم، انتخاب رنگ و سبد | `.nx-header`, `[data-mega]`, `.nx-mega`, `data-search-open`, `data-theme-toggle`, `data-accent-toggle`, `data-drawer-open` |
| NX-004 | نوار خبری متحرک | Ticker (Marquee) | مارکی بی‌پایان اخبار و اطلاعیه‌های فروشگاه | `.nx-ticker`, `.nx-ticker-track` |
| NX-005 | نوار اعتماد | Trust Strip | پنج مزیت خرید: ارسال اکسپرس، ضمانت اصالت، بازگشت کالا و... | `.nx-trust-row`, `.nx-trust-item` |
| NX-006 | مارکی برندها | Brands Marquee | نوار متحرک نام برندها با فونت نمایشی Rajdhani | `.nx-marquee-track` |
| NX-007 | صور فلکی دسته‌بندی‌ها | Category Constellation | نقشه ستاره‌ای ۸ دسته با خطوط اتصال SVG + ردیف چیپ فیلتر | `.nx-constellation`, `.nx-const-node`, `.nx-chip` |
| NX-008 | فلش‌سیل | Flash Sale + Deals Rail | بنر تخفیف با شمارش معکوس + ریل درگ ۵ کارت محصول با تیلت سه‌بعدی و نوار موجودی | `.nx-deal-banner`, `data-countdown`, `#railDeals`, `.nx-pcard--tilt`, `data-tilt` |
| NX-009 | ریگ هفته + نقاط داغ | Rig of the Week + Hotspots | معرفی سیستم شاخص با سه نقطه‌ی داغ قابل هاور روی تصویر | `.nx-hotspot`, `.nx-hotspot-tip` |
| NX-010 | ریل سیستم آماده | Prebuilt Rail | تب فیلتر (همه/NVIDIA/AMD/...) + ریل ۵ کارت سیستم با `data-add-cart` | `.nx-tabs`, `data-tabs="prebuilts"`, `#railPre`, `.nx-rgb` |
| NX-011 | اسپات‌لایت GPU/CPU | GPU + CPU Spotlights | دو کارت معرفی پرچمدار با تصویر پارالاکس و پس‌زمینه‌ی رادیال | `.nx-card`, `data-parallax` |
| NX-012 | مقایسه رهگیری پرتو | Ray Tracing Compare | اسلایدر کشویی «RT ON/OFF» با دستگیره درگ | `.nx-rt-compare`, `.nx-rt-handle`, `.nx-rt-after` |
| NX-013 | آزمایشگاه FPS | FPS Lab | انتخاب GPU و کیفیت، کشوی فریم و شش کارت بازی با اعداد زنده | `.nx-fps-lab`, `data-fps-gpu`, `data-fps-quality`, `data-fps-game` |
| NX-014 | مونتاژگر سیستم | PC Builder + Build vs Prebuilt | سه گام انتخاب قطعه، خلاصه ریگ و جمع کل زنده + سوییچ مقایسه «ساخت شخصی/آماده» | `.nx-builder`, `data-bgroup`, `.nx-b-opt`, `data-builder-total`, `data-tabs="cmp"` |
| NX-015 | گنجینه قطعات | Components Grid | پنج کارت دسته‌ی قطعات با آیکون رنگی و شمار محصولات | `.nx-card` |
| NX-016 | آرنا ای‌اسپورت | Esports Arena | پست هیرو تورنمنت + دو کارت تیم + جدول حذفی (براکت) | `.nx-post-hero`, `.nx-team-card`, `.nx-bracket`, `.nx-bracket-match` |
| NX-017 | ریل مجله + واژه‌نامه | Blog Rail + Glossary Ticker | ریل ۴ کارت مقاله + مارکی واژه‌های تخصصی | `.nx-post-card`, `.nx-marquee-track` |
| NX-018 | خدمات | Services | چهار کارت خدمات: مونتاژ، آب‌خنک، ارتقا، استوک‌گیری | `.nx-serv-card` |
| NX-019 | دیوار نظرات + آمار | Reviews Wall + Stats | سه کارت دیدگاه با رأی «مفید بود» + نوار آمار با شمارنده | `.nx-review-card`, `.nx-vote`, `.nx-stats-strip`, `data-count` |
| NX-020 | ترمینال + رادار | Terminal + Coverage Radar | ترمینال وضعیت فروشگاه با کرسر چشمک‌زن + رادار پوشش ارسال با اسکن انیمیشنی | `.nx-terminal`, `.nx-radar`, `.nx-radar-sweep` |
| NX-021 | کوییز گیمر | Gamer Quiz | سوال تک‌انتخابی با چهار گزینه و نمایش نتیجه‌ی شخصی‌سازی‌شده | `data-quiz`, `.nx-quiz-opt`, `data-quiz-result` |
| NX-022 | سوالات + جامعه | FAQ Accordion + Community | آکاردئون چهار سواله + باکس عضویت دیسکورد و فرم خبرنامه | `.nx-acc`, `[data-acc]`, `.nx-newsletter-form`, `data-fake-submit` |
| NX-023 | فوتر | Footer | فوتر چهارستونه با لینک‌ها، اعتماد پرداخت و شبکه‌های اجتماعی | `.nx-footer`, `.nx-footer-grid`, `.nx-social` |
| NX-024 | اورلی جستجو | Search Overlay | جستجوی تمام‌صفحه (باتوم‌شیت در موبایل) با تاریخچه localStorage و پیشنهاد داغ | `#nxSearch`, `.nx-search-overlay`, `data-search-open`, `data-search-recent`, `data-search-tag` |
| NX-025 | کشوی سبد خرید | Cart Drawer | کشوی کناری سبد با آیتم‌ها، استپر تعداد و مجموع؛ ذخیره در localStorage | `#nxCartDrawer`, `.nx-drawer`, `data-drawer-open`, `data-cart-count` |
| NX-026 | سینی مقایسه | Compare Tray | نوار شناور پایین صفحه برای محصولات انتخابی مقایسه | `#nxCompareTray`, `.nx-compare-tray`, `data-compare`, `data-compare-clear` |
| NX-027 | مودال منوی موبایل | Mobile Nav Modal | منوی دسکتاپ‌ناپذیر به شکل مودال با میان‌برهای دسته‌ها | `#nxMobileNav`, `.nx-modal`, `data-modal-open` |
| NX-028 | منبع توست خرید زنده | Live Toast Source | چهار آیتم مخفی که هر ۹ ثانیه به توست «خرید زنده» تبدیل می‌شوند | `[data-live-toast-src]`, `[data-live-item]`, `.nx-live-toast` |
| NX-029 | دکمه‌های شناور | Floating Buttons | بازگشت به بالا (اسکرول نرم) + دکمه پشتیبانی | `.nx-fab-wrap`, `.nx-fab--top` |
| NX-030 | ناوبری پایین موبایل | Mobile Bottom Nav | نوار پنج‌تایی اپ‌مانند با CTA شگفت‌انگیز و بج سبد | `.nx-bnav`, `.nx-bnav-cta`, `.nx-dot-badge` |

### شمارش سطح بخش index.html | Section-Level Inventory (116 units)

| بلوک | واحدهای شمارش‌شده | جزئیات |
|---|---|---|
| NX-001 هیرو | ۱۰ | تیتر کینتیک (۱) + شمارنده‌ها (۴) + کارت شناور پارالاکس (۳) + دکمه مغناطیسی (۲) |
| NX-003 هدر | ۵ | مگا‌منو، ماشه جستجو، سوییچ تم، پاپ‌آپ رنگ، دکمه سبد |
| NX-004 تیکر | ۱ | یک مارکی (۶ پیام داخلی) |
| NX-005 اعتماد | ۵ | پنج آیتم مزیت |
| NX-006 برندها | ۱ | یک مارکی (۱۰ برند داخلی) |
| NX-007 صور فلکی | ۱۰ | ۸ گره دسته + گروه چیپ فیلتر + لایه SVG خطوط |
| NX-008 فلش‌سیل | ۸ | بنر (۱) + شمارش معکوس (۱) + ناوبری ریل (۱) + کارت محصول تیلت‌دار (۵) |
| NX-009 ریگ هفته | ۳ | سه نقطه داغ |
| NX-010 سیستم آماده | ۶ | گروه تب (۱) + کارت محصول (۵) |
| NX-011 اسپات‌لایت | ۲ | دو کارت GPU/CPU |
| NX-012 مقایسه RT | ۱ | یک اسلایدر کشویی |
| NX-013 آزمایشگاه FPS | ۹ | چیپ GPU (۱) + چیپ کیفیت (۱) + کشوی فریم (۱) + کارت بازی (۶) |
| NX-014 مونتاژگر | ۲ | ویجت مونتاژگر (۷ گزینه در ۳ گروه + خلاصه) + سوییچ مقایسه |
| NX-015 قطعات | ۵ | پنج کارت دسته |
| NX-016 آرنا | ۷ | پست هیرو (۱) + کارت تیم (۲) + مسابقه براکت (۴) |
| NX-017 مجله | ۵ | کارت مقاله (۴) + مارکی واژه‌نامه (۱) |
| NX-018 خدمات | ۴ | چهار کارت |
| NX-019 نظرات | ۷ | کارت دیدگاه (۳) + شمارنده آمار (۴) |
| NX-020 ترمینال/رادار | ۲ | ترمینال (۱) + رادار با ۴ نقطه شهر (۱) |
| NX-021 کوییز | ۱ | یک کوییز (۴ گزینه + جعبه نتیجه) |
| NX-022 سوالات/جامعه | ۵ | آکاردئون (۴) + فرم خبرنامه (۱) |
| NX-023 فوتر | ۱ | یک فوتر |
| NX-024 اورلی جستجو | ۱ | یک اورلی (۲ بخش تگ + ۳ آیتم پیشنهادی) |
| NX-025 کشوی سبد | ۱ | یک کشو |
| NX-026 سینی مقایسه | ۱ | یک سینی |
| NX-027 منوی موبایل | ۱ | یک مودال (۴ آیتم میان‌بر) |
| NX-028 توست زنده | ۴ | چهار آیتم مخفی |
| NX-029 شناورها | ۲ | بازگشت به بالا + پشتیبانی |
| NX-030 ناوبری پایین | ۶ | شش آیتم ناوبری |
| NX-002 لینک پرش | ۰ | — |
| **جمع** | **۱۱۶** | ۳۰ بلوک + ۱۱۶ زیرویجت |

---

## صفحه اصلی حالت آرنا | index-2.html — ویجت‌های `[NX2-xxx]`

| ID | نام ویجت | Widget Name | توضیح کوتاه | کلیدواژه کلاس/JS |
|---|---|---|---|---|
| NX2-001 | پری‌لودر بوت | Boot Preloader | پرده بوت سیستم با لوگو پالس‌دار؛ پس از ۰٫۷ ثانیه محو می‌شود | `.nx-boot`, `.nx-boot-bar` |
| NX2-002 | اسپرایت آیکون‌ها | SVG Sprite | مجموعه کامل سیمبل‌های آیکون (کپی از index.html) | `<symbol id="i-...">` |
| NX2-003 | لینک پرش | Skip Link | دسترسی‌پذیری صفحه‌کلید | `.nx-sr` |
| NX2-004 | هدر | Header (verbatim) | همان هدر صفحه اصلی با مگا‌منو و اکشن‌ها | `.nx-header`, `[data-mega]` |
| NX2-005 | تیکر آرنا | Arena Ticker | نوار خبری ورزش الکترونیک | `.nx-ticker` |
| NX2-006 | هیئت دوئل — سمت ولت | Duel Hero — Side VOLT | نیم‌صفحه تیم ولت با تصویر GPU، چیپ‌ها و نوار نرخ برد | `.ar-hero`, `.ar-duel-side`, `.ar-winbar`, `data-side` |
| NX2-007 | دوئل — مرکز VS | Duel Hero — Center VS | بج VS، تیتر «طرفت را انتخاب کن» و توضیح فصل آرنا | `.ar-center`, `.ar-vs-badge`, `.ar-title` |
| NX2-008 | دکمه‌های انتخاب تیم | Side Pick Buttons | دو دکمه که با اسکریپت درون‌خطی `data-side` کل آرنا را رنگ می‌کنند | `.ar-pick`, `data-side-pick` |
| NX2-009 | دوئل — سمت ماژنتا | Duel Hero — Side MAGENTA | نیم‌صفحه تیم ماژنتا با تصویر CPU | `.ar-duel-side`, `.ar-side--magenta` |
| NX2-010 | نوار آمار آرنا | Arena Stats Strip | چهار شمارنده که رنگشان از تیم انتخابی پیروی می‌کند | `.ar-statbar`, `.ar-stat`, `data-count` |
| NX2-011 | نبرد بنچمارک | Benchmark Battle Widget | دو کارت محصول رودررو با میله‌های فریم سه بازی | `data-bench`, `.ar-bench`, `.ar-duel-card`, `.ar-bar` |
| NX2-012 | میان‌بنچمارک | Benchmark Mid | چیپ رزولوشن (1080p/2K/4K) + سنجه برتری تیم‌ها | `.ar-bench-mid`, `data-bench-mode`, `data-bench-adv`, `.ar-adv` |
| NX2-013 | سربرگ چالش هفته | Weekly Challenge Head | عنوان بخش چالش‌های هفتگی آرنا | `.nx-sec-head`, `.nx-sec-tag` |
| NX2-014 | کارت چالش فریم‌سنجی | Challenge Card — Framing | چالش با نوار پیشرفت شرکت‌کنندگان و جایزه | `.nx-progress`, `.nx-cd-cell` |
| NX2-015 | کارت چالش کابل‌منیجمنت | Challenge Card — Cable Mgmt | چالش دوم با وضعیت ثبت‌نام | `.nx-progress` |
| NX2-016 | کارت چالش RGB-sync | Challenge Card — RGB Sync | چالش سوم با شمارش معکوس | `.nx-countdown` |
| NX2-017 | تیم‌های فصل — سربرگ | Teams of Season Head | عنوان + دکمه‌های ناوبری ریل | `.nx-rail-nav`, `data-rail-prev` |
| NX2-018 | ریل تیم‌ها | Teams Rail | شش کارت تیم با آمار برد و مپ | `.nx-rail`, `.nx-team-card`, `.nx-team-stats` |
| NX2-019 | ریل زرادخانه | Arsenal Rail | شش کارت محصول تیم‌محور با افزودن به سبد | `.nx-rail`, `.nx-pcard`, `data-add-cart` |
| NX2-020 | شبکه جانبی زرادخانه | Arsenal Side Grid | هشت کارت محصول در گرید دوستونه | `.nx-pcard` |
| NX2-021 | جدول امتیازات | Leaderboard | پنج گیمر برتر فصل در جدول با ردیف طلایی و ریست هفتگی | `.nx-table`, `.nx-badge--volt` |
| NX2-022 | مارکی فید آرنا | Arena Feed Marquee | خبرگیر زنده نتایج، رکوردها و دروپ‌ها | `.nx-marquee-track` |
| NX2-023 | دروپ‌های زنده — سربرگ | Live Drops Head | عنوان بخش موجودیت محدود | `.nx-sec-head` |
| NX2-024 | کارت دروپ RTX 5090 | Drop Card — RTX 5090 | دروپ با بج «زنده»، شمارش معکوس و نوار استوک | `.ar-live`, `.nx-countdown`, `data-add-cart` |
| NX2-025 | کارت دروپ کیس ولت | Drop Card — Volt Case | دروپ دوم با استوک محدود | `.ar-live`, `.nx-progress` |
| NX2-026 | کارت دروپ کیبورد K100 | Drop Card — K100 Keyboard | دروپ سوم با درصد فروخته‌شده | `.ar-live`, `.nx-progress` |
| NX2-027 | ریل نظرات | Testimonials Rail | چهار کارت بازخورد گیمرهای آرنا | `.nx-rail`, `.nx-review-card` |
| NX2-028 | نوار جامعه | Community Band | سه کارت دیسکورد، توییچ و مسابقات با دکمه ورود | `.ar-band`, `.ar-band-card`, `.ar-band-go` |
| NX2-029 | آکاردئون سوالات | FAQ Accordion | چهار پرس‌و‌پاسخ آرنا | `.nx-acc`, `[data-acc]` |
| NX2-030 | خبرنامه | Newsletter | فرم عضویت با `data-fake-submit` | `.nx-newsletter`, `data-fake-submit` |
| NX2-031 | رادار پوشش | Radar Coverage (reused) | رادار ارسال با نقاط شهرها (بازاستفاده از NX-020) | `.nx-radar`, `.nx-radar-dot` |
| NX2-032 | فوتر | Footer (verbatim) | فوتر کامل مشترک | `.nx-footer` |
| NX2-033 | اورلی جستجو | Search Overlay (verbatim) | همان جستجوی صفحه اصلی | `#nxSearch`, `data-search-open` |
| NX2-034 | کشوی سبد | Cart Drawer (verbatim) | همان کشوی سبد با localStorage | `#nxCartDrawer` |
| NX2-035 | سینی مقایسه | Compare Tray (verbatim) | همان سینی مقایسه | `#nxCompareTray` |
| NX2-036 | مودال منوی موبایل | Mobile Nav Modal (verbatim) | منوی موبایل مشترک | `#nxMobileNav`, `data-modal-open` |
| NX2-037 | منبع توست زنده | Live Toast Source (verbatim) | توست‌های خرید زنده | `[data-live-toast-src]` |
| NX2-038 | دکمه‌های شناور | Floating Buttons (verbatim) | بازگشت به بالا + پشتیبانی | `.nx-fab--top` |
| NX2-039 | ناوبری پایین موبایل | Mobile Bottom Nav (verbatim) | نوار شش‌تایی اپ‌مانند | `.nx-bnav` |
| NX2-040 | اسکریپت درون‌خطی آرنا | Arena Inline JS | منطق انتخاب تیم + نبرد بنچمارک (جابجایی رنگ و سنجه برتری) | `data-side-pick`, `data-bench-mode`, inline `<script>` |

---

## مجله نکسو | blog.html — ویجت‌های `[NB-xxx]`

| ID | نام ویجت | Widget Name | توضیح کوتاه | کلیدواژه کلاس/JS |
|---|---|---|---|---|
| NB-001 | نان‌سایتی | Breadcrumb Strip | مسیر صفحه تا شماره‌ی فعلی مجله | `.nx-container`, `nav[aria-label]` |
| NB-002 | سرصفحه مجله | Magazine Page Head | تیتر گلیچ + سه شمارنده آمار مجله | `.nx-sec-title.nx-glitch`, `.nx-hstat`, `data-count` |
| NB-003 | مقاله شاخص هفته | Featured Hero of the Week | پست هیرو تمام‌عرض با تصویر و متادیتا | `.nx-post-hero`, `data-reveal="zoom"` |
| NB-004 | سربرگ انتخاب سردبیر | Editors' Picks Head | عنوان بخش + دکمه‌های ناوبری ریل | `.nx-rail-nav`, `data-rail-prev` |
| NB-005 | ریل انتخاب سردبیر | Editors' Picks Rail | اسلایدر درگ‌شونده چهار کارت | `.nx-rail`, `#railEditors` |
| NB-006 | کارت سردبیر ۱ | Editor Card 1 | مقاله آب‌خنک با بج دسته | `.nx-post-card`, `.nx-badge--cyan` |
| NB-007 | کارت سردبیر ۲ | Editor Card 2 | مقاله سوییچ مکانیکال | `.nx-post-card`, `.nx-badge--magenta` |
| NB-008 | کارت سردبیر ۳ | Editor Card 3 | مقاله بنچمارک RTX 5080 | `.nx-post-card`, `.nx-badge--volt` |
| NB-009 | کارت سردبیر ۴ | Editor Card 4 | مقاله لپ‌تاپ زیر ۱۰۰ میلیون | `.nx-post-card`, `.nx-badge--amber` |
| NB-010 | ردیف چیپ دسته‌ها | Category Chips Row | هشت چیپ لینک‌دار فیلتر موضوعی | `.nx-chip` |
| NB-011 | سربرگ آخرین مطالب | Latest Articles Head | عنوان بخش + لینک آرشیو | `.nx-sec-head` |
| NB-012 | گرید آخرین مطالب | Latest Grid (9 posts) | گرید ۹ کارت مقاله با ریویل تدریجی | `.nx-post-card`, `data-reveal` |
| NB-013 | سربرگ ویدیوها | Video Section Head | عنوان بخش ویدیویی مجله | `.nx-sec-head` |
| NB-014 | کارت ویدیو ۱ | Video Card 1 | کارت ویدیو با دکمه پخش و توست | `.nx-video-play`, `nxToast()` |
| NB-015 | کارت ویدیو ۲ | Video Card 2 | کارت ویدیو دوم | `.nx-video-play` |
| NB-016 | کارت ویدیو ۳ | Video Card 3 | کارت ویدیو سوم | `.nx-video-play` |
| NB-017 | تیکر واژه‌های پرجستجو | Trending Terms Ticker | مارکی اصطلاحات داغ (بازاستفاده مارکی) | `.nx-marquee-track` |
| NB-018 | کارت دسترسی سریع آرشیو | Archive Quick-Access Card | کارت ستونی آرشیو ماهانه | `.nx-card` |
| NB-019 | سایدبار: پرخواننده‌ها | Sidebar: Popular List | لیست شماره‌دار مقالات پربازدید | `.nx-card`, ol |
| NB-020 | سایدبار: خبرنامه کوچک | Sidebar: Newsletter Mini | فرم عضویت فشرده | `.nx-newsletter-form`, `data-fake-submit` |
| NB-021 | سایدبار: ابر تگ‌ها | Sidebar: Tags Cloud | چیپ‌های تگ مقالات | `.nx-chip` |
| NB-022 | سایدبار: شبکه‌های اجتماعی | Sidebar: Social Follow | کارت «مجله در شبکه‌ها» با آیکون‌ها | `.nx-card`, `.nx-f-ico` |
| NB-023 | صفحه‌بندی | Pagination | ناوبری صفحه‌به‌صفحه با وضعیت فعال | `.nx-pagination` |

---

## خبرنامه فناوری | blog-2.html — ویجت‌های `[NB2-xxx]`

| ID | نام ویجت | Widget Name | توضیح کوتاه | کلیدواژه کلاس/JS |
|---|---|---|---|---|
| NB2-001 | نان‌سایتی | Breadcrumb Strip | مسیر خانه تا خبرنامه | `nav[aria-label]` |
| NB2-002 | سرصفحه خبرنامه | Newsletter Page Head | تیتر گلیچ + دکمه‌های رفتن به مجله و فرم عضویت | `.nx-sec-title.nx-glitch` |
| NB2-003 | نوار ادیتوریال پادکست | Podcast Episode Band | کارت قسمت ۲۴ پادکست با موج صوتی انیمیشنی و دکمه پخش | `.nx-pod-play`, `.nx-wave`, `.nx-video-play` |
| NB2-004 | پست شاخص ماسونری | Masonry Featured Post | خبر داغ هفته با تصویر 21:9 | `.nx-post-card`, `.nx-media-badge` |
| NB2-005 | گرید ماسونری | Masonry 2-col Grid | هفت کارت با نسبت‌تصویر متنوع | `.nx-masonry`, `.nx-post-card` |
| NB2-006 | معرفی نویسنده | Author Spotlight Strip | کارت نویسنده با آمار و بیو | `.nx-card` |
| NB2-007 | چیپ‌های فیلتر موضوع | Topic Filter Chips | پرش لنگری به سه بخش موضوعی | `.nx-chip`, `href="#..."` |
| NB2-008 | بخش موضوع بنچمارک‌ها | Topic Section — Benchmarks | گرید چهار کارت با تب‌های لنگری | `data-tabs`, `data-pane`, `.nx-post-card` |
| NB2-009 | بخش موضوع سخت‌افزار | Topic Section — Hardware | گرید چهار کارت سخت‌افزار | `.nx-post-card` |
| NB2-010 | بخش موضوع گیمینگ | Topic Section — Gaming | گرید چهار کارت گیمینگ | `.nx-post-card` |
| NB2-011 | نوار خبرنامه تمام‌عرض | Newsletter Full-width Band | فرم عضویت بزرگ با پس‌زمینه گرادیانی | `.nx-newsletter`, `data-fake-submit` |

---

## مقاله راهنمای خرید | article.html — ویجت‌های `[NA-xxx]`

| ID | نام ویجت | Widget Name | توضیح کوتاه | کلیدواژه کلاس/JS |
|---|---|---|---|---|
| NA-001 | نان‌سایتی | Breadcrumb | مسیر تا دسته‌ی مقاله | `nav[aria-label]`, `data-reveal` |
| NA-002 | بلوک عنوان | Title Block | بج، تیتر H1، ردیف متا (نویسنده/تاریخ/بازدید) و سه دکمه اشتراک با کپی لینک | `nxToast()`, `navigator.clipboard` |
| NA-003 | تصویر کاور | Cover Image | کاور تمام‌عرض گوشه‌گرد با کپشن | `.nx-article-cover`, `.nx-figcap` |
| NA-004 | گرید مقاله | Article Layout Grid | ستون محتوا + سایدبار فهرست ۳۲۰ پیکسلی | `.nx-art-layout` |
| NA-005 | بخش مقدمه | Section: Intro | متن آغازین با لنگر `#sec-intro` | `h2#sec-intro`, `scroll-margin-top` |
| NA-006 | بخش معماری + جدول | Section: Architecture + Table | جدول مقایسه مشخصات دو کارت | `.nx-table` |
| NA-007 | نقل قول کارشناس | Expert Blockquote | بلوک‌کوت با امضای کارشناس | `blockquote` |
| NA-008 | تصویر درون‌متنی | Inline Figure | تصویر با کپشن آموزشی | `figure`, `.nx-figcap` |
| NA-009 | بخش عملکرد | Section: Gaming Performance | لیست یافته‌های فریم‌ریت | `h2#sec-gaming`, `ul` |
| NA-010 | کارت پیشنهاد ۱ | Product Suggestion Card 1 | پیشنهاد RTX 5070 Ti با افزودن به سبد | `.nx-suggest`, `data-add-cart` |
| NA-011 | کارت پیشنهاد ۲ | Product Suggestion Card 2 | پیشنهاد RTX 5080 با افزودن به سبد | `.nx-suggest`, `data-add-cart` |
| NA-012 | بخش قیمت | Section: Price & Value | تحلیل ارزش خرید | `h2#sec-price` |
| NA-013 | بخش مخاطب | Section: Which One for You | دو سناریوی پیشنهادی | `h2#sec-who` |
| NA-014 | بخش جمع‌بندی | Section: Verdict | نتیجه‌گیری مقاله | `h2#sec-verdict` |
| NA-015 | ردیف تگ‌ها | Tags Row | چیپ‌های تگ مقاله | `.nx-chip` |
| NA-016 | کارت نویسنده | Author Card | معرفی نویسنده با آواتار و آمار | `.nx-card` |
| NA-017 | ناوبری مقاله قبلی/بعدی | Prev / Next Navigation | دو لینک مقاله مجاور | `.nx-card` |
| NA-018 | بخش دیدگاه‌ها | Comments Section | سه دیدگاه با آواتار و رأی مفید | `.nx-review-card`, `.nx-vote` |
| NA-019 | کارت فرم دیدگاه | Comment Form Card | مودال با دو فرم: «نقد و بررسی» و «پرسش فنی» | `data-comment-form-toggle`, `#commentFormReview`, `#commentFormQuestion` |
| NA-020 | فهرست مطالب | TOC Sidebar | شش لنگر با هایلایت خودکار هنگام اسکرول | `.nx-toc`, `#sec-...` |
| NA-021 | کارت اشتراک‌گذاری | Sidebar Share Card | دکمه‌های شبکه اجتماعی با توست | `nxToast()` |
| NA-022 | ریل مطالب مرتبط | Related Posts Rail | سه کارت مقاله مرتبط | `.nx-rail`, `.nx-post-card` |
| NA-023 | نوار خبرنامه | Newsletter Band | فرم عضویت پای مقاله | `data-fake-submit` |

---

## مقاله آموزش مونتاژ | article-2.html — ویجت‌های `[NA2-xxx]`

| ID | نام ویجت | Widget Name | توضیح کوتاه | کلیدواژه کلاس/JS |
|---|---|---|---|---|
| NA2-001 | هیرو تمام‌قد تیره | Full-bleed Dark Hero | تصویر پس‌زمینه + اورلی + متادیتای مقاله | `.nx-hero2` |
| NA2-002 | چیپ‌های متا | Meta Chips | سطح دشواری + لیست ابزار لازم به‌صورت چیپ | `.nx-chip` |
| NA2-003 | مقدمه + سنجه دشواری | Intro + Difficulty Meter | پاراگراف افتتاحیه + سنجه نقطه‌ای ۳ از ۵ | `.nx-dot-meter` |
| NA2-004 | چک‌لیست ابزار | Tools Checklist Card | هشت چک‌باکس تعاملی قبل از شروع | `.nx-check`, `input[type=checkbox]` |
| NA2-005 | گام ۱ | Step 1 | برنامه‌ریزی مسیر مدار با نکات لیست‌دار | `.nx-step-h`, `.nx-step-n`, `h2#st1` |
| NA2-006 | گام ۲ | Step 2 | نصب بلاک آب‌خنک روی کارت گرافیک | `h2#st2` |
| NA2-007 | گام ۳ | Step 3 | برش و خم‌کاری لوله‌ها | `h2#st3` |
| NA2-008 | هشدار ماژنتا | Warning Blockquote | کادر هشدار ایمنی با حاشیه ماژنتا | `blockquote` (magenta) |
| NA2-009 | گام ۴ + تصویر | Step 4 + Inline Figure | مونتاژ مدار با تصویر `gpu2.jpg` | `h2#st4`, `figure` |
| NA2-010 | گام ۵ | Step 5 | تست نشتی و استارت‌آپ | `h2#st5` |
| NA2-011 | چیپ‌های واژه‌نامه | Glossary Chips Row | مرور اصطلاحات مدار آب‌خنک | `.nx-chip` |
| NA2-012 | جا‌نگهدار ویدیو | Video Embed Placeholder | کارت پخش با توست شبیه‌سازی | `.nx-video-play`, `nxToast()` |
| NA2-013 | دیدگاه‌ها | Comments (2) | دو دیدگاه با رأی مفید | `.nx-review-card`, `.nx-vote` |
| NA2-014 | فرم دیدگاه | Comment Form | فرم ثبت پرسش فنی | `form`, `.nx-input` |
| NA2-015 | ریل مرتبط | Related Rail | سه کارت مقاله مرتبط | `.nx-rail`, `.nx-post-card` |
| NA2-016 | نوار پیشرفت مطالعه | Sticky Reading Progress | نوار چسبان پایین صفحه که با اسکرول پر می‌شود | اسکریپت درون‌خطی، `scrollY` |
| NA2-017 | چیپ شناور زمان مطالعه | Fixed Reading Time Chip | بج ثابت «۱۲ دقیقه مطالعه» | `.nx-chip` شناور |

---

## ویجت‌های تعاملی سراسری | Global Interactive Widgets

این ویجت‌ها با `assets/js/main.js` (حدود ۶۷۰ خط، بدون وابستگی خارجی) روی **همه‌ی صفحات** فعال‌اند و در انتهای body هر صفحه تکرار شده‌اند:

| ویجت | نام انگلیسی | رفتار | کلیدواژه |
|---|---|---|---|
| مگا‌منوی هدر | Header Mega Menu | باز شدن با هاور (hover-intent با تأخیر) و کلیک؛ بسته شدن با خروج ماوس | `[data-mega]`, `.nx-mega{height:410px}`, `.is-open` |
| اورلی جستجو | Search Overlay | تمام‌صفحه در دسکتاپ؛ در موبایل به شکل باتوم‌شیت از پایین بالا می‌آید؛ تاریخچه جستجو در localStorage با کلید `nx-recent-search`؛ میان‌بر صفحه‌کلید `/` | `#nxSearch`, `data-search-open`, `.nx-search-overlay` |
| کشوی سبد خرید | Cart Drawer | کشوی سمت راست با افزودن/کم کردن تعداد و مجموع فارسی‌شده؛ سبد در localStorage با کلید `nx-cart` ماندگار است | `#nxCartDrawer`, `.nx-drawer`, `data-cart-count` |
| سوییچ تم | Theme Toggle | جابجایی دارک/لایت با ذخیره در `nx-theme`؛ تم تاریک پیش‌فرض است | `data-theme-toggle`, `[data-theme="light"]` |
| انتخاب‌گر رنگ | Accent Color Picker | پنج رنگ نئون: ولت، ماژنتا، فیروزه‌ای، کهربایی، قرمز؛ ذخیره در `nx-accent` و بازنویسی متغیر `--volt` | `data-accent-toggle`, `.nx-accent-pop`, `.nx-accent-dot` |
| ریل‌های درگ | Drag Rails | اسلایدر افقی با ماوس و لمس؛ اگر درگ بیش از ۶ پیکسل باشد، کلیک بعدی روی کارت‌ها سرکوب می‌شود تا ناخواسته لینک باز نشود | `.nx-rail`, `.is-drag`, `data-rail-prev`, `data-rail-next` |
| توست‌ها | Toasts | سه نوع ok/warn/info با آیکون و محو خودکار پس از ۳٫۲ ثانیه | `nxToast(msg, type, sub)`, `.nx-toasts`, `.nx-toast` |
| شمارش‌های معکوس | Countdowns | هر عنصر با `data-countdown` (تاریخ ISO) چهار سلول روز/ساعت/دقیقه/ثانیه می‌سازد | `data-countdown`, `data-cd-d/h/m/s` |
| شمارنده‌ها | Counters | اعداد با ورود به دید به‌صورت عدد فارسی و انیمیشن شمارش بالا می‌آیند | `data-count` |
| انیمیشن ورود | Reveal Animations | چهار حالت پیش‌فرض، zoom، right و left با IntersectionObserver | `data-reveal`, `data-reveal="zoom|right|left"` |
| سینی مقایسه | Compare Tray | با هر `data-compare` از پایین بالا می‌آید؛ با دکمه پاک کردن بسته می‌شود | `#nxCompareTray`, `data-compare-clear` |
| ناوبری پایین موبایل | Mobile Bottom Nav | نوار شش‌تایی اپ‌مانند با CTA برجسته شگفت‌انگیز و بج تعداد سبد | `.nx-bnav`, `.nx-bnav-cta` |
| توست خرید زنده | Live Purchase Toasts | هر ۹ ثانیه یک آیتم از منبع مخفی نمایش داده می‌شود | `[data-live-toast-src]`, `[data-live-item]` |
| مودال/کشو/اورلی عمومی | Generic Overlays | یک موتور مشترک برای باز و بسته شدن با کلیک پس‌زمینه و کلید Escape | `data-modal-open`, `data-drawer-open`, `data-overlay-close` |

### مرجع کامل اتریبیوت‌های داده | Data-Attribute API

| اتریبیوت | نقش | مثال |
|---|---|---|
| `data-reveal` | انیمیشن ورود هنگام اسکرول (اختیاری: `zoom`, `right`, `left`) | `<div data-reveal="zoom">` |
| `data-tilt` | تیلت سه‌بعدی کارت هنگام هاور (مقدار = زاویه) | `<article data-tilt="7">` |
| `data-count` | شمارنده عددی با رقم فارسی | `<b data-count="18400">۰</b>` |
| `data-countdown` | شمارش معکوس تا تاریخ ISO | `data-countdown="2025-12-31T20:00:00"` |
| `data-tabs` + `data-tab` | تب‌گذاری؛ اگر مقدار `data-tab` شناسه‌ی بخش باشد، اسکرول لنگری انجام می‌شود (تب لنگردار) | `data-tabs="prebuilts"` |
| `data-acc` | ظرف آکاردئون؛ دکمه‌ی `.nx-acc-btn` بدنه‌ی `.nx-acc-body` را باز می‌کند | `<div data-acc>` |
| `data-add-cart` | افزودن به سبد با `data-title`, `data-price`, `data-img` | `data-add-cart data-title="RTX 5080" data-price="74300000"` |
| `data-wish` | سوییچ علاقه‌مندی با توست | `<button data-wish>` |
| `data-compare` | افزودن به سینی مقایسه | `<button data-compare>` |
| `data-modal-open` | باز کردن مودال با شناسه | `data-modal-open="nxMobileNav"` |
| `data-drawer-open` | باز کردن کشو با شناسه | `data-drawer-open="nxCartDrawer"` |
| `data-search-open` | باز کردن اورلی جستجو | `<button data-search-open>` |
| `data-overlay-close` | بستن هر اورلی فعال | `<button data-overlay-close>` |
| `data-fake-submit` | جلوگیری از ارسال واقعی فرم + توست موفقیت | `<form data-fake-submit>` |
| `nxToast()` | تابع سراسری توست با پیام، نوع (`ok`/`warn`/`info`) و زیرعنوان | `nxToast('ثبت شد','ok','جزئیات')` |
| `data-magnetic` | جذب مغناطیسی دکمه به سمت ماوس | `<a data-magnetic>` |
| `data-parallax` | پارالاکس ماوس/اسکرول لایه‌ها (مقدار = شدت) | `data-parallax="14"` |
| `data-rail-prev` / `data-rail-next` | دکمه‌های ناوبری ریل (مقدار = id ریل) | `data-rail-prev="railDeals"` |
| `data-fps-gpu` / `data-fps-quality` / `data-fps-game` | منطق آزمایشگاه FPS | `data-fps-gpu="gpu2"` |
| `data-bgroup` + `data-name` + `data-price` | گزینه‌های مونتاژگر سیستم؛ خروجی در `data-builder-total` | `data-bgroup="cpu"` |
| `data-quiz-opt` / `data-quiz-result` | منطق کوییز گیمر | `data-quiz-opt="a"` |
| `data-gallery` + `data-src` | گالری تصاویر با لایت‌باکس (`#nxLightbox`, `data-lb-prev/next`) | `<div data-gallery>` |
| `data-comment-form-toggle` | سوییچ دو فرم دیدگاه (`review`/`question`) | `data-comment-form-toggle="review"` |
| `data-cart-count` | بج تعداد سبد در هدر و ناوبری پایین | `<span data-cart-count>` |
| `data-theme-toggle` / `data-accent-toggle` / `data-accent-dot` | کنترل تم و رنگ | `data-accent-dot="volt"` |
| `data-side-pick` / `data-bench-mode` | ویجت‌های آرنا در index-2.html (اسکریپت درون‌خطی) | `data-side-pick="volt"` |

---

## نکات نگهداری | Maintenance Notes

- همه‌ی منطق در `assets/js/main.js` و فقط منطق صحنه سه‌بعدی در `assets/js/showcase.js` است؛ هیچ کد Build یا ماژول خارجی وجود ندارد.
- کلیدهای localStorage قالب: `nx-theme`، `nx-accent`، `nx-cart`، `nx-recent-search`.
- اعداد همه‌جا با تابع داخلی `fa()` به ارقام فارسی تبدیل می‌شوند؛ قیمت‌ها با `money()` جداکننده هزارگان فارسی می‌گیرند.
- در صورت افزودن صفحه جدید، بلوک‌های NX-023 تا NX-030 (فوتر و اورلی‌ها) را عیناً کپی کنید تا ویجت‌های سراسری روی آن صفحه هم کار کنند.

---

## ویجت‌های نسخه v1.1.0 — صفحه اصلی | index.html additions `[NX-1xx]`

| ID | نام ویجت | Widget Name | توضیح کوتاه | کلیدواژه کلاس/JS |
|---|---|---|---|---|
| NX-100 | هوش ساختمان نکسو | Build Genius | انتخاب بودجه + کاربرد → پیشنهاد زنده‌ی ریگ با تایپینگ انیمیشن | `.nx-genius`, `data-genius-budget`, `data-genius-use` |
| NX-101 | جعبه شانس | Loot Box | جعبه‌ی سه‌بعدی که با لرزش باز می‌شود و جایزه‌ی تخفیف‌دار نشان می‌دهد | `.nx-loot`, `.nx-loot-box`, `data-loot` |
| NX-102 | نبض قیمت | Price Pulse | نمودار SVG روند قیمت با ۳ بازه، تولتیپ هاور و سوییچ «خبرم کن» | `.nx-pulse`, `.nx-pulse-svg`, `data-pulse-range` |
| NX-103 | آزمایشگاه VRAM | VRAM Lab | بازی/رزولوشن/کیفیت → نوار مصرف VRAM و حکم نهایی | `.nx-vram`, `.nx-vram-scale`, `data-vram-game` |
| NX-104 | پاس فصل گیمر | XP Pass | حلقه‌ی سطح، نوار XP و جایزه‌ی روزانه با انیمیشن ورود | `.nx-xpass`, `.nx-xp-ring`, `data-xp-claim` |
| NX-105 | شمارش معکوس دراپ | Drop Countdown | کارت‌های فلپ D/H/M/S برای لانچ پرچمدار بعدی | `.nx-drop`, `.nx-flip`, `data-flip` |
| NX-106 | استریمرهای زنده | Live Streams | ریل کارت‌های استریم با بج LIVE و شمارنده‌ی بیننده‌ی متحرک | `.nx-stream-card`, `data-stream-viewers` |
| NX-107 | استعلام گارانتی | Warranty Check | ورود سریال، انیمیشن اسکن و پاسخ اصالت/اعتبار | `.nx-serial`, `data-serial-btn` |

**نکته‌ی هدر v1.1:** هدر دو‌ردیفه است؛ ردیف دوم (`.nx-menubar`) منوی اصلی را نگه می‌دارد و مگا‌منو به آن متصل است. کلاس‌های `.nx-hdesk` (فقط دسکتاپ) و `.nx-hmob` (فقط موبایل) نمایش عناصر را بین دو حالت مدیریت می‌کنند. در ≤۱۰۲۴px منو مخفی و هدر به اپ‌بار تبدیل می‌شود.
