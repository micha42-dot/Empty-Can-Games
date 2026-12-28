import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { GAMES, STUDIO_URL } from './data/studio';
import { EmptyCanLogo } from './components/EmptyCanLogo';
import { GameLightbox, type ViewerSlide } from './components/GameLightbox';
import { ItchLogo } from './components/ItchLogo';
import { StudioImage } from './components/StudioImage';

export default function App() {
  const [ultraSceneIdx, setUltraSceneIdx] = useState(0);
  const [enillumSceneIdx, setEnillumSceneIdx] = useState(0);
  const [lightboxGame, setLightboxGame] = useState<'ultralev' | 'breakout' | 'enillum' | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const ultralev = GAMES[0];
  const breakout = GAMES[1];
  const enillum = GAMES[2];
  const activeUltraMedia = ultralev.media[ultraSceneIdx] ?? ultralev.media[0];
  const activeEnillumMedia = enillum.media[enillumSceneIdx] ?? enillum.media[0];

  const ultralevSlides: ViewerSlide[] = ultralev.media.map((m) => ({ src: m.src, alt: m.alt, title: ultralev.title, caption: m.caption }));
  const breakoutSlides: ViewerSlide[] = breakout.media.map((m) => ({ src: m.src, alt: m.alt, title: breakout.title, caption: m.caption }));
  const enillumSlides: ViewerSlide[] = enillum.media.map((m) => ({ src: m.src, alt: m.alt, title: enillum.title, caption: m.caption }));

  const currentLightboxSlides =
    lightboxGame === 'ultralev'
      ? ultralevSlides
      : lightboxGame === 'breakout'
      ? breakoutSlides
      : lightboxGame === 'enillum'
      ? enillumSlides
      : [];

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_URL);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = STUDIO_URL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedUrl(true);
        window.setTimeout(() => setCopiedUrl(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#F2F2EE]">
      {/* Sparse top line — Crows Crows Crows directness, modernized */}
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 pt-7 pb-4 sm:px-10">
        <nav
          aria-label="Navigation"
          className="flex items-center gap-6 font-mono text-xs text-[#9A9A94]"
        >
          <a
            href="#games"
            className="transition-colors hover:text-white whitespace-nowrap"
          >
            Games
          </a>
          <a
            href="#about"
            className="transition-colors hover:text-white whitespace-nowrap"
          >
            About
          </a>
        </nav>

        <a
          href={STUDIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs text-[#F2F2EE] transition-colors hover:text-white whitespace-nowrap shrink-0"
        >
          <ItchLogo className="h-3.5 w-3.5 text-[#FA5C5C]" />
          <span>emptycangames.itch.io</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Monumental Hero: Large white/black crushed-can logo left of EMPTY CAN GAMES title */}
        <section className="py-16 sm:py-24 lg:py-28">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
            <div className="shrink-0">
              <EmptyCanLogo
                className="h-36 w-36 sm:h-48 sm:w-48 lg:h-56 lg:w-56"
                bgColor="#FFFFFF"
                fgColor="#000000"
                label="Empty Can Games Logo"
              />
            </div>

            <div>
              <h1 className="text-[clamp(2.85rem,8.4vw,7rem)] leading-[0.88] font-extrabold tracking-[-0.045em] text-white uppercase">
                Empty Can
                <br />
                Games
              </h1>
            </div>
          </div>

          <div className="mt-10 max-w-xl">
            <p className="text-base leading-relaxed text-[#B8B8B2] sm:text-lg">
              Solo dev studio by Michael Förtsch. Game experiments at the
              intersection of AI, code, and retro arcade design.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 font-mono text-xs">
              <a
                href="#games"
                className="border-b border-white pb-1 text-white transition-opacity hover:opacity-65 whitespace-nowrap"
              >
                View games
              </a>
              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-[#B8B8B2] transition-colors hover:border-white hover:text-white whitespace-nowrap"
              >
                <ItchLogo className="h-3.5 w-3.5 text-[#FA5C5C]" />
                <span>itch.io profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Bold stacked directory & games showcase */}
        <section
          id="games"
          className="scroll-mt-8 border-t border-white/15 pt-14 pb-24 sm:pt-20 sm:pb-32"
        >
          <div className="mb-14 flex items-baseline justify-between gap-4">
            <h2 className="font-mono text-xs tracking-widest text-[#9A9A94] uppercase">
              Games
            </h2>
            <span className="font-mono text-xs text-[#9A9A94] tabular-nums">
              03 Projects (2 Released, 1 In Dev)
            </span>
          </div>

          <div className="space-y-24 sm:space-y-32">
            {/* Game 01: UltraLev 3D */}
            <article>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(ultraSceneIdx);
                  setLightboxGame('ultralev');
                }}
                aria-label="Open UltraLev 3D fullscreen"
                className="group block w-full cursor-pointer overflow-hidden bg-[#121212] text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/60"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <StudioImage
                    src={activeUltraMedia.src}
                    alt={activeUltraMedia.alt}
                    fallbackLabel="UltraLev 3D"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              </button>

              <div className="mt-7 grid gap-8 md:grid-cols-12 md:items-start">
                <div className="md:col-span-7">
                  <p className="font-mono text-xs text-[#9A9A94] tabular-nums">
                    01 · <span className="text-white">Released</span> · {ultralev.genre} · {ultralev.platforms}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                    {ultralev.title}
                  </h3>
                  <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-[#C2C2BC]">
                    {ultralev.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-6 font-mono text-xs">
                    <a
                      href={ultralev.itchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-2 border-b border-white pb-0.5 text-white transition-opacity hover:opacity-70 whitespace-nowrap"
                    >
                      <ItchLogo className="h-3.5 w-3.5 text-[#FA5C5C]" />
                      <span>Buy it on itch.io</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <span className="text-[#8E8E88] tabular-nums">
                      Godot · 16 tracks · 18 racers
                    </span>
                  </div>
                </div>

                {/* Clean sharp 3-thumbnail selector */}
                <div className="md:col-span-5">
                  <div className="grid grid-cols-3 gap-2.5">
                    {ultralev.media.map((item, idx) => {
                      const isActive = idx === ultraSceneIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setUltraSceneIdx(idx)}
                          aria-label={item.caption}
                          aria-pressed={isActive}
                          className={`cursor-pointer overflow-hidden bg-[#121212] transition-opacity ${
                            isActive
                              ? 'opacity-100 ring-1 ring-white'
                              : 'opacity-45 hover:opacity-90'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full">
                            <StudioImage
                              src={item.src}
                              alt={item.alt}
                              fallbackLabel={item.label}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 font-mono text-[11px] text-[#8E8E88]">
                    {activeUltraMedia.caption}
                  </p>
                </div>
              </div>
            </article>

            {/* Game 02: Neon BRRR3AK */}
            <article className="border-t border-white/15 pt-16 sm:pt-24">
              <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(0);
                    setLightboxGame('breakout');
                  }}
                  aria-label="Open Neon BRRR3AK fullscreen"
                  className="group block w-full cursor-pointer overflow-hidden bg-black text-left md:col-span-6 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/60"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden flex items-center justify-center p-2 bg-black">
                    <StudioImage
                      src={breakout.media[0].src}
                      alt={breakout.media[0].alt}
                      fallbackLabel="Neon BRRR3AK"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                </button>

                <div className="md:col-span-6">
                  <p className="font-mono text-xs text-[#9A9A94] tabular-nums">
                    02 · <span className="text-white">Released</span> · {breakout.genre} · {breakout.platforms}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                    {breakout.title}
                  </h3>
                  <p className="mt-4 max-w-[50ch] text-[15px] leading-relaxed text-[#C2C2BC]">
                    {breakout.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-6 font-mono text-xs">
                    <a
                      href={breakout.itchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-2 border-b border-white pb-0.5 text-white transition-opacity hover:opacity-70 whitespace-nowrap"
                    >
                      <ItchLogo className="h-3.5 w-3.5 text-[#FA5C5C]" />
                      <span>View on itch.io</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span className="text-[#8E8E88]">
                      Emulator & Hardware
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* In Development Separator */}
            <div className="border-t border-white/15 pt-20 pb-4 sm:pt-28">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-mono text-xs tracking-widest text-[#FA5C5C] uppercase">
                  In Development
                </h2>
                <span className="font-mono text-xs text-[#9A9A94] tabular-nums">
                  Upcoming Project
                </span>
              </div>
            </div>

            {/* Game 03: Enillum: Gods & Chaos (In Development) */}
            <article className="pt-10 sm:pt-14">
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(enillumSceneIdx);
                  setLightboxGame('enillum');
                }}
                aria-label="Open Enillium: Gods & Chaos fullscreen"
                className="group block w-full cursor-pointer overflow-hidden bg-[#121212] text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/60"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <StudioImage
                    src={activeEnillumMedia.src}
                    alt={activeEnillumMedia.alt}
                    fallbackLabel="Enillium: Gods & Chaos"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              </button>

              <div className="mt-7 grid gap-8 md:grid-cols-12 md:items-start">
                <div className="md:col-span-7">
                  <p className="font-mono text-xs text-[#9A9A94] tabular-nums">
                    03 · <span className="text-[#FA5C5C]">In Development</span> · {enillum.genre} · {enillum.platforms}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                    {enillum.title}
                  </h3>
                  <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-[#C2C2BC]">
                    {enillum.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-6 font-mono text-xs text-[#8E8E88]">
                    <span>Utah Rock Carvings & Petroglyphs</span>
                  </div>
                </div>

                {/* 4-thumbnail selector */}
                <div className="md:col-span-5">
                  <div className="grid grid-cols-4 gap-2">
                    {enillum.media.map((item, idx) => {
                      const isActive = idx === enillumSceneIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setEnillumSceneIdx(idx)}
                          aria-label={item.caption}
                          aria-pressed={isActive}
                          className={`cursor-pointer overflow-hidden bg-[#121212] transition-opacity ${
                            isActive
                              ? 'opacity-100 ring-1 ring-white'
                              : 'opacity-45 hover:opacity-90'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full">
                            <StudioImage
                              src={item.src}
                              alt={item.alt}
                              fallbackLabel={item.label}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 font-mono text-[11px] text-[#8E8E88]">
                    {activeEnillumMedia.caption}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Solo-Dev Bio — Michael Förtsch (without desk photo) */}
        <section
          id="about"
          className="scroll-mt-8 border-t border-white/15 py-20 sm:py-28"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-widest text-[#9A9A94] uppercase">
              About the studio
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
              One person, to much empty energy drink cans, and a lot of AI experiments.
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#C2C2BC]">
              <p>
                Empty Can Games is the solo dev studio of{' '}
                <span className="text-white">Michael Förtsch</span> — a tech,
                culture, and video game journalist and photographer. Rather than
                bloated productions, it is a home for direct, playable
                experiments exploring how far AI can go as a tool for coding,
                texturing, sound, and testing games.
              </p>
              <p>
                From a jagged 3D anti-gravity racer to a compact
                arcade game, and upcoming projects like
                Enillum — the ideas, direction, feel, and final call on whether
                something is actually fun still come down to human hands.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-xs">
              <a
                href={STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 border-b border-white pb-0.5 text-white transition-opacity hover:opacity-70"
              >
                <ItchLogo className="h-3.5 w-3.5 text-[#FA5C5C]" />
                <span>emptycangames.itch.io</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-[#9A9A94] transition-colors hover:text-white"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Link copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Bold quiet Crows-style footer */}
      <footer className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-8 sm:px-10">
          <div className="flex items-center gap-4">
            <EmptyCanLogo
              className="h-9 w-9"
              bgColor="#FFFFFF"
              fgColor="#000000"
              label="Empty Can Games"
            />
            <div className="text-xs">
              <p className="font-bold tracking-wide text-white uppercase">
                Empty Can Games
              </p>
              <p className="font-mono text-[11px] text-[#8E8E88]">
                © 2026 Michael Förtsch
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1.5">
            <a
              href={STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#9A9A94] transition-colors hover:text-white"
            >
              <ItchLogo className="h-3.5 w-3.5 text-[#FA5C5C]" />
              <span>itch.io</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://michaelfoertsch.de/impressum.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#9A9A94] transition-colors hover:text-white"
            >
              Impressum
            </a>
          </div>
        </div>
      </footer>

      <GameLightbox
        slides={currentLightboxSlides}
        index={lightboxGame ? lightboxIndex : null}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxGame(null)}
      />
    </div>
  );
}
