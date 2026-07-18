import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line py-20">
      <p className="mb-3 font-mono text-xs tracking-widest text-accent-2">
        {"// experience"}
      </p>
      <h2 className="mb-10 text-[26px] font-semibold sm:text-[32px]">
        Where I&apos;ve built
      </h2>
      <div className="ml-1.5 border-l border-line">
        {experience.map((entry, i) => (
          <div key={i} className="relative pb-9 pl-7 last:pb-0">
            <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border-2 border-accent bg-ink" />
            <span className="mb-1 block font-mono text-xs text-accent-2">
              {entry.period}
            </span>
            <h3 className="mb-1 text-[17px] font-semibold">{entry.role}</h3>
            <p className="mb-2.5 text-sm text-slate">{entry.org}</p>
            <ul className="max-w-[620px] list-disc space-y-1.5 pl-[18px] text-[14.5px] text-slate">
              {entry.points.map((point, j) => (
                <li key={j}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
