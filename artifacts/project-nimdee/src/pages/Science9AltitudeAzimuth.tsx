import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight, Compass, RotateCcw, Sparkles } from "lucide-react";
import { Layout } from "@/components/Layout";
import { directionForAzimuth, projectCoordinates, type DomePoint } from "@/utils/altitudeAzimuth";

const toPath = (points: DomePoint[]) =>
  points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");

const presets = [
  { label: "Star 1", altitude: 70, azimuth: 245 },
  { label: "Star 2", altitude: 80, azimuth: 330 },
  { label: "Star 3", altitude: 45, azimuth: 135 },
  { label: "Star 4", altitude: 25, azimuth: 50 },
];

export default function Science9AltitudeAzimuth() {
  const [altitude, setAltitude] = useState(45);
  const [azimuth, setAzimuth] = useState(135);
  const [answerOpen, setAnswerOpen] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Altitude & Azimuth | Project Nimdeɛ";
    const description =
      "Explore how altitude and azimuth describe a star’s position in the sky with an interactive celestial dome for Grade 9 science.";
    let meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute("content");
    const createdMeta = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
    return () => {
      document.title = previousTitle;
      if (createdMeta) {
        meta?.remove();
      } else if (previousDescription !== null && previousDescription !== undefined) {
        meta?.setAttribute("content", previousDescription);
      }
    };
  }, []);

  const star = useMemo(() => projectCoordinates(altitude, azimuth), [altitude, azimuth]);
  const foot = useMemo(() => projectCoordinates(0, azimuth), [azimuth]);
  const zenith = altitude === 90;
  const azimuthArc = useMemo(
    () => toPath(Array.from({ length: 121 }, (_, index) => projectCoordinates(0, (azimuth * index) / 120))),
    [azimuth],
  );
  const altitudeArc = useMemo(
    () => toPath(Array.from({ length: 61 }, (_, index) => projectCoordinates((altitude * index) / 60, azimuth))),
    [altitude, azimuth],
  );

  const setPreset = (nextAltitude: number, nextAzimuth: number) => {
    setAltitude(nextAltitude);
    setAzimuth(nextAzimuth);
  };
  const isPresetActive = (preset: (typeof presets)[number]) =>
    altitude === preset.altitude && azimuth === preset.azimuth;

  return (
    <Layout>
      <div className="border-b border-border/70 bg-muted/45">
        <nav aria-label="Breadcrumb" className="container mx-auto flex flex-wrap items-center gap-2 px-4 py-3 text-sm md:px-6">
          <Link href="/resources" className="flex items-center gap-1.5 font-semibold text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            Resources
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/70" aria-hidden="true" />
          <span className="text-muted-foreground">Science 9 / Space Exploration</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/70" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-foreground">Altitude &amp; Azimuth</span>
        </nav>
      </div>

      <div className="min-h-[75vh] bg-background pb-16">
        <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
          <div className="pointer-events-none absolute -right-24 -top-40 h-[34rem] w-[34rem] rounded-full border border-secondary-foreground/10" />
          <div className="pointer-events-none absolute -right-8 -top-24 h-[26rem] w-[26rem] rounded-full border border-secondary-foreground/10" />
          <div className="container relative mx-auto px-4 pb-10 pt-11 md:px-6 md:pb-14 md:pt-16">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Science 9 · Space exploration
              </p>
              <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[1.05] md:text-6xl">
                Altitude and Azimuth
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary-foreground/75 md:text-lg">
                Find your place in the sky. Astronomers locate stars with two angles: set a direction, look up from the horizon, and watch the sky map respond.
              </p>
            </motion.div>
          </div>
          <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-transparent" />
        </section>

        <div className="container mx-auto px-4 md:px-6">
          <div className="-mt-1 grid gap-6 pt-7 lg:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.75fr)] lg:items-start">
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              aria-label="Interactive star position"
              className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_18px_50px_-28px_hsl(var(--secondary)/0.28)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 px-5 py-4 md:px-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Celestial dome</p>
                  <p className="mt-1 text-sm text-foreground/75">Drag the controls to reposition the star.</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  North is behind you
                </div>
              </div>

              <div className="bg-[#f4f3e9] px-2 py-3 sm:px-5 md:py-5">
                <svg
                  viewBox="0 0 600 420"
                  role="img"
                  aria-label={`Interactive celestial dome. Star at altitude ${altitude} degrees, azimuth ${zenith ? "undefined at zenith" : `${azimuth} degrees, ${directionForAzimuth(azimuth)}`}.`}
                  className="mx-auto block w-full max-w-[700px]"
                >
                  <defs>
                    <linearGradient id="domeFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#dcebe5" />
                      <stop offset="100%" stopColor="#e8eee5" />
                    </linearGradient>
                    <radialGradient id="starGlow">
                      <stop offset="0%" stopColor="#e3a13c" stopOpacity=".4" />
                      <stop offset="100%" stopColor="#e3a13c" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <path d="M90 300 A210 210 0 0 1 510 300" fill="url(#domeFill)" fillOpacity=".77" stroke="#66847c" strokeWidth="1.5" />
                  <ellipse cx="300" cy="300" rx="210" ry="70" fill="#e8efe5" stroke="#66847c" strokeWidth="1.5" />
                  <path d="M90 300 H510 M300 230 V370 M300 300 V102" stroke="#8fa69d" strokeDasharray="5 6" fill="none" />
                  <path d={azimuthArc} fill="none" stroke="#b87922" strokeWidth="4" strokeLinecap="round" opacity={zenith ? 0 : 0.9} />
                  <path d={`M300 300 L${foot[0].toFixed(2)} ${foot[1].toFixed(2)}`} stroke="#b87922" strokeWidth="2.5" strokeDasharray="6 5" opacity={zenith ? 0 : 1} />
                  <path d={altitudeArc} fill="none" stroke="#24705f" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" opacity={zenith ? 0 : 1} />
                  <path d={`M300 300 L${star[0].toFixed(2)} ${star[1].toFixed(2)}`} stroke="#24705f" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={foot[0]} cy={foot[1]} r="5" fill="#b87922" opacity={zenith ? 0 : 1} />
                  <circle cx="300" cy="300" r="5" fill="#244e46" />
                  <circle cx={star[0]} cy={star[1]} r="25" fill="url(#starGlow)" />
                  <circle cx={star[0]} cy={star[1]} r="8" fill="#e3a13c" stroke="#805b28" strokeWidth="1.5" />
                  <g fontFamily="Plus Jakarta Sans, sans-serif" textAnchor="middle" fill="#294b43">
                    <text x="300" y="78" fontSize="14" fontWeight="700">ZENITH · 90°</text>
                    <text x="300" y="216" fontSize="13" fontWeight="700">N · 0° / 360°</text>
                    <text x="550" y="304" fontSize="13" fontWeight="700">E · 90°</text>
                    <text x="300" y="392" fontSize="13" fontWeight="700">S · 180°</text>
                    <text x="48" y="304" fontSize="13" fontWeight="700">W · 270°</text>
                    <text x="300" y="319" fontSize="11" fill="#61766f">Observer</text>
                    <text x="467" y="374" fontSize="11" fill="#61766f">Horizon · 0°</text>
                  </g>
                </svg>
              </div>

              <div className="grid grid-cols-2 border-y border-border/70 bg-background/70" aria-live="polite" aria-atomic="true">
                <div className="px-5 py-4 md:px-7">
                  <div className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Altitude</div>
                  <div className="mt-1 font-serif text-3xl font-bold tabular-nums text-[#24705f]">{altitude}°</div>
                  <p className="mt-0.5 text-xs text-muted-foreground">above the horizon</p>
                </div>
                <div className="border-l border-border/70 px-5 py-4 md:px-7">
                  <div className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">Azimuth</div>
                  <div className="mt-1 font-serif text-3xl font-bold tabular-nums text-[#a66c1d]">{zenith ? "—" : `${azimuth}°`}</div>
                  <p className="mt-0.5 text-xs font-medium text-muted-foreground">{zenith ? "Undefined at zenith" : directionForAzimuth(azimuth)}</p>
                </div>
              </div>

              <div className="space-y-5 px-5 py-5 md:px-7 md:py-6">
                <div>
                  <div className="mb-2 flex items-baseline justify-between gap-3">
                    <label htmlFor="altitude-range" className="text-sm font-bold text-foreground">Altitude <span className="font-normal text-muted-foreground">· how high?</span></label>
                    <output htmlFor="altitude-range" className="min-w-12 text-right font-mono text-sm font-bold tabular-nums text-[#24705f]" aria-live="off">{altitude}°</output>
                  </div>
                  <input
                    id="altitude-range"
                    aria-label="Altitude angle above the horizon"
                    type="range"
                    min="0"
                    max="90"
                    step="1"
                    value={altitude}
                    onChange={(event) => setAltitude(Number(event.currentTarget.value))}
                    className="h-3 w-full cursor-pointer accent-[#24705f] touch-pan-y"
                  />
                  <div className="mt-1 flex justify-between text-[11px] font-semibold text-muted-foreground"><span>0° · Horizon</span><span>45°</span><span>90° · Zenith</span></div>
                </div>
                <div>
                  <div className="mb-2 flex items-baseline justify-between gap-3">
                    <label htmlFor="azimuth-range" className="text-sm font-bold text-foreground">Azimuth <span className="font-normal text-muted-foreground">· which direction?</span></label>
                    <output htmlFor="azimuth-range" className="min-w-12 text-right font-mono text-sm font-bold tabular-nums text-[#a66c1d]" aria-live="off">{azimuth}°</output>
                  </div>
                  <input
                    id="azimuth-range"
                    aria-label="Azimuth clockwise from north"
                    type="range"
                    min="0"
                    max="360"
                    step="1"
                    value={azimuth}
                    onChange={(event) => setAzimuth(Number(event.currentTarget.value))}
                    className="h-3 w-full cursor-pointer accent-[#b87922] touch-pan-y"
                  />
                  <div className="mt-1 flex justify-between text-[11px] font-semibold text-muted-foreground"><span>North · 0°</span><span>East · 90°</span><span>South · 180°</span><span>West · 270°</span><span>North · 360°</span></div>
                </div>

                <div className="border-t border-border/70 pt-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Try a preset star</p>
                    <button
                      type="button"
                      onClick={() => setPreset(45, 135)}
                      aria-label="Reset star to altitude 45 degrees and azimuth 135 degrees"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {presets.map((preset) => {
                      const active = isPresetActive(preset);
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setPreset(preset.altitude, preset.azimuth)}
                          aria-label={`${preset.label}: altitude ${preset.altitude} degrees, azimuth ${preset.azimuth} degrees`}
                          aria-pressed={active}
                          className={`min-h-11 rounded-lg border px-3 py-2 text-left text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            active
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border bg-background text-foreground hover:border-primary/50 hover:bg-muted/60"
                          }`}
                        >
                          <span className="block">{preset.label}{active && <span className="sr-only">, selected</span>}</span>
                          <span className="mt-0.5 block font-mono text-[10px] font-medium opacity-70">{preset.altitude}° / {preset.azimuth}°</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.section>

            <aside className="space-y-5">
              <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm md:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Two angles, one star</p>
                <h2 className="mt-2 text-2xl font-bold text-foreground">How to locate it</h2>
                <ol className="mt-5 space-y-4">
                  {[
                    ["01", "Start facing north", "North is 0° azimuth. The horizon circles all the way around you."],
                    ["02", "Turn clockwise", "Azimuth is compass direction measured clockwise from north: east 90°, south 180°, west 270°."],
                    ["03", "Look up from the horizon", "Altitude is the angle above the horizon. At 0° you are level; at 90° you are looking straight overhead."],
                  ].map(([number, title, detail]) => (
                    <li key={number} className="flex gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary">{number}</span>
                      <div>
                        <h3 className="text-sm font-bold text-foreground">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="rounded-2xl border border-[#d8c79f] bg-[#f4eddb] p-5 md:p-6">
                <div className="flex items-center gap-2 text-[#76541e]">
                  <span className="font-serif text-xl font-bold" aria-hidden="true">90°</span>
                  <p className="text-xs font-bold uppercase tracking-[0.15em]">A special point</p>
                </div>
                <h2 className="mt-2 text-xl font-bold text-[#3e4837]">The zenith</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#59604e]">
                  The zenith is directly overhead. At 90° altitude, every compass direction reaches the same point, so azimuth is undefined.
                </p>
              </section>

              <section className="rounded-2xl border border-secondary/15 bg-secondary p-5 text-secondary-foreground md:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Your turn</p>
                <h2 className="mt-2 text-xl font-bold">Try this position</h2>
                <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/80">
                  Locate a star at <strong className="text-secondary-foreground">30° altitude</strong> and <strong className="text-secondary-foreground">270° azimuth</strong>. Which direction are you facing? What changes if you increase only the altitude?
                </p>
                <button
                  type="button"
                  onClick={() => setAnswerOpen((open) => !open)}
                  aria-expanded={answerOpen}
                  aria-controls="practice-answer"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-between rounded-lg border border-secondary-foreground/20 px-4 text-left text-sm font-bold transition-colors hover:bg-secondary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {answerOpen ? "Hide answer" : "Reveal answer"}
                  <ChevronRight className={`h-4 w-4 transition-transform ${answerOpen ? "rotate-90" : ""}`} aria-hidden="true" />
                </button>
                {answerOpen && (
                  <div id="practice-answer" role="region" aria-label="Practice question answer" className="mt-3 rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/10 p-4 text-sm leading-relaxed text-secondary-foreground/90">
                    You face <strong>west</strong>. Increasing altitude moves the star higher in the sky without changing its compass direction, until it reaches the zenith.
                  </div>
                )}
              </section>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
}
