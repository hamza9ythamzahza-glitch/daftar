import { Download, Monitor, ShieldCheck, Smartphone } from "lucide-react";
import {
  APK,
  APP_VERSION,
  DESKTOP_VERSION,
  LINUX_APPIMAGE,
  MIN_ANDROID,
  WINDOWS_INSTALLER,
  WINDOWS_PORTABLE,
  type AppFile,
} from "@/lib/app-release";
import { IS_ANDROID_APP } from "@/lib/app-target";

function mb(bytes: number) {
  return (bytes / (1024 * 1024)).toFixed(1);
}

function DownloadButton({ f, primary, text }: { f: AppFile; primary?: boolean; text: string }) {
  return (
    <a
      href={f.url}
      download
      className={
        primary
          ? "inline-flex min-h-12 items-center justify-center gap-2 press rounded-2xl bg-terra px-5 font-semibold text-on-terra shadow-[0_8px_20px_-6px_rgb(194_59_34_/_0.6)] hover:brightness-110"
          : "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-line bg-sheet px-4 text-sm font-semibold hover:border-terra hover:text-terra"
      }
    >
      <Download className="size-5" aria-hidden />
      {text}
    </a>
  );
}

function Hash({ f }: { f: AppFile }) {
  return (
    <>
      <dt className="text-muted">{f.label}</dt>
      <dd className="font-latin text-xs break-all" dir="ltr">
        <span className="font-semibold">{mb(f.sizeBytes)} MB</span>
        <br />
        <span className="flex items-start gap-1">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          SHA-256: {f.sha256}
        </span>
      </dd>
    </>
  );
}

/** "Download the apps" section on the home page (hidden inside the apps). */
export function AppDownload() {
  if (IS_ANDROID_APP) return null;
  return <DownloadSection />;
}

function DownloadSection() {
  return (
    <section
      id="app"
      aria-labelledby="app-title"
      className="reveal rounded-[1.25rem] border border-line bg-sheet p-5 shadow-sm sm:p-6"
    >
      <h2 id="app-title" className="font-display text-2xl font-bold">
        تطبيقات دفتر
      </h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted">
        كل الدروس من A1 إلى C2، والبحث، وجداول التصريف داخل التطبيق، وتعمل بلا إنترنت. تقدّمك يُحفظ
        على جهازك فقط، ولا ينتقل بين الموقع والتطبيقات.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-3 rounded-2xl bg-paper/60 p-4">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold">
            <Smartphone className="size-5 text-terra" aria-hidden />
            أندرويد
          </h3>
          <DownloadButton f={APK} primary text="حمّل التطبيق (APK)" />
          <ol className="flex list-decimal flex-col gap-1 ps-5 text-sm leading-relaxed">
            <li>حمّل الملف من هاتف أندرويد وافتحه.</li>
            <li>إن ظهرت «مصادر غير معروفة» فاسمح للمتصفح بالتثبيت من الإعدادات.</li>
            <li>اضغط «تثبيت»، وستجد «Daftar» بين تطبيقاتك.</li>
          </ol>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-paper/60 p-4">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold">
            <Monitor className="size-5 text-terra" aria-hidden />
            ويندوز
          </h3>
          <DownloadButton f={WINDOWS_INSTALLER} primary text="حمّل لويندوز (مثبّت)" />
          <DownloadButton f={WINDOWS_PORTABLE} text="نسخة محمولة بلا تثبيت (.exe)" />
          <ol className="flex list-decimal flex-col gap-1 ps-5 text-sm leading-relaxed">
            <li>شغّل الملف بعد تحميله (ويندوز 10 أو 11، 64 بت).</li>
            <li>
              سيُظهر ويندوز تحذير «SmartScreen» لأن التطبيق غير موقَّع بشهادة مدفوعة. اضغط «مزيد من
              المعلومات» (More info) ثم «تشغيل على أي حال» (Run anyway).
            </li>
            <li>أكمل التثبيت، وستجد «Daftar» في قائمة ابدأ.</li>
          </ol>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-paper/60 p-4">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold">
            <Monitor className="size-5 text-terra" aria-hidden />
            لينكس
          </h3>
          <DownloadButton f={LINUX_APPIMAGE} primary text="حمّل لينكس (AppImage)" />
          <ol className="flex list-decimal flex-col gap-1 ps-5 text-sm leading-relaxed">
            <li>
              اجعل الملف قابلًا للتشغيل:{" "}
              <code className="font-latin" dir="ltr">
                chmod +x Daftar-*.AppImage
              </code>
            </li>
            <li>شغّله بالنقر المزدوج أو من الطرفية. لا يحتاج صلاحيات المدير.</li>
          </ol>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted">
        حمّل التطبيقات من هذه الصفحة فقط. للتأكد من سلامة الملف قارن بصمة SHA-256 بالقيمة المكتوبة
        أدناه.
      </p>

      <dl className="mt-4 grid gap-x-6 gap-y-3 rounded-xl bg-paper/60 px-4 py-3 text-sm sm:grid-cols-[10rem_1fr]">
        <dt className="text-muted">الإصدار</dt>
        <dd className="font-latin" dir="ltr">
          Android {APP_VERSION} · Windows/Linux {DESKTOP_VERSION} · Android {MIN_ANDROID}+ · Windows
          10/11 x64 · Linux x64
        </dd>
        <Hash f={APK} />
        <Hash f={WINDOWS_INSTALLER} />
        <Hash f={WINDOWS_PORTABLE} />
        <Hash f={LINUX_APPIMAGE} />
      </dl>
    </section>
  );
}
