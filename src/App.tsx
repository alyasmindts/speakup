import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Problem from "./sections/Problem";
import Tujuan from "./sections/Tujuan";
import Materi from "./sections/Materi";
import Konsep from "./sections/Konsep";
import Metode from "./sections/Metode";
import Galeri from "./sections/Galeri";
import Keunggulan from "./sections/Keunggulan";
import Penutup from "./sections/Penutup";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7fd] font-sans text-slate-800 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Tujuan />
        <Materi />
        <Konsep />
        <Metode />
        <Galeri />
        <Keunggulan />
        <Penutup />
      </main>
    </div>
  );
}
