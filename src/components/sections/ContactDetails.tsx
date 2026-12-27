import type { ReactNode } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { gymConfig } from '@/config/gym.config';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { formatAddressLines, toTelHref } from '@/utils/format';
import { ButtonAnchor } from '@/components/ui/Button';
import { SocialLinks } from '@/components/ui/SocialLinks';

function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-5 border-t border-line py-6">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-xs border border-line-strong text-accent"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="eyebrow text-mute">{label}</h3>
        <div className="mt-2 text-bone">{children}</div>
      </div>
    </div>
  );
}

const iconClass = 'size-5';

/** showLocation=false hides address and hours (multi-branch gyms list those per branch). */
export function ContactDetails({ showLocation = true }: { showLocation?: boolean }) {
  const { contact, hours } = gymConfig;
  return (
    <div>
      {showLocation && (
        <DetailRow icon={<MapPin className={iconClass} />} label="Address">
          <address className="not-italic leading-relaxed">
            {formatAddressLines(contact.address).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </DetailRow>
      )}
      <DetailRow icon={<Phone className={iconClass} />} label="Phone">
        <a href={toTelHref(contact.phone)} className="transition-colors hover:text-accent">
          {contact.phone}
        </a>
      </DetailRow>
      <DetailRow icon={<Mail className={iconClass} />} label="Email">
        <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-accent">
          {contact.email}
        </a>
      </DetailRow>
      {showLocation && (
        <DetailRow icon={<Clock className={iconClass} />} label="Opening hours">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
            {hours.map((h) => (
              <div key={h.days} className="contents">
                <dt className="text-mute">{h.days}</dt>
                <dd>{h.hours}</dd>
              </div>
            ))}
          </dl>
        </DetailRow>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
        <ButtonAnchor
          href={getWhatsAppLink()}
          variant="whatsapp"
          icon={<MessageCircle aria-hidden="true" className="size-4" />}
        >
          WhatsApp us
        </ButtonAnchor>
        <SocialLinks />
      </div>
    </div>
  );
}
