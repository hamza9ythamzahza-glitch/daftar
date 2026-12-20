import type { ReactNode } from "react";
import { ChevronDown, Download, Monitor, ShieldCheck, Smartphone } from "lucide-react";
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
import { buttonClass } from "@/components/ui/button-class";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section";

function mb(bytes: number) {
  return (bytes / (1024 * 1024)).toFixed(1);
}

function DownloadButton({ f, primary, text }: { f: AppFile; primary?: boolean; text: string }) {
  return (
    <a
      href={f.url}
      download
      className={buttonClass(primary ? "primary" : "secondary", primary ? "md" : "sm", "w-full")}
    >
      <Download className="size-4" aria-hidden />
      {text}
    </a>
  );
}

function Platform({
  icon,
  title,
  meta,
  actions,
  steps,
}: {
  icon: ReactNode;
  title: string;
  meta: string;
  actions: ReactNode;
  steps: ReactNode[];
}) {
  return (
    <Card as="article" className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-terra-soft text-terra">
          {icon}
        </span>
        <div>
          <h3 className="font-display text-lg leading-tight font-semibold">{title}</h3>
          <p className="text-start font-latin text-xs text-subtle" dir="ltr">
            {meta}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2">{actions}</div>
      <ol className="flex list-decimal flex-col gap-1 ps-5 text-sm leading-relaxed text-muted marker:text-subtle">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </Card>
  );
}

function HashRow({ f }: { f: AppFile }) {
  return (
    <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
      <dt className="text-sm text-muted">{f.label}</dt>
      <dd className="font-latin text-xs break-all" dir="ltr">
        <span className="font-semibold">{mb(f.sizeBytes)} MB</span>
        <span className="mt-0.5 flex items-start gap-1 text-muted">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          SHA-256: {f.sha256}
        </span>
      </dd>
    </div>
  );
}

/** "Download the apps" section on the home page (hidden inside the apps). */
export function AppDownload() {
  if (IS_ANDROID_APP) return null;
  return <DownloadSection />;
}

function DownloadSection() {
  return (
    <section id="app" aria-labelledby="app-title" className="flex scroll-mt-24 flex-col gap-5">
      <SectionHeader
        id="app-title"
        eyebrow="بلا إنترنت"
        title="تطبيقات دفتر"
        description="كل الدروس من A1 إلى C2، والبحث، وجداول التصريف داخل التطبيق، وتعمل بلا إنترنت. تقدّمك يُحفظ على جهازك فقط، ولا ينتقل بين الموقع والتطبيقات."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Platform
          icon={<Smartphone className="size-5" aria-hidden />}
          title="أندرويد"
          meta={`v${APP_VERSION} · Android ${MIN_ANDROID}+`}
          actions={<DownloadButton f={APK} primary text="حمّل التطبيق (APK)" />}
          steps={[
            "حمّل الملف من هاتف أندرويد وافتحه.",
            "إن ظهرت «مصادر غير معروفة» فاسمح للمتصفح بالتثبيت من الإعدادات.",
            "اضغط «تثبيت»، وستجد «Daftar» بين تطبيقاتك.",
          ]}
        />
        <Platform
          icon={<Monitor className="size-5" aria-hidden />}
          title="ويندوز"
          meta={`v${DESKTOP_VERSION} · Windows 10/11 x64`}
          actions={
            <>
              <DownloadButton f={WINDOWS_INSTALLER} primary text="حمّل لويندوز (مثبّت)" />
              <DownloadButton f={WINDOWS_PORTABLE} text="نسخة محمولة بلا تثبيت (.exe)" />
            </>
          }
          steps={[
            "شغّل الملف بعد تحميله (ويندوز 10 أو 11، 64 بت).",
            "سيُظهر ويندوز تحذير «SmartScreen» لأن التطبيق غير موقَّع بشهادة مدفوعة. اضغط «مزيد من المعلومات» (More info) ثم «تشغيل على أي حال» (Run anyway).",
            "أكمل التثبيت، وستجد «Daftar» في قائمة ابدأ.",
          ]}
        />
        <Platform
          icon={<Monitor className="size-5" aria-hidden />}
          title="لينكس"
          meta={`v${DESKTOP_VERSION} · Linux x64`}
          actions={<DownloadButton f={LINUX_APPIMAGE} primary text="حمّل لينكس (AppImage)" />}
          steps={[
            <>
              اجعل الملف قابلًا للتشغيل:{" "}
              <code className="mt-1 block w-fit rounded bg-sunken px-1.5 font-latin" dir="ltr">
                chmod +x Daftar-*.AppImage
              </code>
            </>,
            "شغّله بالنقر المزدوج أو من الطرفية. لا يحتاج صلاحيات المدير.",
          ]}
        />
      </div>

      <details className="group rounded-2xl border border-line bg-sheet shadow-xs">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          <ShieldCheck className="size-4 text-success" aria-hidden />
          <span className="flex-1">تحقّق من سلامة الملفات (SHA-256)</span>
          <ChevronDown
            className="size-4 text-muted transition-transform group-open:rotate-180"
            aria-hidden
          />
        </summary>
        <p className="border-t border-line px-4 py-3 text-sm text-muted">
          حمّل التطبيقات من هذه الصفحة فقط. للتأكد من سلامة الملف قارن بصمة SHA-256 بالقيمة المكتوبة
          أدناه.
        </p>
        <dl className="divide-y divide-line border-t border-line">
          <HashRow f={APK} />
          <HashRow f={WINDOWS_INSTALLER} />
          <HashRow f={WINDOWS_PORTABLE} />
          <HashRow f={LINUX_APPIMAGE} />
        </dl>
      </details>
    </section>
  );
}
