import { content } from '@/content';
import { Seo } from '@/components/common/Seo';
import { CtaBand } from '@/components/sections/CtaBand';
import { FaqSection } from '@/components/sections/FaqSection';
import { PageHero } from '@/components/sections/PageHero';
import { PlanInclusions } from '@/components/sections/PlanInclusions';
import { PlansSection } from '@/components/sections/PlansSection';

export default function MembershipPage() {
  const { plans, planInclusions, membershipFaqs, pageHeroes, home } = content;
  return (
    <>
      <Seo
        title="Membership Plans"
        description="Monthly, quarterly, half-yearly and annual memberships with coaching included. Compare plans and join today."
      />
      <PageHero {...pageHeroes.membership} />
      <PlansSection index={1} plans={plans} footer={<PlanInclusions items={planInclusions} />} />
      <FaqSection index={2} faqs={membershipFaqs} title="Membership questions" tone="raised" />
      <CtaBand {...home.cta} />
    </>
  );
}
