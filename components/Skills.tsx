import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line py-20">
      <p className="mb-3 font-mono text-xs tracking-widest text-accent-2">
        {"// skills"}
      </p>
      <h2 className="mb-10 text-[26px] font-semibold sm:text-[32px]">
        What I work with
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-line bg-ink-2 p-6 transition-all hover:-translate-y-1 hover:border-accent-2"
          >
            <p className="mb-3.5 font-mono text-[11px] uppercase tracking-widest text-accent">
              {group.category}
            </p>
            <div className="flex flex-col gap-2.5">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span>{item.name}</span>
                  <span className="h-1 w-[60px] overflow-hidden rounded-full bg-line">
                    <span
                      className="block h-full rounded-full bg-accent-2"
                      style={{ width: `${item.level}%` }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
