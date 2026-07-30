import { useState } from "react";
import Icon from "./Icon";

/** Instagram reel shortcode dari IG_LINK */
export const REEL_SHORTCODE = "DbVTuCoPvmT";
export const REEL_EMBED_SRC = `https://www.instagram.com/reel/${REEL_SHORTCODE}/embed/`;

/**
 * Pemutar Reel Instagram dengan pola "click-to-play".
 * Thumbnail ringan ditampilkan lebih dulu, iframe hanya dimuat saat diklik
 * agar halaman tetap cepat dan tidak memuat skrip pihak ketiga sejak awal.
 */
export default function ReelEmbed({
  poster = "/images/gallery-2.jpg",
  fallbackHref,
  label = "Reel Dokumentasi",
  caption = "Cuplikan keseruan workshop di sekolah",
}: {
  poster?: string;
  fallbackHref: string;
  label?: string;
  caption?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[19rem] overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/12 sm:max-w-none">
      <div className="flex items-center gap-3 p-3.5 sm:gap-4 sm:p-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-flame-300 ring-1 ring-white/15 sm:h-11 sm:w-11">
          <Icon name="instagram" className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-bold tracking-wider text-navy-200 uppercase sm:text-[11px]">
            Instagram
          </span>
          <span className="font-display block truncate text-[15px] font-extrabold text-white sm:text-lg">{label}</span>
        </span>
        <span className="shrink-0 rounded-full bg-flame-500/20 px-2.5 py-1 text-[9px] font-extrabold tracking-wider text-flame-300 uppercase ring-1 ring-flame-400/25">
          Video
        </span>
      </div>

      <div className="relative aspect-[9/14] w-full bg-navy-950 sm:aspect-[9/13]">
        {playing ? (
          <iframe
            src={REEL_EMBED_SRC}
            title="Reel Dokumentasi Workshop SPEAK UP & DIGITAL TALENT"
            className="absolute inset-0 h-full w-full"
            frameBorder={0}
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label="Putar video reel dokumentasi"
          >
            <img
              src={poster}
              alt="Cuplikan dokumentasi workshop"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-navy-950/20" />

            {/* Tombol play */}
            <span className="absolute inset-0 grid place-items-center">
              <span className="relative grid h-14 w-14 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-flame-500 group-hover:ring-flame-400 sm:h-16 sm:w-16">
                <span className="absolute inset-0 animate-ping rounded-full bg-white/20" />
                <svg viewBox="0 0 24 24" className="relative ml-1 h-6 w-6 text-white sm:h-7 sm:w-7" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5Z" />
                </svg>
              </span>
            </span>

            <span className="absolute inset-x-0 bottom-0 p-3.5 text-left sm:p-4">
              <span className="block text-[13px] leading-snug font-bold text-white sm:text-sm">{caption}</span>
              <span className="mt-1 flex items-center gap-1.5 text-[11px] text-navy-200 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
                Ketuk untuk memutar
              </span>
            </span>
          </button>
        )}
      </div>

      <a
        href={fallbackHref}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 border-t border-white/10 py-3 text-xs font-bold text-navy-100 transition hover:bg-white/10 hover:text-white"
      >
        Buka di Instagram
        <Icon name="arrow-right" className="h-3.5 w-3.5" strokeWidth={2.4} />
      </a>
    </div>
  );
}
