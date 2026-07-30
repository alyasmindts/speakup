import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

const LINKS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Tujuan", href: "#tujuan" },
  { label: "Materi", href: "#materi" },
  { label: "Metode", href: "#metode" },
  { label: "Output", href: "#output" },
  { label: "Galeri", href: "#galeri" },
  { label: "Keunggulan", href: "#keunggulan" },
];

/* ── Kontak resmi ───────────────────────────────────────────── */
export const WA_NUMBER = "62812359271" + "6"; // +62 812-3592-716
export const PHONE_DISPLAY = "+62 812-3592-716";

const WA_MESSAGE = `Halo Kak, saya tertarik dengan Program Workshop Siswa *SPEAK UP & DIGITAL TALENT* (Public Speaking & Positive Branding Student).

Berikut data sekolah kami:
• Nama Sekolah : 
• Jenjang (SD/SMP) : 
• Kota / Kabupaten : 
• Perkiraan Jumlah Peserta : 
• Rencana Tanggal Kegiatan : 
• Nama & Jabatan PIC : 

Mohon informasi lebih lanjut mengenai rundown, fasilitas, dan biaya program. Terima kasih 🙏`;

/** Buat link WhatsApp dengan pesan otomatis. */
export function waLink(context?: string) {
  const text = context ? `${WA_MESSAGE}\n\n_(Dikirim dari halaman: ${context})_` : WA_MESSAGE;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WA_LINK = waLink();

export const IG_LINK =
  "https://www.instagram.com/reel/DbVTuCoPvmT/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==";

export const LOGO_SRC =
  "https://www.image2url.com/r2/default/images/1785373426734-f4ab3403-ef51-4403-b63b-5422f2b8faa6.jpeg";

export function Logo({ light = false, size = "md" }: { light?: boolean; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-11 w-11 rounded-xl";
  return (
    <a href="#top" className="group flex items-center gap-3">
      <div
        className={cn(
          "relative aspect-square shrink-0 overflow-hidden bg-white p-1 shadow-lg transition duration-300 group-hover:scale-105",
          box,
          light ? "shadow-black/30 ring-1 ring-white/25" : "shadow-navy-900/15 ring-1 ring-navy-100",
        )}
      >
        <img
          src={LOGO_SRC}
          alt="Logo SPEAK UP & DIGITAL TALENT"
          className={cn("h-full w-full object-cover", size === "lg" ? "rounded-xl" : "rounded-lg")}
          loading="eager"
        />
      </div>
      <div className="leading-none">
        <div className={cn("font-display text-[15px] font-extrabold tracking-tight", light ? "text-white" : "text-navy-950")}>
          SPEAK UP <span className="text-flame-500">&amp;</span> DIGITAL TALENT
        </div>
        <div className={cn("mt-1 text-[10px] font-semibold tracking-[0.16em] uppercase", light ? "text-navy-200" : "text-slate-500")}>
          Public Speaking &amp; Positive Branding
        </div>
      </div>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/90 shadow-[0_10px_40px_-18px_rgba(14,34,96,0.45)] backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo light={!scrolled} />

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-[13px] font-semibold transition xl:px-4 xl:text-sm",
                scrolled ? "text-slate-600 hover:bg-navy-50 hover:text-navy-800" : "text-navy-100 hover:bg-white/10 hover:text-white",
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink("Tombol Navbar")}
            target="_blank"
            rel="noreferrer"
            className="ml-3 rounded-full bg-gradient-to-r from-flame-500 to-flame-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-flame-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-flame-500/40"
          >
            Daftar Sekolah
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          className={cn(
            "grid h-11 w-11 place-items-center rounded-xl transition lg:hidden",
            scrolled ? "bg-navy-50 text-navy-900" : "bg-white/10 text-white ring-1 ring-white/20",
          )}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-100 bg-white px-5 pb-6 shadow-xl lg:hidden">
          <div className="grid gap-1 pt-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-navy-50"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink("Menu Mobile")}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-xl bg-flame-500 px-4 py-3 text-center text-sm font-bold text-white"
            >
              Daftar Sekolah Anda
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
