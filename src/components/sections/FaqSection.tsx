import { MessageCircle } from 'lucide-react';
import type { Faq } from '@/types/content';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { useReveal } from '@/hooks/useReveal';
import { Accordion } from '@/components/ui/Accordion';
import { ButtonAnchor } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Section } from '@/components/ui/Section';

interface FaqSectionProps {
  faqs: Faq[];
  index?: number;
  title?: string;
  tone?: 'default' | 'raised';
}

export function FaqSection({ faqs, index, title = 'Questions, answered', tone }: FaqSectionProps) {
  const reveal = useReveal();
  if (faqs.length === 0) return null;
  return (
    <Section aria-labelledby="faq-title" tone={tone}>
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div {...reveal} className="lg:col-span-5">
          <Eyebrow index={index}>FAQ</Eyebrow>
          <h2 id="faq-title" className="font-display-tight mt-5 text-display-lg">
            {title}
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-mute">
            Can’t find what you are looking for? Message our team and we will get back to you quickly.
          </p>
          <ButtonAnchor
            href={getWhatsAppLink()}
            variant="secondary"
            className="mt-8"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            Ask on WhatsApp
          </ButtonAnchor>
        </div>
        <div className="lg:col-span-7">
          <Accordion
            items={faqs.map((f) => ({ id: f.id, title: f.question, content: f.answer }))}
            defaultOpenId={faqs[0]?.id}
          />
        </div>
      </Container>
    </Section>
  );
}
