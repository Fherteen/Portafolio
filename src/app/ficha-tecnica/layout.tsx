import { FichaTabs } from "@/components/FichaTabs";
import { Header } from "@/components/Header";

export default function FichaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <Header />
      <div className="mt-8">
        <FichaTabs />
      </div>
      <div className="pt-6">{children}</div>
    </main>
  );
}
