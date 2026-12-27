import { Download } from 'lucide-react';
import { useLocation } from 'react-router';
import { content } from '@/content';
import { gymConfig } from '@/config/gym.config';
import { Seo } from '@/components/common/Seo';
import { ButtonAnchor } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FranchiseForm } from '@/components/forms/FranchiseForm';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { PageHero } from '@/components/sections/PageHero';
import NotFoundPage from './NotFoundPage';

export default function FranchisePage() {
  const { pathname } = useLocation();
  const { franchise, pageHeroes } = content;
  if (!franchise) return <NotFoundPage />;

  return (
    <>
      <Seo
        title="Franchise"
        description={`Open a ${gymConfig.brand.name} franchise. Brand, training standards and launch support from an established fitness chain.`}
      />
      <PageHero {...pageHeroes.franchise} />

      <Section aria-labelledby="why-title">
        <Container>
          <SectionHeading id="why-title" index={1} eyebrow="Why partner with us" title="A proven model, with support" />
          <div className="mb-14 max-w-3xl space-y-5 text-lg leading-relaxed text-mute">
            {franchise.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <FeatureGrid features={franchise.benefits} columns={3} />
        </Container>
      </Section>

      <Section aria-labelledby="franchise-form-title" tone="raised">
        <Container size="narrow">
          <Eyebrow index={2}>Enquire</Eyebrow>
          <h2 id="franchise-form-title" className="font-display-tight mt-5 mb-4 text-display-lg">
            Request franchise details
          </h2>
          <p className="mb-8 leading-relaxed text-mute">
            Share a few details and the franchise team will get in touch.
          </p>
          {franchise.brochureUrl && (
            <ButtonAnchor
              href={franchise.brochureUrl}
              variant="secondary"
              className="mb-8"
              icon={<Download aria-hidden="true" className="size-4" />}
            >
              Download brochure
            </ButtonAnchor>
          )}
          <FranchiseForm investmentOptions={franchise.investmentOptions} source={pathname} />
        </Container>
      </Section>
    </>
  );
}
