export const Card = ({ children, className = "" }: CardProps) => (
    <div
      className={`rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur shadow-[0_0_0_1px_rgba(255,255,255,0.03)] ${className}`}
    >
      {children}
    </div>
  );

type CardProps = React.PropsWithChildren<{ className?: string }>;