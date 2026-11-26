import { ShieldCheck } from 'lucide-react';
import { WHATSAPP_COMMUNITY_URL } from '../config/links';
import { WhatsAppIcon } from './WhatsAppIcon';
import { assetUrl } from '../utils/assetUrl';

const COIN_EMBLEM_SRC = assetUrl('images/bittoken-coin.png');

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#172235]/55 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left editorial copy */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-widest text-[#FFA126] uppercase">
            What Is BitToken?
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
            A skill-first digital platform within CTC
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#B8C2D1] sm:text-lg">
            BitToken is a digital platform within CTC where users can
            participate in eligible activities, engage with community features,
            and earn reward points according to platform rules.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#B8C2D1]">
            Designed around practical learning and creative participation,
            BitToken focuses on building real digital skills and community
            collaboration — without investment-return promises or speculative
            claims.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#25D366]/45 bg-[#101827] px-6 py-3 text-base font-semibold text-white transition-all hover:border-[#25D366] hover:bg-[#172235]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Join Our Community</span>
            </a>
          </div>
        </div>

        {/* Right visual summary card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/12 bg-[#101827] p-6 shadow-xl sm:p-8">
            <div className="flex items-center gap-4">
              <img
                src={COIN_EMBLEM_SRC}
                alt="Approved 3D BitToken coin emblem"
                loading="lazy"
                className="h-14 w-14 shrink-0 object-contain"
              />
              <div>
                <h3 className="font-heading text-lg font-bold text-white">
                  Built for Participation
                </h3>
                <p className="text-sm text-[#B8C2D1]">
                  Clear rules and transparent activity tracking
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-4 border-t border-white/10 pt-6">
              <li className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7900]"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-[#B8C2D1]">
                  <strong className="font-semibold text-white">
                    CTC Ecosystem Alignment:
                  </strong>{' '}
                  Connects structured learning with community engagement.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7900]"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-[#B8C2D1]">
                  <strong className="font-semibold text-white">
                    Rules-Governed Rewards:
                  </strong>{' '}
                  Reward points apply strictly to qualifying activities.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7900]"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-[#B8C2D1]">
                  <strong className="font-semibold text-white">
                    No Financial Promises:
                  </strong>{' '}
                  Built around skills and creative effort, not passive returns.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Ecosystem, Participation and Rewards summary moved below hero */}
      <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-3 sm:gap-8">
          <div className="rounded-xl border border-white/10 bg-[#101827]/70 p-5">
            <dt className="text-xs font-semibold tracking-wider text-[#FFA126] uppercase">
              Ecosystem
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#B8C2D1]">
              Built within CTC for digital learners and creators
            </dd>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101827]/70 p-5">
            <dt className="text-xs font-semibold tracking-wider text-[#FFA126] uppercase">
              Participation
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#B8C2D1]">
              Skills, content creation, and community activities
            </dd>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101827]/70 p-5">
            <dt className="text-xs font-semibold tracking-wider text-[#FFA126] uppercase">
              Rewards
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#B8C2D1]">
              Activity-based reward points governed by rules
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
