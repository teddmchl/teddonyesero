import { Hero } from "@/components/sections/Hero";
import { CurrentFocus } from "@/components/sections/CurrentFocus";
import { Explorations } from "@/components/sections/Explorations";
import { Philosophy } from "@/components/sections/Philosophy";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Hero />
      <CurrentFocus />
      <Explorations />
      <Philosophy />
      <Contact />
      <Footer />
    </div>
  );
}
