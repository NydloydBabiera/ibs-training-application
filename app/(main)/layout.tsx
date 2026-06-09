import Navbar from "@/ui/Navbar";

export default function ProtectedMain({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="app-content">
      <Navbar />
      {children}
    </main>
  );
}
