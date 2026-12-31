# Ahura Portfolio

سایت تک‌صفحه‌ای شخصی با HTML، CSS و JavaScript خالص. بدون build، بدون وابستگی خارجی، آماده برای GitHub Pages.

## ساختار
```
index.html          ساختار صفحه و تگ‌های SEO
css/style.css       ظاهر (رنگ‌ها در :root)
js/config.js        اطلاعات شما  ← معمولاً فقط همین را ویرایش می‌کنید
js/main.js          نمایش اطلاعات و تعاملات
assets/             عکس، favicon، تصویر اشتراک‌گذاری، فونت‌ها
.nojekyll           غیرفعال کردن Jekyll در GitHub Pages
```

## اجرای محلی
فایل `index.html` را دوبار کلیک کنید. یا با سرور محلی: `python -m http.server 8000` و سپس `http://localhost:8000`.

## انتشار رایگان روی GitHub Pages

### ۱. ساخت ریپازیتوری
در github.com دکمه **+** و سپس **New repository** را بزنید. نام را `ahura-portfolio` بگذارید، **Public** را انتخاب کنید و **Create repository** را بزنید.

### ۲. آپلود فایل‌ها
ZIP را باز کنید. در صفحه ریپازیتوری روی **uploading an existing file** (یا **Add file → Upload files**) بزنید و **محتوای داخل** پوشه `ahura-portfolio` را بکشید و رها کنید (نه خود پوشه را). `index.html` باید در ریشه ریپازیتوری باشد. سپس **Commit changes**.

`.nojekyll` فایل مخفی است. اگر آپلود نشد: **Add file → Create new file**، نام `.nojekyll`، و Commit.

روش جایگزین با Git:
```bash
cd ahura-portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/ahura-portfolio.git
git push -u origin main
```

### ۳. فعال‌سازی Pages
**Settings → Pages** را باز کنید.

### ۴. انتخاب شاخه و پوشه
در **Build and deployment**: گزینه Source را روی **Deploy from a branch**، شاخه را **main** و پوشه را **/(root)** بگذارید و **Save** را بزنید.

### ۵. گرفتن آدرس سایت
بعد از یکی دو دقیقه، همان صفحه آدرس را نشان می‌دهد:
`https://USERNAME.github.io/ahura-portfolio/`

سپس در `index.html` همه `https://USERNAME.github.io/ahura-portfolio/` را با این آدرس جایگزین کنید (canonical و تگ‌های Open Graph).

برای تازه کردن پیش‌نمایش LinkedIn آدرس را در [Post Inspector](https://www.linkedin.com/post-inspector/) وارد کنید.

### ۶. به‌روزرسانی
فایل را در GitHub با آیکون مداد ویرایش و Commit کنید، یا:
```bash
git add .
git commit -m "Update content"
git push
```
بعد از چند دقیقه سایت به‌روز می‌شود. اگر تغییری ندیدید، `Ctrl+F5` بزنید.

## شخصی‌سازی

### ۷. تعویض عکس پروفایل
عکس خود را (عمودی، نسبت ۴:۵، حدود ۸۰۰×۱۰۰۰) به فرمت WebP تبدیل کنید (مثلاً با squoosh.app) و جایگزین `assets/profile.webp` کنید.
برای نام یا فرمت دیگر، `profileImage` را در `js/config.js` تغییر دهید. توجه: GitHub به بزرگی و کوچکی حروف حساس است.

تا وقتی عکس خودتان را نگذاشته‌اید، تصویر جایگزین نمایش داده می‌شود. اگر نام فایل را در config اشتباه بنویسید، سایت به `assets/profile.webp` برمی‌گردد.

### ۸. لینک‌های اجتماعی
در `js/config.js` بخش `socials`. **لینک‌های فعلی نمونه هستند و باید عوض شوند.**
```js
// افزودن
{ id: "youtube", name: "YouTube", username: "@yourname", url: "https://youtube.com/@yourname", enabled: true },
```
- حذف: کل بلوک `{ ... }` را پاک کنید.
- مخفی کردن: `enabled: false`
- آیکون‌های آماده: `github, linkedin, telegram, x, email, youtube, instagram, website`. برای بقیه آیکون عمومی لینک نمایش داده می‌شود.
- آدرس باید با `https://`، `http://`، `mailto:` یا `tel:` شروع شود. لینک نامعتبر نمایش داده نمی‌شود و در Console هشدار می‌دهد.

### ۹. متن معرفی و مهارت‌ها
در `js/config.js`:
| کلید | کاربرد |
|---|---|
| `label`, `headline`, `description` | بخش اول صفحه |
| `about` | درباره من |
| `expertise` | کارت‌ها و مهارت‌ها |
| `availability.enabled` | نشان «Open to opportunities» (پیش‌فرض خاموش) |
| `footer` | متن فوتر و آیکون‌های آن |

عنوان مرورگر، توضیحات SEO و پیش‌نمایش اشتراک‌گذاری در `<head>` فایل `index.html` هستند، چون شبکه‌های اجتماعی JavaScript اجرا نمی‌کنند. متن روی `assets/og-image.png` هم تصویر است؛ برای تغییر، تصویر ۱۲۰۰×۶۳۰ جدید جایگزین کنید.

## فونت‌ها
Inter و Space Grotesk تحت مجوز SIL OFL (فایل‌های مجوز در `assets/fonts/`).
