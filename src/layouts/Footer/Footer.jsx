import { Link } from "react-router";
import FooterBackground from "./FooterBackground";

// أضف المسارين الباقيين من App Router بأسمائهما الفعلية
const LINKS = [
  { to: "/", label: "الرئيسية" },
  { to: "/calculator", label: "حاسبة الطاقة" },
  { to: "/companies", label: "الشركات والباقات" },
];

export default function Footer() {
  return (
    <footer dir="rtl" className="relative isolate overflow-hidden bg-[#02183E] text-[#F8F8F2]">
      <FooterBackground />
      <div className="site-container pb-64 pt-12 sm:pb-56 lg:pb-64 lg:pt-16">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr] md:gap-16">
          <div>
            {/* استبدل النص بشعار المشروع */}
            <Link to="/" className="text-3xl font-extrabold">شمس<span className="text-[#F4C95D]">نا</span></Link>
            <p className="mt-3 max-w-md leading-8 text-[#F8F8F2]/85">منصة تساعدك على معرفة احتياجك من الكهرباء، وفهم خياراتك، واختيار منظومة شمسية مناسبة.</p>
          </div>
          <nav aria-label="روابط الموقع">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
              {LINKS.map(({ to, label }) => (
                <li key={to}><Link to={to} className="inline-block py-2 transition-colors hover:text-[#F4C95D] focus-visible:outline-2 focus-visible:outline-[#F4C95D]">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-[#F8F8F2]/15 pt-5 text-sm text-[#F8F8F2]/75">© {new Date().getFullYear()} شمسنا. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}