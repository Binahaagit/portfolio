import { motion } from "framer-motion";
import useDecryptReveal from "../hooks/useDecryptReveal";
import { profile } from "../data/content";

export default function Hero() {
  const { display: firstDisplay } = useDecryptReveal(
    profile.first.toUpperCase(),
    { speed: 30, delay: 250 }
  );

  const { display: lastDisplay } = useDecryptReveal(
    profile.last.toUpperCase(),
    {
      speed: 30,
      delay: 250 + profile.first.length * 30 + 60,
    }
  );

  const metadata = [
    { label: "Degree", value: profile.degree },
    { label: "Institution", value: profile.institution },
    { label: "CGPA", value: profile.cgpa },
    { label: "Focus", value: profile.focus },
  ];

  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-center px-6 md:px-16 pt-24 md:pt-28 pb-16"
      aria-label="Introduction"
    >
      <div className="grid lg:grid-cols-[1fr,auto] gap-12 lg:gap-16 items-end max-w-6xl">
        {/* Left: identity */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs md:text-sm tracking-widest2 text-verdigris uppercase mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-verdigris/60" />
            Transmission 000 — Identity Confirmed
          </motion.p>

          <h1
            className="font-display font-medium text-[15vw] sm:text-[11vw] lg:text-[5.6vw] leading-[0.94] tracking-tight text-parchment"
            aria-label={profile.name}
          >
            <span aria-hidden="true" className="block">{firstDisplay}</span>
            <span aria-hidden="true" className="block text-brass">{lastDisplay}</span>
          </h1>

          {/* These blocks have independent entrances and are never gated
              by the decrypt animation completing. */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="font-mono text-sm md:text-base text-parchment/60 mt-6 tracking-wide"
          >
            {profile.degree.split("—")[1]?.trim() || profile.degree}
            <span className="text-parchment/30 mx-2">/</span>
            {profile.focus}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="font-body text-xl md:text-2xl text-parchment/85 mt-8 max-w-xl leading-relaxed"
          >
            "{profile.statement}"
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="border border-brass text-brass font-mono text-sm tracking-wide px-5 py-3 hover:bg-brass hover:text-ink transition-colors duration-200"
            >
              View Selected Work
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm tracking-wide px-5 py-3 text-parchment/70 hover:text-parchment border border-line hover:border-parchment/40 transition-colors duration-200"
            >
              GitHub ↗
            </a>
          </motion.div>
        </div>

        {/* Right: dossier metadata panel */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="w-full lg:w-72 border border-line bg-panel/50 p-6 shrink-0"
          aria-label="Profile metadata"
        >
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-line">
            <span className="font-mono text-[10px] tracking-widest2 uppercase text-parchment/40">
              File 000
            </span>
            <span className="h-2 w-2 rounded-full bg-verdigris" aria-hidden="true" />
          </div>
          <dl className="space-y-4">
            {metadata.map((row) => (
              <div key={row.label}>
                <dt className="font-mono text-[10px] tracking-widest2 uppercase text-parchment/40 mb-1">
                  {row.label}
                </dt>
                <dd className="font-body text-sm text-parchment/85">{row.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
