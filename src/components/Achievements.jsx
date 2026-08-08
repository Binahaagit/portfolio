import { motion } from "framer-motion";
import { achievements } from "../data/content";

export default function Achievements() {
  if (!achievements || achievements.length === 0) return null;

  return (
    <section className="px-6 md:px-16 py-24 md:py-32 border-t border-line">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="font-mono text-xs tracking-widest2 text-verdigris uppercase mb-4">
          Appendix
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-parchment">Achievements</h2>
      </motion.div>

      <ul className="grid sm:grid-cols-2 gap-8 max-w-3xl">
        {achievements.map((a, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="border-l-2 border-brass pl-5"
          >
            <p className="font-body text-parchment text-lg">{a.title}</p>
            {a.context && (
              <p className="font-mono text-sm text-parchment/50 mt-1">{a.context}</p>
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
