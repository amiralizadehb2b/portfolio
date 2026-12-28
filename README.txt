راهنمای سایت

مشاهده: روی index.html دابل‌کلیک کنید.

تغییر اطلاعات: script.js را با Notepad باز کنید و بخش بالای فایل را ویرایش کنید.
- profile: نام، عنوان، متن‌ها، ایمیل، محل
- socialLinks: لینک‌ها (خالی باشد نمایش داده نمی‌شود)
- skills و projects و education
- experiences و services و teaching و stats: فعلاً خالی‌اند. با اضافه کردن مورد، بخش مربوط خودش ظاهر می‌شود.

عکس پروفایل: فایل را در assets/profile/profile.jpg بگذارید و بنویسید:
    profileImage: "assets/profile/profile.jpg"

رزومه: فایل را در cv/resume.pdf بگذارید و بنویسید:
    resume: "cv/resume.pdf"

تصویر پروژه: فایل را در assets/projects/ بگذارید و مسیرش را در image همان پروژه بنویسید.

بعد از تغییر نام یا عنوان، title و meta و متن‌های ثابت بالای index.html را هم ویرایش کنید
(گوگل و پیش‌نمایش لینک از آن‌ها استفاده می‌کنند).

انتشار: کل پوشه را روی یک Static Hosting مثل GitHub Pages، Netlify یا Cloudflare Pages قرار دهید.

دو زبانه: متن‌های فارسی در lang-fa.js هستند. اگر متنی را در script.js یا صفحه‌ها تغییر دادید،
همان متن انگلیسی و ترجمه‌اش را در lang-fa.js هم تغییر دهید.
برای فرستادن نسخه فارسی، آخر لینک اضافه کنید: ?lang=fa
