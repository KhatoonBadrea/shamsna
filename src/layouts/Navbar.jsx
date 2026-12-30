
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import logo from "../assets/logo.svg";
import Button from "../components/ui/Button";

const navLinks = [
  { label: "الرئيسية", path: "/", end: true },
  { label: "الحاسبة", path: "/calculator" },
  { label: "الشركات والباقات", path: "/companies" },
  { label: "الصيانة", path: "/maintenance" },
  { label: "حساباتي", path: "/saved" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky z-1000 top-0 z-50 w-full border-b border-[#183B35]/10 bg-[#F8F8F2]/95 backdrop-blur-md">
      <div className="site-container">
        <nav
          className="flex min-h-[76px] items-center justify-between gap-4 md:min-h-[88px]"
          aria-label="التنقل الرئيسي"
        >
          {/* Logo */}
          <NavLink
            to="/"
            className="shrink-0"
            aria-label="شمسنا - الرئيسية"
          >
            <img
              src={logo}
              alt="شمسنا"
              className="block h-auto max-h-[54px] w-[116px] object-contain sm:w-[130px] md:w-[145px]"
            />
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 min-[851px]:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                className={({ isActive }) =>
                  `group relative whitespace-nowrap rounded-lg px-3 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-[#EDF2E9] hover:text-[#183B35] ${
                    isActive
                      ? "text-[#183B35]"
                      : "text-[#52645E]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute bottom-1 right-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#D9AA3E] transition-all duration-200 ${
                        isActive
                          ? "w-5"
                          : "w-0 group-hover:w-5"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 min-[851px]:block">
            <Button to="/calculator" variant="primary" size="sm">
              احسب منظومتك
              <span aria-hidden="true">←</span>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="relative z-[60] flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] rounded-xl border border-[#DCE6DC] bg-[#EDF2E9] transition-colors hover:bg-[#DCEBE2] min-[851px]:hidden"
          >
            <span
              className={`h-[2px] w-5 rounded-full bg-[#183B35] transition-all duration-200 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-5 rounded-full bg-[#183B35] transition-all duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[2px] w-5 rounded-full bg-[#183B35] transition-all duration-200 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </div>

      {/* Mobile Overlay */}
      <button
        type="button"
        aria-label="إغلاق القائمة"
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-x-0 bottom-0 top-[76px] z-40 bg-[#112520]/30 transition-opacity duration-200 min-[851px]:hidden md:top-[88px] ${
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-76px)] overflow-y-auto border-b border-[#E3E9DF] bg-[#F8F8F2] shadow-xl shadow-[#183B35]/10 transition-all duration-200 md:max-h-[calc(100dvh-88px)] min-[851px]:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="site-container py-6">
          <div className="mb-4 flex items-center gap-3 text-xs font-bold text-[#89978E]">
            القائمة الرئيسية
            <span className="h-[2px] w-6 rounded-full bg-[#D9AA3E]" />
          </div>

          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                className={({ isActive }) =>
                  `flex min-h-[56px] items-center gap-4 border-b border-[#E9EDE5] px-2 text-sm font-semibold transition-colors hover:bg-[#EDF2E9] ${
                    isActive
                      ? "bg-[#EDF2E9] text-[#183B35]"
                      : "text-[#52645E]"
                  }`
                }
              >
                <span className="text-[11px] font-bold text-[#C4932D]" dir="ltr">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{link.label}</span>

                <span className="mr-auto text-lg text-[#A3AFA5]">
                  ‹
                </span>
              </NavLink>
            ))}
          </div>

          <Button to="/calculator" variant="primary" className="mt-5 w-full">
            ابدأ حساب منظومتك
            <span aria-hidden="true">←</span>
          </Button>

          <p className="mt-5 text-center text-xs text-[#89978E]">
            طاقة أنسب لحياتك، بخطوة أوضح.
          </p>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
