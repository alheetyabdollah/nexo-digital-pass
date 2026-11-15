import Link from "next/link";
import { FaApple } from "react-icons/fa";

const steps = [
  {
    title: "١. افتح خيار إنشاء حساب آبل",
    text: "من الشاشة الرئيسية افتح «الإعدادات» واضغط «حساب آبل» أو «تسجيل الدخول إلى الـ iPhone» بأعلى الشاشة. إذا ظهر «تسجيل الدخول يدويًا»، اضغط عليه. بعدها اختَر خيار إنشاء حساب جديد، واضغط «إنشاء حساب آبل مجاني» إذا ظهر لك.",
    screen: "الإعدادات ← حساب آبل",
  },
  {
    title: "٢. اختَر عنوان بريد iCloud مجاني",
    text: "اكتب اسمك وتاريخ ميلادك واضغط «متابعة». من تظهر شاشة البريد الإلكتروني، اضغط «ليس لديك عنوان بريد إلكتروني؟» واختَر الحصول على بريد iCloud مجاني. اكتب الاسم اللي تريده لبريدك. إذا الاسم مستخدم، جرّب اسمًا ثانيًا. مثلًا، إذا اخترت ali.example يصير عنوانك ali.example@icloud.com.",
    screen: "ليس لديك عنوان بريد إلكتروني؟",
  },
  {
    title: "٣. عيّن كلمة مرور وكمّل إنشاء الحساب",
    text: "عيّن كلمة مرور لحساب آبل. من يطلب منك الآيفون رقم هاتف، اكتب رقمك الشخصي اللي تگدر تستلم عليه رسائل. إذا وصلك رمز تحقق، اكتبه على شاشة آبل وكمّل التعليمات. خلي الرقم بحوزتك لأن ممكن تحتاجه للدخول أو لاسترجاع حسابك.",
    screen: "example@icloud.com",
  },
];

export const metadata = {
  title: "إنشاء حساب iCloud | NEXO Digital Pass",
};

export default async function AppleGuidePage({
  searchParams,
}: {
  searchParams: Promise<{ card?: string | string[] }>;
}) {
  const { card } = await searchParams;
  const cardQuery = typeof card === "string" && card.trim()
    ? `?card=${encodeURIComponent(card.trim())}`
    : "";

  return (
    <main className="min-h-screen bg-[#0c0c0e] px-4 pb-28 pt-6 text-white">
      <div className="mx-auto max-w-3xl">
        <Link href={`/vault${cardQuery}`} className="inline-flex min-h-11 items-center text-sm text-orange-300 underline-offset-4 hover:underline">
          الرجوع للخزنة
        </Link>

        <header className="mt-3 overflow-hidden rounded-[2rem] border border-orange-400/25 bg-gradient-to-bl from-[#3a210f] via-[#1c1714] to-[#111113] p-6 sm:p-10">
          <div className="grid size-14 place-items-center rounded-2xl bg-orange-400 text-black">
            <FaApple size={32} aria-hidden />
          </div>
          <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
            أنشئ حسابك بنفسك<br />ببريد <bdi>iCloud</bdi>
          </h1>
          <p className="mt-4 max-w-lg leading-8 text-zinc-300">
            إذا خلّصت إعداد الآيفون ووصلت للشاشة الرئيسية، تگدر تنشئ حساب آبل من الإعدادات ببريد مجاني ينتهي بـ <bdi>@icloud.com</bdi>، وبعدها تحفظه بخزنة نيكسو.
          </p>
        </header>

        <section className="mt-8" aria-labelledby="apple-steps">
          <h2 className="text-xl font-black" id="apple-steps">خطوات إنشاء الحساب</h2>
          <ol className="mt-4 space-y-3">
            {steps.map((step) => (
              <li key={step.title} className="grid gap-4 rounded-3xl border border-white/10 bg-[#17171a] p-4 sm:grid-cols-[1fr_14rem] sm:items-center sm:p-5">
                <div className="flex items-start gap-3">
                  <div>
                    <h3 className="font-bold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-zinc-300">{step.text}</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0e0e10] px-3 py-3 text-center">
                  <span className="mx-auto mb-3 block h-1 w-9 rounded-full bg-zinc-600" aria-hidden />
                  <bdi className="block rounded-xl bg-[#202938] px-2 py-2 text-sm font-semibold text-blue-200">{step.screen}</bdi>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-7 text-zinc-300">
            إذا خلّصت إعداد الآيفون ووصلت للشاشة الرئيسية، تگدر تنشئ حساب آبل من الإعدادات ببريد مجاني ينتهي بـ <bdi>@icloud.com</bdi>، وبعدها تحفظه بخزنة نيكسو.
          </p>
        </section>

        <section className="mt-5 rounded-[2rem] border border-orange-400/25 bg-[#1e1813] p-6 sm:p-8">
          <h2 className="text-xl font-black">حسابك جاهز؟ احفظه بخزنتك</h2>
          <p className="mt-2 leading-8 text-zinc-300">
            اضغط «احفظ حسابك بخزنة نيكسو». بخانة البريد، اكتب عنوانك كامل ويّا <bdi>@icloud.com</bdi>. بخانة كلمة المرور، اكتب كلمة المرور اللي اخترتها لحساب آبل بالخطوة الثالثة، وبعدها اضغط «حفظ».
          </p>
          <Link href={cardQuery ? `/apple${cardQuery}` : "/vault"} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-orange-400 px-5 py-3 text-center font-black text-black transition hover:bg-orange-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300 sm:w-auto">
            {cardQuery ? "احفظ حسابك بخزنة نيكسو" : "افتح خزنة نيكسو"}
          </Link>
        </section>
      </div>
    </main>
  );
}
