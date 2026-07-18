import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <p className="mb-3 font-mono text-xs tracking-widest text-accent-2">
        {"// contact"}
      </p>
      <h2 className="mb-7 max-w-[640px] text-[26px] font-semibold sm:text-[32px]">
        Open to frontend, MERN, and React roles — India or remote.{" "}
        <span className="text-slate">Let&apos;s talk.</span>
      </h2>
      <div className="flex flex-wrap gap-3.5">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-6 py-3.5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-[#DBAE66]"
        >
          Email me →
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          LinkedIn
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
