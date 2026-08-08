import { motion } from "framer-motion";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="px-6 md:px-16 py-24 md:py-32 border-t border-line">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-14 md:mb-16"
      >
        <p className="font-mono text-xs tracking-widest2 text-verdigris uppercase mb-4">
          Case 004
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-parchment mb-4">
          The Dossier
        </h2>
        <p className="font-body text-parchment/60 max-w-xl">
          Time spent working inside real systems, not just building my own.
        </p>
      </motion.div>

      <div className="space-y-10 max-w-3xl">
        {experience.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="border-l-2 border-line pl-6 relative"
          >
            <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-brass" />
            {entry.period && (
              <p className="font-mono text-xs tracking-widest2 uppercase text-parchment/45 mb-2">
                {entry.period}
              </p>
            )}
            <h3 className="font-display text-2xl text-parchment mb-1">{entry.role}</h3>
            {entry.org && (
              <p className="font-mono text-sm text-verdigris mb-3">{entry.org}</p>
            )}
            <p className="font-body text-parchment/75 leading-relaxed">{entry.summary}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
