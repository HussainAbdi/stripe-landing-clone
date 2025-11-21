// app/page.tsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoCloud from "./components/LogoCloud";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <Hero />
        <LogoCloud />
      </main>
      <Footer />
    </div>
  );
}