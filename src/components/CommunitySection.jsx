import { ExternalLink, LifeBuoy } from 'lucide-react';
import {
  CUSTOMER_SUPPORT_URL,
  WHATSAPP_COMMUNITY_URL,
} from '../config/links';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CommunitySection() {
  return (
    <section
      id="community"
      className="border-t border-white/10 bg-[#172235]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#101827] p-6 text-center shadow-2xl sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#FF7900]/15 blur-[90px]"
          />

          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-widest text-[#FFA126] uppercase">
              Join the Community
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
              Connect with learners and creators on WhatsApp
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#B8C2D1]">
              Stay informed on BitToken learning opportunities, creative
              activities, and official CTC community announcements directly in
              the WhatsApp group.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#25D366]/55 bg-[#172235] px-5 py-3 text-sm font-bold whitespace-nowrap text-white shadow-[0_10px_26px_rgba(37,211,102,0.16)] transition-all hover:border-[#25D366] hover:bg-[#1c2940] sm:px-7 sm:py-3.5 sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Join WhatsApp Community</span>
                <ExternalLink
                  className="h-4 w-4 text-[#B8C2D1]"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-[#B8C2D1]">
              <span>Need assistance with onboarding or platform rules?</span>
              <a
                href={CUSTOMER_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 font-semibold text-[#FFA126] underline-offset-4 hover:underline"
              >
                <LifeBuoy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Visit Customer Support</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
