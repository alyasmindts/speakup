import { useState } from "react";
import Reveal, { SectionTitle } from "../components/Reveal";
import Icon, { type IconName } from "../components/Icon";
import { cn } from "../utils/cn";

type Modul = {
  no: string;
  title: string;
  subtitle: string;
  points: string[];
  outputs: string[];
  image: string;
  icon: IconName;
};

const MODULES: Modul[] = [
  {
    no: "01",
    title: "Public Speaking & Personal Branding",
    subtitle: "Berani tampil, berbicara runtut, dan membangun citra positif.",
    points: [
      "Teknik berbicara percaya diri",
      "Mengenal Personal Branding",
      "Membangun citra positif",
      "Menjadi siswa inspiratif",
      "Presentasi singkat yang menarik",
    ],
    outputs: ["Berani tampil di depan umum", "Video Public Speaking"],
    image: "/images/hero-speaking.jpg",
    icon: "mic",
  },
  {
    no: "02",
    title: "Video Education Student",
    subtitle: "Produksi video edukatif hanya bermodal smartphone siswa.",
    points: [
      "Teknik membuat video edukasi",
      "Storytelling sederhana",
      "Pengambilan gambar dengan smartphone",
      "Editing video sederhana",
    ],
    outputs: ["Video Edukasi Perkenalan Siswa"],
    image: "/images/workshop-content.jpg",
    icon: "video",
  },
  {
    no: "03",
    title: "Digital Creative Content",
    subtitle: "Desain poster & konten edukatif yang menarik dengan Canva.",
    points: ["Desain Canva", "Poster Digital", "Konten Edukatif", "Creative Thinking"],
    outputs: ["Poster Digital Siswa"],
    image: "/images/students-phone.jpg",
    icon: "palette",
  },
  {
    no: "04",
    title: "Web Portfolio Student",
    subtitle: "Satu siswa, satu website portofolio digital pribadi.",
    points: [
      "Membuat website portofolio",
      "Menampilkan karya digital",
      "Menambahkan foto dan video",
      "Membuat profil diri",
    ],
    outputs: ["Website Portofolio Siswa"],
    image: "/images/showcase-presentation.jpg",
    icon: "browser",
  },
];

export default function Materi() {
  const [active, setActive] = useState(0);
  const modul = MODULES[active];

  return (
    <section id="materi" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Materi Workshop"
            title={
              <>
                Solusi Terintegrasi: <span className="text-flame-600">4 Materi Inti</span> Penuh Praktik
              </>
            }
            desc="Program workshop dirancang menggabungkan kemampuan Public Speaking, Personal Branding, Digital Content Creation, dan Website Portfolio dalam satu rangkaian belajar yang menyenangkan."
          />
        </Reveal>

        {/* Tabs */}
        <Reveal delay={80}>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map((m, i) => (
              <button
                key={m.no}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border p-5 text-left transition duration-300",
                  active === i
                    ? "border-transparent bg-gradient-to-br from-navy-800 to-navy-950 shadow-xl shadow-navy-900/25"
                    : "border-navy-100 bg-white hover:-translate-y-1 hover:border-flame-300 hover:shadow-lg",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      "grid h-12 w-12 place-items-center rounded-xl transition duration-300",
                      active === i
                        ? "bg-white/[0.09] text-flame-300 ring-1 ring-white/15"
                        : "bg-gradient-to-br from-white to-navy-50 text-navy-700 ring-1 ring-navy-100 shadow-[0_6px_18px_-10px_rgba(14,34,96,0.5)] group-hover:text-flame-600 group-hover:ring-flame-200",
                    )}
                  >
                    <Icon name={m.icon} className="h-[22px] w-[22px]" />
                  </div>
                  <span className={cn("font-display text-2xl font-black", active === i ? "text-white/15" : "text-navy-100")}>
                    {m.no}
                  </span>
                </div>
                <h3 className={cn("mt-4 font-display text-[15px] leading-snug font-bold", active === i ? "text-white" : "text-navy-950")}>
                  {m.title}
                </h3>
                <p className={cn("mt-1.5 text-xs leading-relaxed", active === i ? "text-navy-200/80" : "text-slate-500")}>
                  {m.subtitle}
                </p>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Detail panel */}
        <Reveal delay={120}>
          <div className="mt-8 grid overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-xl shadow-navy-900/5 lg:grid-cols-2">
            <div className="relative min-h-[18rem]">
              <img key={modul.image} src={modul.image} alt={modul.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent" />
              <div className="absolute bottom-0 p-8">
                <span className="rounded-full bg-flame-500 px-3 py-1 text-[11px] font-extrabold tracking-widest text-white uppercase">
                  Materi {modul.no}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">{modul.title}</h3>
              </div>
            </div>

            <div className="p-8 lg:p-10">
              <p className="text-[11px] font-extrabold tracking-[0.2em] text-flame-600 uppercase">Cakupan Materi</p>
              <ul className="mt-5 space-y-3">
                {modul.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-100 text-navy-700">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-[15px] font-medium text-slate-700">{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl bg-gradient-to-br from-flame-50 to-white p-5 ring-1 ring-flame-100">
                <p className="text-[11px] font-extrabold tracking-[0.2em] text-flame-700 uppercase">Output Peserta</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {modul.outputs.map((o) => (
                    <span key={o} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-navy-900 shadow-sm ring-1 ring-flame-200">
                      <span className="text-flame-500">✔</span>
                      {o}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
