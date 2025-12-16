export const Button = ({
  href,
  children,
  icon,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) => {
  const isExternal = href.startsWith("http");

  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#CE0406]/60";
  const styles =
    variant === "primary"
      ? "bg-[#CE0406] text-white hover:bg-[#b50305] shadow-[0_14px_35px_rgba(206,4,6,0.25)]"
      : "bg-white/5 text-white hover:bg-white/10 border border-white/10";

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`${base} ${styles} ${className}`}
      onClick={onClick}
    >
      {children}

      <span aria-hidden className="text-white/90">
        {icon ? <img src={icon} alt="w" /> : null}
      </span>
    </a>
  );
};

type ButtonVariant = "primary" | "ghost";

type ButtonProps = React.PropsWithChildren<{
  href: string;
  icon?: string;
  variant?: ButtonVariant;
  className?: string;
  onClick?: (e: any) => void;
}>;
