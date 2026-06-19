import { experience } from '@/lib/data';

export default function About() {
  return (
    <section className="bg-surface border-y border-line">
      <div className="max-w-3xl mx-auto px-6 py-16 sm:py-20">
        <p className="font-mono text-xs text-accent mb-3 tracking-wide">
          // about
        </p>
        <h2 className="text-2xl font-medium text-navy mb-8 tracking-tight">
          Background
        </h2>

        <div className="space-y-8">
          {experience.map((item) => (
            <div
              key={item.role + item.org}
              className="grid sm:grid-cols-[1fr_2fr] gap-4 sm:gap-8"
            >
              <div>
                <p className="text-sm font-medium text-navy">{item.role}</p>
                <p className="text-sm text-slate">{item.org}</p>
                <p className="font-mono text-xs text-slate mt-1">
                  {item.period}
                </p>
              </div>
              <ul className="space-y-2">
                {item.points.map((point, i) => (
                  <li
                    key={i}
                    className="text-[13px] text-slate leading-relaxed pl-4 border-l border-line"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
