# NEXSU — قالب گیمینگ و قطعات کامپیوتر | Gaming & PC Hardware Template

قالب استاتیک راست‌به‌چپ (RTL) فروشگاه گیمینگ و قطعات کامپیوتر با حال‌وهوای آزمایشگاه سخت‌افزار — نسخه **v1.1.0**، بومی تاریک (dark-native)، بدون هیچ ابزار Build.

**نکته‌ی نسخه‌ها:** این قالب دو صفحه‌ی اصلی دارد؛ `index.html` با هیرو سینمایی سه‌بعدی و **۱۲۴+ ویجت** و `index-2.html` در **حالت آرنا** با هیئت دوئل دو تیم (duel hero) که با انتخاب تیم، رنگ کل صفحه عوض می‌شود. صفحه‌ی `showcase.html` یک تور سه‌بعدی اسکرول‌محور است: درب لپ‌تاپ باز می‌شود، فن‌ها می‌چرخند و نمای انفجاری قطعات (exploded view) با پیمایش صفحه اجرا می‌شود.

---

## معماری قالب | Design System

- **توکن‌ها | Tokens:** همه‌ی رنگ‌ها، شعاع‌ها، سایه‌ها و فونت‌ها در `:root` به‌صورت متغیر CSS تعریف شده‌اند (`--volt`, `--bg`, `--surface`, `--r-lg`, `--shadow-volt` و...). رنگ تاکیدی اصلی قالب `--volt` (سبز نئونی `#c8ff2e`) است.
- **تم تاریک/روشن | Dark & Light themes:** تم تاریک پیش‌فرض و بومی است؛ تم روشن با `[data-theme="light"]` بازنویسی می‌شود. انتخاب کاربر در localStorage با کلید `nx-theme` ذخیره می‌گردد.
- **پنج رنگ تاکیدی | 5 accent colors:** volt، magenta، cyan، amber و red؛ با `data-accent` روی `<html>` اعمال و در `nx-accent` ذخیره می‌شوند. رنگ روشن (light theme) نسخه‌ی تیره‌ترِ همان رنگ‌ها را دارد.
- **فونت‌ها | Fonts:** وزیرمتن (Vazirmatn) برای متن فارسی و Rajdhani برای اعداد، برند و تیترهای نمایشی (`--font` / `--font-display`).
- **پیشوند کلاس | Class prefix:** همه‌ی کلاس‌ها با `nx-` شروع می‌شوند (بیش از ۲۹۰ کلاس یکتا در `style.css`)؛ کلاس‌های ویژه‌ی آرنا با `ar-` و صحنه سه‌بعدی با `sc-`.
- **بدون ابزار Build | No build tools:** HTML/CSS/JS خالص، بدون npm، بدون باندلر و بدون وابستگی خارجی. آیکون‌ها به‌صورت اسپرایت SVG درون‌خطی (`<symbol id="i-...">`) در ابتدای هر صفحه تعریف شده‌اند.
- **فارسی‌سازی اعداد:** توابع داخلی `fa()` و `money()` همه‌ی اعداد و قیمت‌ها را به ارقام و جداکننده‌های فارسی تبدیل می‌کنند.

---

## صفحات | Pages

قالب شامل **۴۴ فایل HTML** است:

| فایل | توضیح فارسی | English Note |
|---|---|---|
| index.html | صفحه اصلی — هیرو سینمایی 3D با ۷۰+ ویجت (شامل آزمایشگاه FPS، مونتاژگر سیستم و مقایسه Ray Tracing) | Main storefront home, cinematic 3D hero, 70+ widgets |
| index-2.html | صفحه اصلی حالت آرنا — هیئت دوئل دو تیم، نبرد بنچمارک، جدول امتیازات و دروپ‌های زنده | Arena-style home with duel hero, benchmark war, leaderboard |
| showcase.html | تور سه‌بعدی اسکرول‌محور لپ‌تاپ Phantom X16 — درب لپ‌تاپ باز می‌شود، فن‌ها می‌چرخند، نمای انفجاری قطعات و تعویض رنگ بدنه | Scroll-driven 3D showcase: opening lid, spinning fans, exploded view |
| category.html | آرشیو محصولات با فیلتر، مرتب‌سازی و گرید | Product archive with filters and grid |
| product.html | صفحه محصول کامل — گالری با لایت‌باکس، فروشندگان، مشخصات و نظرات | Full product page with gallery, sellers and reviews |
| product-2.html | صفحه محصول — چیدمان دوم با تب‌های مشخصات | Product page, layout v2 with spec tabs |
| product-3.html | صفحه محصول — چیدمان سوم با بنچمارک و مقایسه | Product page, layout v3 with benchmark blocks |
| amazing.html | پیشنهادهای شگفت‌انگیز — فلش‌سیل با شمارش معکوس | Flash deals / amazing offers with countdown |
| cart.html | سبد خرید با کد تخفیف و جمع‌بندی | Cart page with coupon code |
| checkout.html | تسویه حساب چند مرحله‌ای — ارسال، زمان‌بندی و پرداخت | Multi-step checkout |
| invoice.html | فاکتور سفارش با استایل چاپ | Printable invoice |
| order-tracking.html | پیگیری سفارش با تایم‌لاین وضعیت | Order tracking timeline |
| payment-success.html | رسید پرداخت موفق | Payment success receipt |
| payment-failed.html | صفحه پرداخت ناموفق و تلاش مجدد | Payment failure and retry |
| seller.html | صفحه فروشنده رسمی / شعبه مرکزی | Seller / branch page |
| about.html | درباره ما — روایت برند و تیم | About us / brand story |
| contact.html | تماس با ما — فرم، شعبه‌ها و پشتیبانی | Contact page with form |
| faq.html | سوالات پرتکرار با آکاردئون دسته‌بندی‌شده | FAQ with grouped accordions |
| blog.html | مجله نکسو — ریل سردبیر، گرید مطالب، ویدیو و سایدبار | Magazine listing with editor rail and sidebar |
| blog-2.html | خبرنامه فناوری — پادکست، گرید ماسونری و بخش‌های موضوعی | Tech digest with podcast band and masonry grid |
| article.html | مقاله راهنمای خرید — فهرست مطالب چسبان، جدول مشخصات و کارت‌های پیشنهاد محصول | Article with sticky TOC and product suggestion cards |
| article-2.html | مقاله آموزش قدم‌به‌قدم — چک‌لیست ابزار، نوار پیشرفت مطالعه و گام‌های شماره‌دار | Step-by-step tutorial with progress bar |
| auth.html | ورود و ثبت‌نام با کد تأیید پیامکی (OTP) | Login / sign-up with OTP |
| profile.html | داشبورد پنل کاربری با سایدبار منو | User dashboard |
| profile-info.html | اطلاعات حساب کاربری | Account info |
| profile-orders.html | سفارش‌های من | My orders |
| profile-order-detail.html | جزئیات سفارش با اقلام و وضعیت | Order detail |
| profile-favorites.html | علاقه‌مندی‌های من | Favorites / wishlist |
| profile-addresses.html | نشانی‌های من با مدیریت آدرس | Address book |
| profile-wallet.html | کیف پول و تراکنش‌ها | Wallet and transactions |
| profile-comments.html | دیدگاه‌ها و پرسش‌های من | My comments and questions |
| profile-notifications.html | اعلان‌ها | Notifications |
| profile-tickets.html | تیکت‌های پشتیبانی | Support tickets |
| profile-ticket-detail.html | گفتگوی تیکت با حباب‌های پیام | Ticket conversation thread |
| profile-ticket-new.html | ثبت تیکت جدید | New support ticket |
| terms.html | قوانین و مقررات | Terms of service |
| privacy.html | حریم خصوصی | Privacy policy |
| returns.html | رویه بازگشت کالا | Returns policy |
| 404.html | صفحه خطای ۴۰۴ با گلیچ | 404 not found |
| 403.html | صفحه خطای ۴۰۳ دسترسی مسدود | 403 forbidden |
| 500.html | صفحه خطای ۵۰۰ سرور | 500 server error |
| 503.html | صفحه خطای ۵۰۳ حالت آپدیت | 503 maintenance mode |

فایل‌های جانبی: `robots.txt` و `sitemap.xml` برای موتورهای جستجو؛ مستندات در پوشه‌ی `docs/`.

---

## شروع سریع | Quick Start

1. فایل ZIP قالب را از حالت فشرده خارج کنید (unzip).
2. `index.html` را مستقیم در مرورگر باز کنید، یا پوشه را با هر سرور استاتیک اجرا کنید:

```bash
# هر یک از این گزینه‌ها کافی است
python3 -m http.server 8000
npx serve .
php -S localhost:8000
```

3. آدرس `http://localhost:8000` را باز کنید.

**همه‌ی مسیرها نسبی هستند** (assets/، assets/img/، assets/css/)؛ بنابراین قالب در زیرپوشه‌ی هر هاست یا پیش‌نمایش استاتیک بدون تغییر مسیرها کار می‌کند. برای اتصال به بک‌اند واقعی، فقط مقاصد فرم‌ها و `data-add-cart` را جایگزین کنید.

---

## شخصی‌سازی | Customization

- **رنگ تاکیدی:** با پاپ‌آپ «رنگ‌بندی نئون» در هدر (دکمه پالت) یکی از پنج رنگ را انتخاب کنید؛ مقدار `data-accent` روی تگ `<html>` اعمال و در localStorage (`nx-accent`) ذخیره می‌شود. چیپ‌های انتخاب با کلاس `.nx-accent-dot` و اتریبیوت `data-accent-dot="volt|magenta|cyan|amber|red"` ساخته می‌شوند.
- **تم تاریک/روشن:** با دکمه ماه/خورشید در هدر (`data-theme-toggle`)؛ تم روشن با `[data-theme="light"]` در `style.css` تعریف شده است.
- **رنگ‌های برند:** برای تغییر دائمی رنگ‌ها، متغیرهای `:root` را در ابتدای `assets/css/style.css` ویرایش کنید (`--volt`, `--volt-strong`, `--volt-dim` و رنگ‌های `--magenta`, `--cyan`, `--amber`, `--red`). مقادیر معادل JS در آبجکت `ACCENTS` در `assets/js/main.js` همگام نگه داشته شود.
- **ارتفاع مگا‌منو:** ارتفاع پنل مگا‌منو در کلاس `.nx-mega{height:410px}` تنظیم می‌شود؛ اگر گروه‌ها را بیشتر کردید، همین مقدار را افزایش دهید.
- **تصاویر:** همه‌ی تصاویر در `assets/img/` هستند؛ کافی است فایل هم‌نام را جایگزین کنید (لوگو: `logo.png`، هیرو: `hero-rig.jpg` و...). ویژگی `onerror` روی لوگو جلوی تصویر شکسته را می‌گیرد.
- **متن نوار خبری:** پیام‌های تیکر داخل بلوک `[NX-004] Ticker` در `index.html` (و `[NX2-005]` در index-2) به‌صورت `<span>` هستند؛ متن را عوض کنید، تعداد را افزایش دهید — مارکی خودکار تکرار می‌شود.
- **شمارش معکوس فلش‌سیل:** مقدار `data-countdown="2025-12-31T20:00:00"` را به تاریخ هدف خود تغییر دهید.
- **فونت‌ها:** مسیر فونت وزیرمتن و Rajdhani در ابتدای `style.css` با `@font-face` تعریف شده است؛ فایل‌های خود را با همین نام‌ها جایگزین کنید.

---

## ویژگی‌ها | Features

- **اسلایدرهای درگ‌شونده:** ماوس + لمس با سرکوب کلیک پس از درگ (اگر بیش از ۶ پیکسل جابجا شده باشد، کلیک روی کارت‌ها بی‌اثر می‌شود تا لینک ناخواسته باز نشود).
- **مگا‌منوی hover-intent:** باز شدن با تأخیر منطقی هنگام هاور، بسته شدن نرم هنگام خروج؛ سازگار با RTL.
- **جستجوی باتوم‌شیتی:** در دسکتاپ اورلی تمام‌صفحه و در موبایل از پایین به شکل شیت بالا می‌آید؛ تاریخچه جستجو در localStorage می‌ماند و با کلید `/` باز می‌شود.
- **کشوی سبد خرید با localStorage:** افزودن با `data-add-cart`، استپر تعداد، بج تعداد و مجموع فارسی؛ سبد بین صفحات ماندگار است.
- **گالری با لایت‌باکس:** تعویض تصویر با بندانگشت‌ها، ناوبری کلید جهت‌دار و شمارنده عکس.
- **مودال دیدگاه با دو فرم:** سوییچ بین «نقد و بررسی» و «پرسش فنی» با `data-comment-form-toggle`.
- **تب‌های لنگردار:** کلیک روی تب به بخش مقصد با اسکرول نرم و جبران ارتفاع هدر می‌رود.
- **آزمایشگاه FPS:** انتخاب GPU و کیفیت با کشوی فریم و به‌روزرسانی زنده‌ی شش بازی.
- **مونتاژگر سیستم (PC Builder):** سه گام انتخاب قطعه با جمع کل زنده و ثبت سفارش ریگ سفارشی.
- **مقایسه Ray Tracing:** اسلایدر کشویی RT ON/OFF با دستگیره‌ی درگ ماوس و لمس.
- **جدول امتیازات (Leaderboard):** جدول پنج گیمر برتر در حالت آرنا.
- **توست‌های زنده:** اعلان‌های خرید واقعی‌نما هر ۹ ثانیه + توست سیستم سه‌حالته.
- **ناوبری پایین موبایل اپ‌مانند:** نوار شش‌تایی با CTA برجسته و بج سبد.
- **سئو | SEO:** تگ‌های عنوان/توضیح/OG/Twitter اختصاصی در هر صفحه + JSON-LD (Product, Article و...) در ۲۷ صفحه.
- **کاملاً واکنش‌گرا | Responsive:** موبایل، تبلت و دسکتاپ با نقاط شکست منطقی و کلاس‌های کمکی `.nx-hide-m`.
- **دسترسی‌پذیری:** لینک پرش، `aria-label` و `role` روی ناوبری‌ها و دیالوگ‌ها، حالت فوکوس واضح.

---

## ساختار پوشه‌ها | Folder Structure

```
nexsu/
├── index.html                  # صفحه اصلی — هیرو سینمایی، ۷۰+ ویجت
├── index-2.html                # صفحه اصلی حالت آرنا — هیئت دوئل
├── showcase.html               # تور سه‌بعدی اسکرول‌محور لپ‌تاپ
├── category.html / product*.html / amazing.html / cart.html
├── checkout.html / invoice.html / order-tracking.html
├── payment-success.html / payment-failed.html / seller.html
├── about.html / contact.html / faq.html
├── blog.html / blog-2.html / article.html / article-2.html
├── auth.html / profile*.html   # پنل کاربری (۱۲ صفحه)
├── terms.html / privacy.html / returns.html
├── 403.html / 404.html / 500.html / 503.html
├── assets/
│   ├── css/
│   │   ├── style.css           # سیستم طراحی کامل (حدود ۹۱۰ خط، ۲۹۰+ کلاس nx-)
│   │   └── showcase.css        # استایل صحنه سه‌بعدی showcase
│   ├── js/
│   │   ├── main.js             # همه‌ی تعاملات سراسری (حدود ۶۷۰ خط)
│   │   └── showcase.js         # موتور اسکرول صحنه سه‌بعدی
│   └── img/
│       ├── logo.png
│       ├── hero-rig.jpg        # تصویر هیرو و کارت سیستم‌ها
│       ├── gpu.jpg / gpu2.jpg / cpu.jpg / monitor.jpg
│       ├── laptop.jpg / screen.jpg / peripherals.jpg / esports.jpg
│       └── blog-1.jpg / blog-2.jpg / blog-3.jpg
├── docs/
│   ├── WIDGETS.md              # فهرست کامل ویجت‌ها با برچسب‌های [NX-xxx]
│   └── README.md               # همین مستند
├── robots.txt
└── sitemap.xml
```

---

## سازگاری | Compatibility

- **مرورگرهای مدرن:** کروم، فایرفاکس، اج و سافاری نسخه‌های اخیر؛ از CSS Grid، متغیرهای CSS و IntersectionObserver استفاده می‌شود.
- **حالت کاهش انیمیشن:** قانون `@media (prefers-reduced-motion: reduce)` در `style.css` انیمیشن‌ها را برای کاربران حساس به حرکت غیرفعال می‌کند.
- **استایل چاپ:** فاکتور (`invoice.html`) با `@media print` به نسخه‌ی سفید و بدون عناصر زائد (`class="nx-no-print"`) تبدیل می‌شود.
- **بدون وابستگی شبکه‌ای:** به‌جز فونت‌ها، هیچ CDN یا کتابخانه‌ی خارجی لازم نیست؛ قالب کامل آفلاین کار می‌کند.
- **ذخیره‌سازی محلی:** در حالت `file://` بخشی از localStorage مرورگرها محدود است؛ برای تجربه‌ی کامل (سبد و تاریخچه جستجو) از سرور استاتیک استفاده کنید.

---

## مجوز و اعتبارها | License & Credits

- **مجوز:** [متن مجوز را اینجا وارد کنید — مثلاً استفاده تجاری فقط برای خریدار / License placeholder].
- **فونت وزیرمتن (Vazirmatn):** پروژه‌ی متن‌باز صابر راستی‌کردار — `rastikerdar/vazirmatn` (OFL).
- **فونت Rajdhani:** طراحی Indian Type Foundry — Google Fonts (OFL) برای اعداد و تیترهای نمایشی.
- **آیکون‌ها:** مجموعه آیکون‌های خطی به سبک Lucide که به‌صورت دستی و درون‌خطی (SVG sprite با `<symbol>`) در خود قالب ترسیم شده‌اند؛ بدون وابستگی به کتابخانه‌ی بیرونی.
- **تصاویر:** تصاویر نمونه در `assets/img/` صرفاً برای پیش‌نمایش قالب هستند و باید با محتوای واقعی فروشگاه شما جایگزین شوند.
- **مستندات:** فهرست کامل ویجت‌ها و برچسب‌های هر صفحه در `docs/WIDGETS.md` آمده است.

---

## تازه‌های نسخه v1.1.0

- **هدر دو‌ردیفه‌ی جدید:** ردیف اول (لوگو، جستجو، اکشن‌ها) و ردیف دوم «نوار منو» تمام‌عرض با آندلاین نئونی، لینک «همه دسته‌بندی‌ها»، شگفت‌انگیز نارنجی، خط مو و اسکرول فشرده‌شونده (compact on scroll). در موبایل نوار منو مخفی و هدر به اپ‌بار مینیمال تبدیل می‌شود.
- **منوی موبایل اپ‌مانند:** پنل `nxMobileNav` به باتوم‌شیت تمام‌عرض با لیست آیکون‌دار، چیپ‌های دسترسی، سوییچ تم و رنگ تبدیل شد.
- **ناوبری پایین موبایل سراسری شد:** حالا همه‌ی ۴۴ صفحه اپ‌مانند هستند و نوار پایین هنگام باز بودن اورلی‌ها مخفی می‌شود.
- **رفع باگ‌های موبایل:** حذف کامل اسکرول افقی (`overflow-x: clip`)، عدم تداخل `nx-live-toast` با منوی پایین (در ≤۱۰۲۴px مخفی می‌شود).
- **۸ ویجت تازه در صفحه اصلی:** هوش ساختمان (NX-100)، جعبه شانس (NX-101)، نبض قیمت با نمودار SVG (NX-102)، آزمایشگاه VRAM (NX-103)، پاس فصل XP (NX-104)، شمارش معکوس دراپ با کارت‌های فلپ (NX-105)، استریمرهای زنده (NX-106) و استعلام گارانتی (NX-107).
- **دو صفحه‌ی تازه:** `categories.html` (هاب همه دسته‌ها با کارت‌های سه‌بعدی) و `category-sub.html` (زیردسته‌ها + گرید محصول پویا با hash routing مثل `#gpu`، `#laptop`).
