import { MessageCircle } from 'lucide-react';
import type { ImageAsset } from '@/types/common';
import { contactHref } from '@/config/site';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { useReveal } from '@/hooks/useReveal';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';

interface CtaBandProps {
  title: string;
  body: string;
  image: ImageAsset;
}

/** Full-bleed closing call to action. */
export function CtaBand({ title, body, image }: CtaBandProps) {
  const reveal = useReveal();
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden">
      <ResponsiveImage image={image} decorative className="absolute inset-0 -z-20 size-full object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40"
      />
      <Container className="py-24 sm:py-32 lg:py-40">
        <div {...reveal} className="max-w-3xl">
          <h2 id="cta-title" className="font-display-tight text-display-xl">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/80">{body}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={contactHref({ interest: 'trial' })} size="lg" arrow>
              Book a free trial
            </ButtonLink>
            <ButtonAnchor
              href={getWhatsAppLink({ intent: 'trial' })}
              size="lg"
              variant="secondary"
              icon={<MessageCircle aria-hidden="true" className="size-4" />}
            >
              Chat on WhatsApp
            </ButtonAnchor>
          </div>
        </div>
      </Container>
    </section>
  );
}
