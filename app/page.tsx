import Hero from "@/components/Hero";
import RockCycle from "@/components/RockCycle";
import RockIdLab from "@/components/RockIdLab";
import FieldGuides from "@/components/FieldGuides";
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
        <FieldGuides />
      </main>
      <footer className="mx-auto max-w-6xl px-5 py-10 text-sm opacity-60">StrataLab. Learn geology by poking at it.</footer>
    </MotionRoot>
  );
}
