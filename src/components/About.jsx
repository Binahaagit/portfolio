import { motion } from "framer-motion";
import { about } from "../data/content";

export default function About() {
  return (
    <section id="about" className="px-6 md:px-16 py-24 md:py-32 border-t border-line">
      <div className="max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs tracking-widest2 text-verdigris uppercase mb-4"
        >
          {about.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-4xl md:text-5xl text-parchment mb-10"
        >
          {about.title}
        </motion.h2>
        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="font-body text-parchment/75 text-lg leading-relaxed"
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
