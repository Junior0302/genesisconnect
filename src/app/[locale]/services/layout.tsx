export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full min-w-0 max-w-full overflow-x-clip bg-[#2A1C15] pt-28 md:pt-32">
      {children}
    </div>
  );
}
