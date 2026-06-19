import { stack } from '@/lib/data';

export default function Hero() {
  return (
    <section className="border-b border-line">
      <div className="bg-navy px-6 py-3 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-slate/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate/60" />
        <span className="font-mono text-xs text-slate ml-2">
          avwoghokoghene.dev
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-16 sm:py-20">
        <p className="font-mono text-xs text-accent mb-3 tracking-wide">
          // frontend developer
        </p>
        <h1 className="text-3xl sm:text-4xl font-medium text-navy mb-3 tracking-tight leading-tight">
          Otemure Avwoghoke George
        </h1>
        <p className="text-base text-slate max-w-md mb-8 leading-relaxed">
          Building fast, accessible web interfaces with React and Next.js
          &mdash; based in Lagos, working with teams anywhere.
        </p>

        <div className="bg-navy rounded-lg px-5 py-3.5 max-w-md">
          <p className="font-mono text-[13px] leading-relaxed">
            <span className="text-live">$ stack --list</span>
            <br />
            <span className="text-gray-200">{stack.join(' \u00b7 ')}</span>
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="text-sm font-medium px-4 py-2 rounded-md bg-navy text-white hover:bg-navy/90 transition-colors"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="text-sm font-medium px-4 py-2 rounded-md border border-line text-navy hover:bg-surface transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
