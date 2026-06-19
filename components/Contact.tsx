const links = [
  { label: 'Email', value: 'otemure.avwoghoke@gmail.com', href: 'mailto:otemure.avwoghoke@gmail.com' },
  { label: 'LinkedIn', value: 'https://www.linkedin.com/in/otemure-george-3b28b3154 ', href: 'https://www.linkedin.com/in/otemure-george-3b28b3154/' },
  { label: 'GitHub', value: 'github.com/otemure', href: 'https://github.com/otemure' },
  { label: 'Resume', value: 'Download CV (PDF)', href: '/George Otemure_ Frontend Developer.pdf' },
];

export default function Contact() {
  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-16 sm:py-20">
      <p className="font-mono text-xs text-accent mb-3 tracking-wide">
        // contact
      </p>
      <h2 className="text-2xl font-medium text-navy mb-3 tracking-tight">
        Get in touch
      </h2>
      <p className="text-sm text-slate mb-8 max-w-md leading-relaxed">
        Open to frontend developer roles and freelance React/Next.js work.
        Reach out through any of the channels below.
      </p>

      <div className="border border-line rounded-lg overflow-hidden bg-white">
        <div className="bg-surface px-3 py-2 border-b border-line">
          <span className="font-mono text-xs text-slate">contact.json</span>
        </div>
        <div className="divide-y divide-line">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center justify-between px-4 py-3 hover:bg-surface transition-colors"
            >
              <span className="font-mono text-xs text-slate">
                &quot;{link.label.toLowerCase()}&quot;
              </span>
              <span className="text-sm font-medium text-accent">
                {link.value}
              </span>
            </a>
          ))}
        </div>
      </div>

      <p className="font-mono text-xs text-slate mt-10 text-center">
        Lagos, Nigeria &mdash; {new Date().getFullYear()}
      </p>
    </section>
  );
}
