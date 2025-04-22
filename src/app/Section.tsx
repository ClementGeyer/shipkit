export function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`section-padding section-margin ${className}`}>
      {children}
    </section>
  );
}
