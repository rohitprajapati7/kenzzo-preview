import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router';
import { content } from '@/content';
import { gymConfig } from '@/config/gym.config';
import { branchWhatsApp } from '@/utils/branch';
import { getWhatsAppLink, isWhatsAppEnabled } from '@/services/whatsapp/whatsappService';

/** Persistent WhatsApp shortcut. Toggle with `features.floatingWhatsApp`. */
export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  // On a branch page, chat goes to that branch.
  const branch = content.branches.find((b) => b.path === pathname);
  if (!gymConfig.features.floatingWhatsApp || !isWhatsAppEnabled()) return null;
  return (
    <a
      href={
        branch
          ? getWhatsAppLink({ intent: 'branch', branchName: branch.name, number: branchWhatsApp(branch) })
          : getWhatsAppLink()
      }
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-ink-950 shadow-[0_10px_30px_-8px_rgb(37_211_102/0.55)] transition-transform duration-300 ease-out-expo hover:-translate-y-1 sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="size-6" strokeWidth={2} />
      <span className="sr-only">Chat with {branch ? branch.name : 'us'} on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
