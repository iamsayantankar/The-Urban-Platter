import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import WelcomePopup from "@/components/WelcomePopup";

export default function HomePage() {
  return (
    <>
      <WelcomePopup />
      <Header />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </>
  );
}
