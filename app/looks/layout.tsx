import ClearDarkClass from "@/components/looks/clear-dark-class";

export default function LooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ClearDarkClass />
      {children}
    </>
  );
}
