import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { content, hasBranches } from '@/content';
import { gymConfig } from '@/config/gym.config';
import { navItems, paths } from '@/config/site';
import { formatAddressLines, toTelHref } from '@/utils/format';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { Container } from '@/components/ui/Container';
import { Logo } from './Logo';

const linkClass = 'text-mute transition-colors duration-300 hover:text-bone';

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 text-bone">{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  const { brand, contact, hours, features } = gymConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink-950">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs leading-relaxed text-mute">
              {brand.tagline}. Coach-led training for people who want real results.
            </p>
            <SocialLinks className="mt-8" />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <FooterColumn title="Explore">
              <ul className="space-y-3">
                <li>
                  <Link to={paths.home} className={linkClass}>
                    Home
                  </Link>
                </li>
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            {hasBranches ? (
              <FooterColumn title="Branches">
                <ul className="space-y-3">
                  {content.branches.map((b) => (
                    <li key={b.id}>
                      <Link to={b.path} className={'text-sm ' + linkClass}>
                        {b.name}
                        <span className="text-mute/70"> · {b.city}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            ) : (
              <FooterColumn title="Opening hours">
                <dl className="space-y-3">
                  {hours.map((h) => (
                    <div key={h.days}>
                      <dt className="text-sm text-bone">{h.days}</dt>
                      <dd className="text-sm text-mute">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </FooterColumn>
            )}

            <FooterColumn title={hasBranches ? 'Contact' : 'Visit & contact'}>
              <address className="space-y-4 not-italic">
                {!hasBranches && (
                  <p className="flex gap-3 text-sm text-mute">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>
                      {formatAddressLines(contact.address).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </p>
                )}
                <p>
                  <a href={toTelHref(contact.phone)} className={`flex items-center gap-3 text-sm ${linkClass}`}>
                    <Phone aria-hidden="true" className="size-4 shrink-0 text-accent" />
                    {contact.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className={`flex items-center gap-3 text-sm break-all ${linkClass}`}
                  >
                    <Mail aria-hidden="true" className="size-4 shrink-0 text-accent" />
                    {contact.email}
                  </a>
                </p>
              </address>
            </FooterColumn>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="font-display-tight mt-16 select-none overflow-hidden text-[clamp(4rem,17vw,16rem)] leading-[0.8] text-outline opacity-25"
        >
          {brand.name}
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name}. All rights reserved.
            {features.demoMode && !features.demoNotice && (
              <span className="block sm:ml-2 sm:inline">
                Demo website · prices, figures and profiles are sample content.
              </span>
            )}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 uppercase tracking-[0.14em] transition-colors hover:text-bone"
          >
            Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
