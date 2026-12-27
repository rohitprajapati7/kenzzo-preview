import { useLocation, useSearchParams } from 'react-router';
import { content, findBranch, hasBranches } from '@/content';
import { gymConfig } from '@/config/gym.config';
import { formatAddressLines } from '@/utils/format';
import { Seo } from '@/components/common/Seo';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Section } from '@/components/ui/Section';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { ContactDetails } from '@/components/sections/ContactDetails';
import { BranchesSection } from '@/components/sections/BranchesSection';
import { MapEmbed } from '@/components/sections/MapEmbed';
import { PageHero } from '@/components/sections/PageHero';

export default function ContactPage() {
  const [params] = useSearchParams();
  const { pathname, search } = useLocation();
  const branchParam = params.get('branch');
  const initialBranchId = branchParam && findBranch(branchParam) ? branchParam : undefined;
  const { brand, contact } = gymConfig;

  return (
    <>
      <Seo
        title="Contact Us"
        description="Book a free trial, ask about membership or visit us. Find our address, phone number and opening hours."
      />
      <PageHero {...content.pageHeroes.contact} />

      <Section aria-label="Contact details and enquiry form">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index={1}>Get in touch</Eyebrow>
            <h2 className="font-display-tight mt-5 mb-10 text-display-lg">
              {hasBranches ? 'Talk to us' : 'Visit the club'}
            </h2>
            <ContactDetails showLocation={!hasBranches} />
          </div>

          <div id="enquiry" className="lg:col-span-7">
            <div className="rounded-xs border border-line bg-ink-900 p-6 sm:p-10">
              <Eyebrow index={2}>Enquiry</Eyebrow>
              <h2 className="font-display-tight mt-5 mb-8 text-display-md">Send us a message</h2>
              {/* Remount when the query string changes so pre-selection follows the URL */}
              <EnquiryForm
                key={search}
                initialInterest={params.get('interest')}
                initialPlanId={params.get('plan')}
                initialProgramId={params.get('program')}
                initialBranchId={initialBranchId}
                source={pathname}
              />
            </div>
          </div>
        </Container>
      </Section>

      {hasBranches ? (
        <BranchesSection index={3} tone="raised" branches={content.branches} title="Find your nearest club" />
      ) : (
        <Section aria-label="Map" spacing="none" className="pb-20 sm:pb-24 lg:pb-32">
          <Container>
            <MapEmbed
              title={`Map showing the location of ${brand.name}`}
              mapsUrl={contact.mapsUrl}
              embedUrl={contact.mapEmbedUrl}
              addressLines={formatAddressLines(contact.address)}
            />
          </Container>
        </Section>
      )}
    </>
  );
}
