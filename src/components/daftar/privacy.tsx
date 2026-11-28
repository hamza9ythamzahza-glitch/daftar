import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

/**
 * Privacy policy (checklist 14). Describes exactly what the code stores.
 * CONTACT is the owner's contact email; no company/legal details are invented here.
 */
const CONTACT_EMAIL = "hamza9ythamzahza@gmail.com";
const CONTACT = (
  <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="font-semibold text-terra underline">
    {CONTACT_EMAIL}
  </a>
);
const UPDATED = "28 نونبر 2026";

function H({ children }: { children: ReactNode }) {
  return <h2 className="mt-8 font-display text-xl font-bold text-terra">{children}</h2>;
}

export function PrivacyView() {
  return (
    <article className="leading-loose">
      <h1 className="font-display text-3xl font-bold">سياسة الخصوصية</h1>
      <p className="mt-1 text-sm text-muted">آخر تحديث: {UPDATED}</p>

      <H>باختصار</H>
      <ul className="mt-2 list-disc ps-6">
        <li>يمكنك استعمال Daftar كاملًا بدون حساب. عندها يبقى تقدّمك على جهازك فقط.</li>
        <li>إذا أنشأت حسابًا، نحفظ بريدك الإلكتروني وتقدّمك في الدروس فقط، لمزامنته بين أجهزتك.</li>
        <li>لا إعلانات، ولا أدوات تتبّع أو إحصاء، ولا نبيع بياناتك أو نشاركها للتسويق.</li>
        <li>يمكنك حذف حسابك وكل بياناته في أي وقت من صفحة «حسابي».</li>
      </ul>

      <H>ما الذي نحفظه؟</H>
      <h3 className="mt-3 font-semibold">بدون حساب</h3>
      <p>
        تقدّمك (الدروس المنجزة والتمارين المؤشَّرة)، وآخر درس فتحته، واختياراتك (الوضع الداكن، إخفاء
        العربية) تُحفظ في ذاكرة المتصفح أو التطبيق على جهازك فقط، ولا تُرسل إلينا.
      </p>
      <h3 className="mt-3 font-semibold">مع حساب</h3>
      <ul className="list-disc ps-6">
        <li>
          <b>بريدك الإلكتروني وكلمة المرور</b>: كلمة المرور لا تُحفظ كما هي، بل بصيغة مشفّرة (hash)
          لدى خدمة الحسابات.
        </li>
        <li>
          <b>تقدّمك</b>: قائمة الدروس والتمارين التي أشّرتها، مع وقت آخر تغيير لكل عنصر.
        </li>
        <li>
          <b>سجلات تقنية</b>: قد تسجّل خدمة الحسابات بيانات تقنية مثل عنوان IP ووقت تسجيل الدخول،
          لحماية الحسابات من محاولات الاختراق.
        </li>
      </ul>
      <h3 className="mt-3 font-semibold">تقارير الأخطاء</h3>
      <p>
        إذا حدث خطأ في التطبيق، قد نحفظ رسالة الخطأ والصفحة التي حدث فيها (ومعرّف حسابك إن كنت
        مسجّلًا)، لإصلاح المشكلة. لا تحتوي هذه التقارير على كلمة المرور ولا على تقدّمك.
      </p>

      <H>أين تُحفظ البيانات؟</H>
      <ul className="mt-2 list-disc ps-6">
        <li>
          الحسابات والتقدّم وتقارير الأخطاء: لدى خدمة Supabase، على خوادم في منطقة eu-west-3 (باريس،
          فرنسا).
        </li>
        <li>الموقع نفسه مستضاف لدى Vercel، الذي يعالج الطلبات لعرض الصفحات.</li>
        <li>
          الخطوط في الموقع تُحمَّل من Google Fonts، فيصل عنوان IP الخاص بك إلى Google عند فتح
          الموقع. تطبيقا الهاتف والحاسوب يستعملان خطوطًا مضمّنة فيهما.
        </li>
      </ul>

      <H>لماذا نستعملها؟</H>
      <p>
        فقط لتشغيل حسابك ومزامنة تقدّمك بين أجهزتك، ولإرسال رسائل الحساب الضرورية (تأكيد التسجيل
        وتغيير كلمة المرور)، ولإصلاح الأخطاء. لا نرسل رسائل تسويقية.
      </p>

      <H>كم من الوقت نحتفظ بها؟</H>
      <p>
        نحتفظ ببيانات حسابك ما دام حسابك موجودًا. عند حذف الحساب تُحذف فورًا من قاعدة البيانات:
        البريد والتقدّم وتقارير الأخطاء المرتبطة بك. قد تبقى نسخ في النسخ الاحتياطية التقنية للخدمة
        مدة محدودة قبل أن تُستبدل.
      </p>

      <H>حقوقك وحذف البيانات</H>
      <p>
        من صفحة{" "}
        <Link to="/account" className="font-semibold text-terra underline">
          حسابي
        </Link>{" "}
        يمكنك تسجيل الخروج أو حذف حسابك نهائيًا. لمسح التقدّم المحفوظ على جهازك، امسح بيانات الموقع
        من المتصفح أو احذف التطبيق. لأي طلب آخر (الاطلاع على بياناتك أو تصحيحها): {CONTACT}.
      </p>

      <H>التواصل</H>
      <p>{CONTACT}</p>

      <hr className="my-10 border-line" />

      <section lang="fr" dir="ltr" className="font-latin text-[0.95rem]">
        <h2 className="font-display text-xl font-bold">Politique de confidentialité (résumé)</h2>
        <ul className="mt-2 list-disc ps-6">
          <li>Sans compte, votre progression reste uniquement sur votre appareil.</li>
          <li>
            Avec un compte, nous stockons votre e-mail (mot de passe haché) et votre progression,
            chez Supabase (région eu-west-3, Paris, France), pour la synchroniser entre vos
            appareils.
          </li>
          <li>
            Des rapports d’erreurs techniques (message, page, identifiant de compte) peuvent être
            enregistrés pour corriger les bugs.
          </li>
          <li>Pas de publicité, pas de traceurs, aucune vente de données.</li>
          <li>E-mails envoyés : uniquement confirmation d’inscription et mot de passe oublié.</li>
          <li>Suppression du compte et des données à tout moment depuis la page « حسابي ».</li>
          <li>Contact : {CONTACT}.</li>
        </ul>
      </section>
    </article>
  );
}
