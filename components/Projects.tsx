import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="work" className="border-b border-line py-20">
      <p className="mb-3 font-mono text-xs tracking-widest text-accent-2">
        {"// selected work"}
      </p>
      <h2 className="mb-10 text-[26px] font-semibold sm:text-[32px]">
        Projects
      </h2>
      <div className="space-y-5">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.link}
            className={`block rounded-2xl border bg-ink-2 p-7 transition-colors hover:border-accent ${
              project.featured ? "border-accent" : "border-line"
            }`}
          >
            {project.featured && (
              <p className="mb-2.5 font-mono text-[10.5px] tracking-wider text-accent">
                ★ FLAGSHIP PROJECT
              </p>
            )}
            <div className="mb-3 flex flex-wrap items-start justify-between gap-4">
              <h3 className="font-display text-xl font-semibold">
                {project.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-accent-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <p className="max-w-[660px] text-[14.5px] text-slate">
              {project.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
