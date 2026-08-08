import { motion } from "framer-motion";
import { profile, contact } from "../data/content";

export default function Contact() {
  const hasEmail = Boolean(profile.email);
  const hasLinkedin = Boolean(profile.linkedin);

  return (
    <section
      id="contact"
      className="px-6 md:px-16 py-28 md:py-40 border-t border-line relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <p className="font-mono text-xs tracking-widest2 text-verdigris uppercase mb-6">
          Case 005
        </p>
        <h2 className="font-display text-5xl md:text-7xl text-parchment mb-8 leading-[0.98]">
          {contact.heading}
        </h2>
        <p className="font-body text-lg text-parchment/70 max-w-xl mb-12 leading-relaxed">
          {contact.body}
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          {hasEmail && (
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-sm tracking-wide px-6 py-4 bg-brass text-ink hover:bg-parchment transition-colors duration-200 text-center"
            >
              Email
            </a>
          )}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={`font-mono text-sm tracking-wide px-6 py-4 transition-colors duration-200 text-center ${
              hasEmail
                ? "border border-line text-parchment/80 hover:text-parchment hover:border-parchment/50"
                : "bg-brass text-ink hover:bg-parchment"
            }`}
          >
            GitHub ↗
          </a>
          {hasLinkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm tracking-wide px-6 py-4 border border-line text-parchment/80 hover:text-parchment hover:border-parchment/50 transition-colors duration-200 text-center"
            >
              LinkedIn ↗
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
