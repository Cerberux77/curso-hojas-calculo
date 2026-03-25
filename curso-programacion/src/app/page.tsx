import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ModulosGrid from "@/components/ModulosGrid";
import Metodologia from "@/components/Metodologia";
import Pensum from "@/components/Pensum";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative z-10 flex-1">
        <Hero />
        <ModulosGrid />
        <Metodologia />
        <Pensum />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
