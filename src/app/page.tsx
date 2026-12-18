import { FichaPreview } from "@/components/FichaPreview";
import { Hero } from "@/components/Hero";
import { Methodology } from "@/components/Methodology";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Methodology />
      <FichaPreview />
    </main>
  );
}
