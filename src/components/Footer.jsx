import { ArrowUpRight, LifeBuoy } from 'lucide-react';
import {
  CUSTOMER_SUPPORT_URL,
  GET_STARTED_URL,
  NAV_LINKS,
  WHATSAPP_COMMUNITY_URL,
} from '../config/links';
import { WhatsAppIcon } from './WhatsAppIcon';
import { assetUrl } from '../utils/assetUrl';

const LOGO_SRC = assetUrl('images/bittoken-horizonal-logo.png');

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101827] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label="BitToken Home"
              className="inline-flex min-h-[44px] items-center rounded-lg"
            >
              <img
                src={LOGO_SRC}
                alt="BitToken"
                className="h-8 w-auto shrink-0 object-contain sm:h-9"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8C2D1]">
              Learn. Create. Earn. A digital platform within CTC focused on
              practical skill-building, creative participation, and
              activity-based rewards.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h2 className="font-heading text-sm font-bold tracking-wider text-white uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="-ml-2 inline-flex min-h-[44px] min-w-[44px] items-center rounded-lg px-2 text-sm text-[#B8C2D1] transition-colors hover:text-[#FFA126]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Support links */}
          <div className="md:col-span-4">
            <h2 className="font-heading text-sm font-bold tracking-wider text-white uppercase">
              Community &amp; Support
            </h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#25D366]/40 bg-[#172235] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#25D366]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>WhatsApp Community</span>
              </a>

              <a
                href={CUSTOMER_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-white/15 bg-[#172235] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FFA126]/60"
              >
                <LifeBuoy
                  className="h-4 w-4 shrink-0 text-[#FFA126]"
                  aria-hidden="true"
                />
                <span>Customer Support</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#B8C2D1]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={GET_STARTED_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="-ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-[#FFA126] transition-colors hover:text-white"
              >
                <span>Get Started — Registration</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer bar */}
        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#B8C2D1]">
          <p>
            <strong className="text-white">Platform Notice:</strong> Reward
            eligibility is subject to official BitToken and CTC platform rules.
            Reward points are distinct from BTT tokens and are not guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
}
