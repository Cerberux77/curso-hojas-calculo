import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ModulosGrid from "@/components/ModulosGrid";
import Metodologia from "@/components/Metodologia";
import Pensum from "@/components/Pensum";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ModulosGrid />
        <Metodologia />
        <Pensum />
      </main>
      <Footer />
    </>
  );
}
