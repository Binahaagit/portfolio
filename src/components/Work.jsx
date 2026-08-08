import { motion } from "framer-motion";
import { projects } from "../data/content";
import ProjectCase from "./ProjectCase";

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="px-6 md:px-16 py-24 md:py-32 border-t border-line">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-14 md:mb-16"
      >
        <p className="font-mono text-xs tracking-widest2 text-verdigris uppercase mb-4">
          Case 002
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-parchment mb-4">
          Selected Work
        </h2>
        <p className="font-body text-parchment/60 max-w-xl">
          Six case files. Each one starts as complex or unclear information
          and ends as something structured enough to act on.
        </p>
      </motion.div>

      <p className="font-mono text-[11px] tracking-widest2 uppercase text-brass mb-6">
        Featured
      </p>
      <div className="mb-16 md:mb-20">
        {featured.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <ProjectCase project={project} />
          </motion.div>
        ))}
      </div>

      <p className="font-mono text-[11px] tracking-widest2 uppercase text-parchment/40 mb-2">
        Also Built
      </p>
      <div>
        {secondary.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
          >
            <ProjectCase project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
