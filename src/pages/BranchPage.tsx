import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { content, findBranch } from '@/content';
import { gymConfig } from '@/config/gym.config';
import { paths } from '@/config/site';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { branchTitle, branchWhatsApp } from '@/utils/branch';
import { toTelHref } from '@/utils/format';
import { Seo } from '@/components/common/Seo';
import { ButtonAnchor } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Section } from '@/components/ui/Section';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { BranchesSection } from '@/components/sections/BranchesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { MapEmbed } from '@/components/sections/MapEmbed';
import { PageHero } from '@/components/sections/PageHero';
import { PlansSection } from '@/components/sections/PlansSection';
import { ProgramsSection } from '@/components/sections/ProgramsSection';
import NotFoundPage from './NotFoundPage';

/** Landing page for one branch, served at the branch's own path (e.g. /gym-in-vashi). */
export default function BranchPage({ branchId }: { branchId: string }) {
  const branch = findBranch(branchId);
  if (!branch) return <NotFoundPage />;

  const { programs, plans, faqs, branches } = content;
  const title = branchTitle(branch);
  const nearby = branches.filter((b) => b.city === branch.city && b.id !== branch.id);
  const others = nearby.length > 0 ? nearby : branches.filter((b) => b.id !== branch.id).slice(0, 3);
  const featuredPrograms = programs.filter((p) => p.featured);

  return (
    <>
      <Seo
        title={branch.seoTitle ?? `Gym in ${branch.name}, ${branch.city}`}
        description={
          branch.seoDescription ??
          `${title}: personal training, weight loss, strength and group classes in ${branch.name}, ${branch.city}. Call, WhatsApp or get directions.`
        }
      />
      <PageHero
        eyebrow={branch.name}
        title={title}
        description={`Your ${gymConfig.brand.name} club in ${branch.name}, ${branch.city}.${branch.highlights?.length ? ` ${branch.highlights.join(' · ')}.` : ''}`}
        image={branch.image}
        trail={[{ label: 'Branches', to: paths.branches }]}
      />

      <Section aria-labelledby="visit-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index={1}>Visit</Eyebrow>
            <h2 id="visit-title" className="font-display-tight mt-5 text-display-lg">
              Plan your visit
            </h2>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {branch.address && (
                <div className="flex gap-5 py-6">
                  <dt>
                    <MapPin aria-hidden="true" className="size-5 text-accent" />
                    <span className="sr-only">Address</span>
                  </dt>
                  <dd className="leading-relaxed">{branch.address}</dd>
                </div>
              )}
              <div className="flex gap-5 py-6">
                <dt>
                  <Clock aria-hidden="true" className="size-5 text-accent" />
                  <span className="sr-only">Opening hours</span>
                </dt>
                <dd className="grid flex-1 grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                  {branch.hours.map((h) => (
                    <div key={h.days} className="contents">
                      <span className="text-mute">{h.days}</span>
                      <span>{h.hours}</span>
                    </div>
                  ))}
                </dd>
              </div>
              <div className="flex gap-5 py-6">
                <dt>
                  <Phone aria-hidden="true" className="size-5 text-accent" />
                  <span className="sr-only">Phone</span>
                </dt>
                <dd>
                  <a href={toTelHref(branch.phone)} className="transition-colors hover:text-accent">
                    {branch.phone}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <ButtonAnchor
                href={getWhatsAppLink({ intent: 'branch', branchName: branch.name, number: branchWhatsApp(branch) })}
                variant="whatsapp"
                icon={<MessageCircle aria-hidden="true" className="size-4" />}
              >
                WhatsApp {branch.name}
              </ButtonAnchor>
              <ButtonAnchor
                href={toTelHref(branch.phone)}
                variant="secondary"
                icon={<Phone aria-hidden="true" className="size-4" />}
              >
                Call branch
              </ButtonAnchor>
              <ButtonAnchor
                href={branch.mapsUrl}
                variant="secondary"
                className="sm:col-span-2"
                icon={<Navigation aria-hidden="true" className="size-4" />}
              >
                Get directions
              </ButtonAnchor>
            </div>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed
              title={`Map showing ${title}`}
              mapsUrl={branch.mapsUrl}
              embedUrl={branch.mapEmbedUrl}
              addressLines={branch.address ? [branch.address] : [`${branch.name}, ${branch.city}`]}
            />
          </div>
        </Container>
      </Section>

      <ProgramsSection
        index={2}
        tone="raised"
        programs={featuredPrograms.length ? featuredPrograms : programs.slice(0, 3)}
        title={`Training at ${branch.name}`}
      />
      <PlansSection index={3} plans={plans} />

      <Section aria-labelledby="branch-enquiry-title" tone="raised">
        <Container size="narrow">
          <div id="enquiry">
            <Eyebrow index={4}>Enquiry</Eyebrow>
            <h2 id="branch-enquiry-title" className="font-display-tight mt-5 mb-8 text-display-lg">
              Book a free trial at {branch.name}
            </h2>
            <EnquiryForm initialBranchId={branch.id} initialInterest="trial" source={branch.path} />
          </div>
        </Container>
      </Section>

      <FaqSection index={5} faqs={faqs} />
      <BranchesSection
        index={6}
        tone="raised"
        branches={others}
        filterable={false}
        eyebrow="Nearby"
        title={nearby.length > 0 ? `More clubs in ${branch.city}` : 'Other clubs'}
        description="Your membership details and timings may differ by branch. Ask the team when you visit."
      />
    </>
  );
}
