import { Hero } from "@/components/Hero";
import { MisregBackground } from "@/components/MisregBackground";
import { NowBlock } from "@/components/NowBlock";

export default function HomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <MisregBackground />
      <Hero />
      <div className="relative z-[1]">
        <NowBlock />
      </div>
    </main>
  );
}
