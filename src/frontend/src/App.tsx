import FloatingHeartsNew from "./components/FloatingHeartsNew";
import HeroSection from "./components/HeroSection";
import LanguagesSection from "./components/LanguagesSection";
import PlaylistSection from "./components/PlaylistSection";
import ReasonsSection from "./components/ReasonsSection";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

function App() {
  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: "oklch(97.5% 0.003 270)" }}
    >
      <FloatingHeartsNew />
      <SiteHeader />
      <main>
        <HeroSection />
        <LanguagesSection />
        <PlaylistSection />
        <ReasonsSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
