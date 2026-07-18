export default function About() {
  return (
    <section id="about" className="border-b border-line py-20">
      <p className="mb-3 font-mono text-xs tracking-widest text-accent-2">
        {"// about"}
      </p>
      <h2 className="mb-10 max-w-[640px] text-[26px] font-semibold sm:text-[32px]">
        A frontend engineer who cares as much about maintainability as
        pixels.
      </h2>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-14">
        <div className="space-y-4 text-[15.5px] text-slate">
          <p>
            I&apos;ve been building with React since 2021 — starting in
            enterprise software, where a broken edge case costs someone a
            deal, not just a bug ticket, and continuing into independent
            product work where I own every decision from schema to deploy.
          </p>
          <p>
            My focus is React and the MERN stack: clean component
            architecture, predictable state management, and interfaces that
            make complex workflows feel simple.
          </p>
        </div>
        <div className="space-y-4 text-[15.5px] text-slate">
          <p>
            I&apos;m methodical about performance and build hygiene — the
            kind of work that doesn&apos;t show up in a screenshot but is
            the difference between a demo and a product.
          </p>
          <div className="mt-6 flex flex-wrap gap-8">
            <Stat value="4+ yrs" label="BUILDING WITH REACT" />
            <Stat value="60→85+" label="LIGHTHOUSE SCORE LIFTED" />
            <Stat value="30%" label="LOAD TIME CUT" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <b className="block font-display text-[26px] text-accent">{value}</b>
      <span className="font-mono text-[11px] text-slate-dim">{label}</span>
    </div>
  );
}
