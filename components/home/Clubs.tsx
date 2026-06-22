import Image from "next/image";
import Marquee from "react-fast-marquee";

const PARTNERS = [
  { src: "/partners/heineken.svg", alt: "Heineken", h: 36 },
  { src: "/partners/fifa.svg", alt: "FIFA", h: 36 },
  { src: "/partners/nike.svg", alt: "Nike", h: 32 },
  { src: "/partners/laliga.svg", alt: "LaLiga", h: 40 },
  { src: "/partners/fcb.svg", alt: "FCB", h: 44 },
  { src: "/partners/inte-minland.svg", alt: "Inter Milan", h: 44 },
  { src: "/partners/stars.svg", alt: "Stars", h: 36 },
];

export default function Clubs() {
  return (
    <section className="relative">
      <div className="container-custom px-custom">
        <p className="mb-5 text-center font-mono text-[11px] uppercase tracking-[0.28em] text-lp-text-subtle">
          Trusted by leading clubs, federations &amp; brands
        </p>

        <div className="relative overflow-hidden border-y border-lp-border py-5">
          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-lp-bg to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-lp-bg to-transparent sm:w-24" />

          <Marquee autoFill speed={50} gradient={false} pauseOnHover>
            {PARTNERS.map((p) => (
              <div
                key={p.alt}
                className="mx-8 flex h-12 items-center sm:mx-12"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={140}
                  height={p.h}
                  style={{ height: p.h, width: "auto" }}
                  className="opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
