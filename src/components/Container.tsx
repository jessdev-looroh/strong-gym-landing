export const Container = ({ children, className = "" }: ContainerProps) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);

type ContainerProps = React.PropsWithChildren<{ className?: string }>;
