import { Download, ShieldCheck, Smartphone } from "lucide-react";
import { APP_RELEASE } from "@/lib/app-release";
import { IS_ANDROID_APP } from "@/lib/app-target";

/** "Download the Android app" section on the home page (hidden inside the app). */
export function AppDownload() {
  if (IS_ANDROID_APP) return null;
  const sizeMb = (APP_RELEASE.sizeBytes / (1024 * 1024)).toFixed(1);
  return (
    <section
      id="app"
      aria-labelledby="app-title"
      className="rounded-2xl border border-line bg-sheet p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <h2 id="app-title" className="flex items-center gap-2 font-display text-2xl font-bold">
            <Smartphone className="size-6 text-terra" aria-hidden />
            تطبيق دفتر لأندرويد
          </h2>
          <p className="mt-2 leading-relaxed text-muted">
            كل الدروس من A1 إلى C2، والبحث، وجداول التصريف داخل التطبيق، وتعمل بلا إنترنت. تقدّمك
            يُحفظ في هاتفك.
          </p>
        </div>
        <a
          href={APP_RELEASE.url}
          download
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-terra px-5 font-semibold text-on-terra hover:brightness-110"
        >
          <Download className="size-5" aria-hidden />
          حمّل التطبيق (APK)
        </a>
      </div>

      <ol className="mt-5 flex list-decimal flex-col gap-1.5 ps-5 leading-relaxed">
        <li>اضغط «حمّل التطبيق» من هاتف أندرويد.</li>
        <li>
          افتح الملف بعد التحميل. إن ظهرت رسالة «مصادر غير معروفة»، اسمح للمتصفح بتثبيت التطبيقات من
          الإعدادات ثم ارجع.
        </li>
        <li>اضغط «تثبيت»، وستجد «Daftar» بين تطبيقاتك.</li>
      </ol>

      <p className="mt-4 text-sm text-muted">
        حمّل التطبيق من هذه الصفحة فقط. التقدّم الذي في الموقع لا ينتقل إلى التطبيق.
      </p>

      <dl className="mt-4 grid gap-x-6 gap-y-1 rounded-xl bg-paper/60 px-4 py-3 text-sm sm:grid-cols-[auto_1fr]">
        <dt className="text-muted">الإصدار</dt>
        <dd className="font-latin" dir="ltr">
          {APP_RELEASE.version} · {sizeMb} MB · Android {APP_RELEASE.minAndroid}+
        </dd>
        <dt className="flex items-center gap-1 text-muted">
          <ShieldCheck className="size-4" aria-hidden />
          SHA-256
        </dt>
        <dd className="font-latin text-xs break-all" dir="ltr">
          {APP_RELEASE.sha256}
        </dd>
      </dl>
    </section>
  );
}
