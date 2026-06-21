import { useEffect, useRef, useState } from "react";
import { Facebook, Instagram, Star, Clock } from "lucide-react";
import hero from "@/assets/hero.jpg";
import plants from "@/assets/plants.jpg";
import plantsWide from "@/assets/plants-wide.jpg";
import trees from "@/assets/trees.jpg";
import treesWide from "@/assets/trees-wide.jpg";
import garden from "@/assets/garden.jpg";
import gardenWide from "@/assets/garden-wide.jpg";
import building from "@/assets/building.jpg";
import buildingWide from "@/assets/building-wide.jpg";
import logo from "@/assets/plon-logo-white.png";
import logoDark from "@/assets/plon-logo-dark.png";

const Section = ({
  img,
  imgWide,
  label,
  description,
  kicker,
}: {
  img: string;
  imgWide: string;
  label: string;
  description: string;
  kicker?: string;
}) => (
  <section className="relative h-screen w-full overflow-hidden border-t-[3px] border-primary">
    {/* Sharp portrait crop for phones — no upscaling needed */}
    <img
      src={img}
      alt={label}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 block h-full w-full object-cover md:hidden"
    />
    {/* Sharp 16:9 crop for tablets/desktops — no upscaling needed */}
    <img
      src={imgWide}
      alt={label}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 hidden h-full w-full object-cover md:block"
    />
    <div className="absolute inset-0 bg-black/35" />
    <div className="absolute bottom-10 left-6 right-6 md:bottom-16 md:left-16 md:right-auto md:max-w-xl">
      {kicker && (
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/70">{kicker}</p>
      )}
      <h2 className="display text-3xl md:text-5xl text-white tracking-wide">{label}</h2>
      <p className="mt-4 text-sm md:text-base leading-relaxed text-white/85">{description}</p>
    </div>
  </section>
);

const Index = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = wrapperRef.current;
      if (!el) return;
      const vh = window.innerHeight;
      // wrapper is 2x viewport tall; first viewport-height of scroll = pinned crossfade
      const start = el.offsetTop;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / vh));
      setProgress(p);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Title is fully visible, then fades out completely; only once it's gone does the logo fade in.
  const TITLE_FADE_END = 0.42; // title reaches opacity 0 here
  const LOGO_FADE_START = 0.42; // logo starts fading in only after title is fully gone
  const LOGO_FADE_END = 0.85;

  const titleOpacity = Math.min(1, Math.max(0, 1 - progress / TITLE_FADE_END));
  const titleTranslate = -progress * 16;

  const logoOpacity = Math.min(
    1,
    Math.max(0, (progress - LOGO_FADE_START) / (LOGO_FADE_END - LOGO_FADE_START))
  );
  const logoScale = 0.92 + logoOpacity * 0.08;

  return (
    <main className="bg-background text-foreground">
      {/* HERO (pinned for one extra viewport height while logo/title crossfade) */}
      <div ref={wrapperRef} className="relative h-[200vh] w-full">
        <section className="sticky top-0 h-screen w-full overflow-hidden">
          <img
            src={hero}
            alt="PLON oranżeria"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ imageRendering: "auto" }}
          />
          <div className="absolute inset-0 bg-black/15" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-white">
            <div className="relative flex h-16 md:h-20 items-center justify-center">
              <h1
                className="display absolute text-4xl md:text-6xl tracking-[0.3em]"
                style={{
                  opacity: titleOpacity,
                  transform: `translateY(${titleTranslate}px)`,
                  willChange: "opacity, transform",
                }}
              >
                PLON
              </h1>
              <img
                src={logo}
                alt="PLON Centrum ogrodnicze"
                className="absolute h-14 md:h-16 w-auto"
                style={{
                  opacity: logoOpacity,
                  transform: `scale(${logoScale})`,
                  willChange: "opacity, transform",
                }}
              />
            </div>
            <a
              href="#kontakt"
              className="display mt-10 border-2 border-white px-6 py-2 text-xs font-bold uppercase tracking-[0.25em] text-white transition hover:bg-white hover:text-foreground"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
            >
              Kontakt
            </a>
          </div>
        </section>
      </div>

      {/* O SKLEPIE */}
      <section className="w-full bg-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="display text-2xl md:text-4xl tracking-[0.15em]">O nas</h2>
          <p className="mt-6 text-sm md:text-base leading-relaxed text-muted-foreground">
            PLON Centrum Ogrodnicze to miejsce stworzone dla wszystkich, którzy kochają rośliny i naturę.
            Znajdziesz u nas szeroki wybór drzew, krzewów, kwiatów oraz akcesoriów ogrodowych najwyższej
            jakości. Łączymy wieloletnie doświadczenie z indywidualnym podejściem do każdego klienta —
            doradzimy, pomożemy wybrać i zadbamy o to, by Twój ogród zakwitł pełnym blaskiem.
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground/60">
            Nr 1 w Koszalinie
          </p>
        </div>
      </section>

      <Section
        img={building}
        imgWide={buildingWide}
        label="Nasze Centrum"
        description="Odwiedź nas osobiście — przestronna hala i otaczający ją ogród wystawowy pozwalają zobaczyć rośliny na żywo, w pełnej krasie, niezależnie od pogody. Pomożemy dobrać i przewieźć zakupy na miejscu."
      />

      <div className="bg-background py-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground/70">Nasza oferta</p>
      </div>

      <Section
        img={plants}
        imgWide={plantsWide}
        label="Rośliny"
        kicker="Oferta · 01 / 03"
        description="Nasz sklep oferuje bogaty wybór roślin ozdobnych, w tym paproci, bylin i traw, które tworzą w ogrodzie niepowtarzalny, naturalny klimat. Pomożemy dobrać odmiany odpowiednie do nasłonecznienia i gleby Twojego ogrodu."
      />
      <Section
        img={trees}
        imgWide={treesWide}
        label="Drzewa i krzewy"
        kicker="Oferta · 02 / 03"
        description="W ofercie znajdziesz drzewa i krzewy liściaste oraz iglaste, w tym efektowne rośliny formowane w kształty kul, spirali i bonsai. To idealny sposób, by wprowadzić do ogrodu klasyczny, japoński charakter."
      />
      <Section
        img={garden}
        imgWide={gardenWide}
        label="Ogród"
        kicker="Oferta · 03 / 03"
        description="Oferujemy również ozdoby do ogrodu — donice, kamień dekoracyjny, korę ogrodową oraz oświetlenie ogrodowe, dzięki którym Twoja przestrzeń nabierze charakteru zarówno za dnia, jak i po zmroku."
      />

      {/* GODZINY OTWARCIA */}
      <section className="w-full bg-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20">
            <Clock className="h-5 w-5" />
          </div>
          <h2 className="display text-2xl md:text-4xl tracking-[0.15em]">Jesteśmy otwarci</h2>
          <div className="mt-8 space-y-2 text-sm md:text-base text-muted-foreground">
            <div className="flex justify-between border-b border-foreground/10 pb-2">
              <span>Poniedziałek – Piątek</span>
              <span className="text-foreground">9:00 – 18:00</span>
            </div>
            <div className="flex justify-between border-b border-foreground/10 pb-2 pt-2">
              <span>Sobota</span>
              <span className="text-foreground">9:00 – 15:00</span>
            </div>
            <div className="flex justify-between pt-2">
              <span>Niedziela</span>
              <span className="text-foreground">Zamknięte</span>
            </div>
          </div>
        </div>
      </section>

      {/* OPINIE */}
      <section className="w-full bg-secondary/20 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="display text-2xl md:text-4xl tracking-[0.15em]">Opinie klientów</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Anna K.",
                text: "Ogromny wybór roślin i bardzo miła, fachowa obsługa. Pomogli mi dobrać krzewy do ogrodu od podstaw.",
              },
              {
                name: "Marek W.",
                text: "Świetna jakość drzewek formowanych — kupiłem dwa do ogrodu i wyglądają dokładnie jak na zdjęciach.",
              },
              {
                name: "Joanna T.",
                text: "Najlepsze centrum ogrodnicze w Koszalinie. Duży wybór ozdób i dekoracji, zawsze coś nowego.",
              },
            ].map((r) => (
              <div key={r.name} className="rounded-sm bg-background p-6 text-left shadow-sm">
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                <p className="mt-4 text-sm font-medium text-foreground">{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WIĘCEJ OD NAS */}
      <section className="w-full bg-background px-6 py-16 md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="display text-2xl md:text-4xl tracking-[0.15em]">Więcej od nas</h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground">
            Zobacz więcej zdjęć, nowości i porad ogrodniczych na naszych social mediach.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <a
              href="https://www.facebook.com/plonkoszalin/?locale=pl_PL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PLON Centrum Ogrodnicze na Facebooku"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition hover:border-primary hover:text-primary"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/plon_centrum_ogrodnicze/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PLON Centrum Ogrodnicze na Instagramie"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 text-foreground transition hover:border-primary hover:text-primary"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="min-h-screen w-full grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-20 md:px-20">
          <div className="flex items-center gap-4">
            <img src={logoDark} alt="PLON Centrum ogrodnicze" className="h-10 md:h-12 w-auto" />
            <h2 className="display text-3xl md:text-5xl tracking-[0.25em]">PLON</h2>
          </div>
          <div className="mt-10 space-y-3 text-sm md:text-base text-muted-foreground">
            <p>4 Marca 32</p>
            <p>75-708 Koszalin</p>
          </div>
          <div className="mt-8 space-y-2 text-sm md:text-base">
            <p>
              <a href="tel:+48511156925" className="hover:text-primary transition">+48 511 156 925</a>
            </p>
            <p>
              <a href="mailto:biuro@plon.koszalin.pl" className="hover:text-primary transition">
                biuro@plon.koszalin.pl
              </a>
            </p>
          </div>
        </div>
        <div className="min-h-[50vh] md:min-h-screen">
          <iframe
            title="Mapa PLON Koszalin"
            src="https://www.google.com/maps?q=4%20Marca%2032,%2075-708%20Koszalin&output=embed"
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <p className="w-full bg-background py-4 text-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground/60">
        Centrum Ogrodnicze PLON Koszalin
      </p>
    </main>
  );
};

export default Index;
