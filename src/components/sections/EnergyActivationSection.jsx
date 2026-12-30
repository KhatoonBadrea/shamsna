import { Link } from "react-router";
import EnergyWaves from "./EnergyWaves";

export default function EnergyActivationSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="cta-title"
      className="overflow-x-clip bg-[#F8F8F2] py-14 lg:py-20"
    >
      <div className="site-container">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* المحتوى أولاً: يميناً على الشاشات الكبيرة وفوق الصورة على الموبايل */}
          <div className="min-w-0 text-center md:text-start">
            <h2
              id="cta-title"
              className="mt-5 text-3xl font-extrabold leading-[1.6] text-[#263746] sm:text-4xl sm:leading-[1.6] lg:text-5xl lg:leading-[1.5]"
            >
              <span className="block">جاهز تختار طاقتك</span>
              <span dir="rtl" className="block !text-start">
                <span className="relative inline-block text-[#00AB66]">
                  بذكاء؟
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-1.5 -rotate-2 rounded-full bg-[#F4C95D]"
                  />
                </span>
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-base leading-8 text-[#263746]/85 md:mx-0 lg:text-lg lg:leading-9">
              خلّي البداية من احتياجك، واكتشف التكوين الأنسب لاستهلاكك وميزانيتك
              من خلال حاسبة شمسنا.
            </p>
            {/* استبدل هذا الرابط بمكوّن Button.jsx الخاص بمشروعك */}
            <Link
              to="/calculator"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F4C95D] px-8 py-3 font-extrabold text-[#263746] transition-colors hover:bg-[#E9B93F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#263746]"
            >
              ابدأ حساب منظومتك <span aria-hidden="true">←</span>
            </Link>
            <p className="mt-3 text-sm text-[#263746]/70">ابدأ بخطوة بسيطة</p>
          </div>

          <EnergyWaves className="mx-auto max-w-xs min-w-0 sm:max-w-sm lg:max-w-lg [mask-image:radial-gradient(closest-side,black_70%,transparent)]" />
        </div>
      </div>
    </section>
  );
}
