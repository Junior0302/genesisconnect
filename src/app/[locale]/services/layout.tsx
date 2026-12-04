export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="-ml-[var(--content-start)] w-[calc(100%+var(--content-start))] bg-[#2A1C15] pt-28 md:pt-32">
      {children}
    </div>
  );
}
