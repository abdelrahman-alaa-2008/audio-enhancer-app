# نقاء التلاوة 🕌 — استوديو تحسين صوت القراء

تطبيق (ويب + أندرويد APK) لتحسين صوت تلاوة القرآن الكريم: ١٤ نمط تلاوة، ١٦ مؤثراً صوتياً حياً،
تحسين تلقائي ذكي، تسجيل بالمايك، تصدير MP3 / WAV — كل ذلك **بدون إنترنت**.

## كيف تنزّله على GitHub وتحصل على APK (بدون أي برامج على جهازك)

1. أنشئ مستودعاً جديداً على GitHub (مثلاً `naqaa-tilawa`).
2. ارفع **كل محتويات** هذا المجلد (بما فيها المجلد المخفي `.github`) إلى المستودع.
   - من الموقع: Add file ← Upload files ← اسحب كل الملفات والمجلدات.
   - أو بالأوامر:
     ```bash
     git init && git add . && git commit -m "first commit"
     git branch -M main
     git remote add origin https://github.com/USERNAME/naqaa-tilawa.git
     git push -u origin main
     ```
3. افتح تبويب **Actions** — سيبدأ بناء «Build Android APK» تلقائياً (٥–١٠ دقائق).
4. بعد انتهائه ادخل على التشغيلة ← **Artifacts** ← نزّل `naqaa-tilawa-apk` ← فك الضغط ← ثبّت `naqaa-tilawa.apk` على هاتفك
   (اسمح بـ «التثبيت من مصادر غير معروفة» عند الطلب).
5. لإصدار رسمي في صفحة Releases: أنشئ tag مثل `v2.0.0` وسيُرفق الـ APK تلقائياً.

> الـ APK الناتج «debug» وقابل للتثبيت مباشرة. للنشر على Google Play تحتاج توقيعاً (release) بمفتاح خاص بك.

## نشر الموقع (اختياري)
فعّل Settings ← Pages ← Source: **GitHub Actions**، وسيُنشر مجلد `www` تلقائياً كموقع يعمل أيضاً كتطبيق PWA.

## هيكل المشروع
```
www/                 ← الموقع نفسه (index.html + app.js + lame.min.js + manifest + sw.js + icons)
android/             ← مشروع أندرويد (Capacitor) جاهز
resources/           ← صورة الأيقونة الأصلية source-icon.png
tools/make_icons.py  ← يولّد كل الأيقونات من الصورة الأصلية
capacitor.config.json
.github/workflows/   ← build-apk.yml (بناء الـ APK) و pages.yml (نشر الموقع)
```

## تغيير الأيقونة لاحقاً
استبدل `resources/source-icon.png` ثم شغّل `python3 tools/make_icons.py` (يلزم `pip install pillow`) وارفع التغيير.

## تجربة الموقع على جهازك
```bash
cd www && python3 -m http.server 8080   # ثم افتح http://localhost:8080
```
