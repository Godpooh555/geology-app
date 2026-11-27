import Hero from "@/components/Hero";
import RockCycle from "@/components/RockCycle";
import RockIdLab from "@/components/RockIdLab";
import KnowledgeHub from "@/components/KnowledgeHub";
import SiteNav from "@/components/SiteNav";
import MotionRoot from "@/components/MotionRoot";

export default function Home() {
  return (
    <MotionRoot>
      <SiteNav />
      <main>
        <Hero />
        <RockCycle />
        <RockIdLab />
        <KnowledgeHub />
      </main>
      <footer className="mx-auto max-w-6xl px-5 py-10 text-sm opacity-60">StrataLab. Learn geology by poking at it.</footer>
    </MotionRoot>
  );
}
