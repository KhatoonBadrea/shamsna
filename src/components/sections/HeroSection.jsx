import heroImage from "../../assets/images/hero.png";
import Button from "../ui/Button";

export default function HeroSection() {
  return (
    <section dir="rtl" aria-labelledby="hero-title" className="relative isolate flex min-h-[46rem] overflow-hidden bg-[#263746] sm:min-h-[48rem] lg:min-h-[40rem] lg:items-center xl:min-h-[44rem]">
      <img
        src={heroImage}
        alt="بيوت حجرية في السويداء يركّب فنيون على أسطحها ألواحاً شمسية"
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[18%_bottom] lg:object-left-bottom"
      />
      {/* طبقة التباين: من الأعلى على الموبايل، ومن الزاوية السفلية اليمنى للهيرو على الشاشات الكبيرة */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-[#263746] from-25% via-[#263746]/80 via-55% to-transparent to-80% lg:bg-[radial-gradient(ellipse_90%_135%_at_100%_100%,#26374696_0%,#263746a8_48%,rgb(38_55_70_/_32%)_68%,rgb(38_55_70_/_0%)_84%,transparent_100%)]" />

      <div className="site-container w-full py-12 lg:py-16">
        {/* في RTL يبدأ المحتوى من اليمين تلقائياً */}
        <div className="max-w-xl lg:max-w-md xl:max-w-xl">
          <h1 id="hero-title" className="text-[1.75rem] font-extrabold leading-[1.5] text-[#F8F8F2] min-[375px]:text-[2rem] sm:text-5xl sm:leading-[1.45] lg:text-[2.25rem] xl:text-5xl">
            <span className="block">من <span className="text-[#F4C95D]">شمس السويداء...</span></span>
            <span className="block">لمنظومة تناسب احتياجك.</span>
          </h1>

          <p className="mt-4 border-s-4 border-[#00AB66] ps-4 text-base leading-8 text-[#F8F8F2] sm:text-lg sm:leading-9">
            احسب استهلاكك، اكتشف خيارات الطاقة الشمسية المناسبة لبيتك، وقارن بين المنظومات والشركات بكل وضوح.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button to="/calculator" variant="primary" size="lg">
              احسب منظومتك
            </Button>
            <Button to="/companies" variant="secondary">
              اكتشف الشركات
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}