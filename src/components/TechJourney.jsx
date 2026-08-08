import { motion } from "framer-motion";
import { skillGroups } from "../data/content";

export default function TechJourney() {
  return (
    <section id="journey" className="px-6 md:px-16 py-24 md:py-32 border-t border-line">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-14 md:mb-16"
      >
        <p className="font-mono text-xs tracking-widest2 text-verdigris uppercase mb-4">
          Case 003
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-parchment mb-4">
          The Key Ring
        </h2>
        <p className="font-body text-parchment/60 max-w-xl">
          Every cipher needs a key. These are the ones I reach for most —
          grouped by what they unlock, not ranked by how well I know them.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: gi * 0.06 }}
          >
            <p className="font-mono text-xs tracking-widest2 uppercase text-brass mb-4 flex items-center gap-2">
              <span className="text-parchment/40">{group.key}</span> {group.label}
            </p>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="font-body text-parchment/80 text-lg border-b border-line/60 pb-2 hover:text-parchment hover:border-verdigris/60 transition-colors duration-200 hover:pl-2"
                  style={{ transitionProperty: "color, border-color, padding" }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
