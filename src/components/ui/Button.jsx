import { Link } from "react-router";

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-2xl transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AB66] disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none";

const VARIANTS = {
  // الزر الرئيسي: أصفر شمسي بنص كحلي، ويغمق قليلاً عند الهوفر
  primary:
    "bg-[#F4C95D] font-extrabold text-[#263746] hover:bg-[#E9B93F] active:bg-[#D9AA3E]",
  // الزر الثانوي: شفاف بإطار ونص فاتح (للخلفيات الغامقة)، وعند الهوفر يتحول لأبيض بنص كحلي
  secondary:
    "border border-[#F8F8F2]/70 font-medium text-[#F8F8F2] hover:border-white hover:bg-white hover:text-[#263746] active:border-white active:bg-white active:text-[#263746]",
};

const SIZES = {
  sm: "min-h-11 px-5 py-2 text-sm",
  md: "min-h-13 px-8 py-3 text-base",
  lg: "min-h-13 px-8 py-3 text-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  to,
  type = "button",
  className = "",
  children,
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
