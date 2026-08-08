import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Flow({ steps }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none"
      aria-hidden="true"
    >
      {steps.map((step, i) => (
        <span key={step} className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-[11px] tracking-wide text-verdigris border border-verdigris/30 px-2.5 py-1 whitespace-nowrap">
            {step}
          </span>
          {i < steps.length - 1 && (
            <span className="text-parchment/25 text-xs">→</span>
          )}
        </span>
      ))}
    </div>
  );
}

function StackTags({ stack }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <span
          key={tech}
          className="font-mono text-[11px] text-parchment/50 border border-line px-2 py-0.5"
        >
          // key: {tech}
        </span>
      ))}
    </div>
  );
}

export default function ProjectCase({ project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const hasExpandable =
    project.technicalDetail || project.highlights?.length > 0 || project.github || project.demo;

  return (
    <div
      className={
        project.featured
          ? "border border-line bg-panel/30 p-6 md:p-10 mb-6"
          : "border-b border-line py-6 md:py-7"
      }
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <span className="font-mono text-xs tracking-widest2 text-brass">
          Case {project.case}
        </span>
        {hasExpandable && (
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            className="font-mono text-[11px] tracking-widest2 uppercase text-parchment/50 hover:text-brass border border-line hover:border-brass px-3 py-1.5 transition-colors duration-200 shrink-0"
          >
            {open ? "Close Case" : "Open Case"}
          </button>
        )}
      </div>

      <h3
        className={
          project.featured
            ? "font-display text-3xl md:text-5xl text-parchment mb-2"
            : "font-display text-2xl md:text-3xl text-parchment mb-1.5"
        }
      >
        {project.name}
      </h3>
      <p
        className={
          project.featured
            ? "font-body text-parchment/70 text-lg mb-5 max-w-2xl"
            : "font-body text-parchment/65 text-base mb-4 max-w-xl"
        }
      >
        {project.subtitle}
      </p>

      {project.featured && (
        <div className="mb-5">
          <Flow steps={project.flow} />
        </div>
      )}

      <StackTags stack={project.stack} />

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-7 mt-7 border-t border-line space-y-6 max-w-2xl">
              <div>
                <p className="font-mono text-[11px] tracking-widest2 uppercase text-parchment/40 mb-2">
                  What it does
                </p>
                <p className="font-body text-parchment/80 leading-relaxed">{project.whatItDoes}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-widest2 uppercase text-parchment/40 mb-2">
                  How it works
                </p>
                <p className="font-body text-parchment/80 leading-relaxed">{project.howItWorks}</p>
              </div>
              {project.technicalDetail && (
                <div>
                  <p className="font-mono text-[11px] tracking-widest2 uppercase text-parchment/40 mb-2">
                    Technical detail
                  </p>
                  <p className="font-body text-parchment/80 leading-relaxed">
                    {project.technicalDetail}
                  </p>
                </div>
              )}
              {project.highlights?.length > 0 && (
                <div>
                  <p className="font-mono text-[11px] tracking-widest2 uppercase text-parchment/40 mb-2">
                    Findings
                  </p>
                  <ul className="space-y-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="font-body text-parchment/80 leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-verdigris"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {(project.github || project.demo) && (
                <div className="flex flex-wrap gap-4 pt-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm text-brass border border-brass px-4 py-2 hover:bg-brass hover:text-ink transition-colors duration-200"
                    >
                      Source ↗
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm text-parchment/70 border border-line px-4 py-2 hover:text-parchment hover:border-parchment/50 transition-colors duration-200"
                    >
                      Live demo ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
