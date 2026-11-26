import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BitTokenCoinBackdrop } from './BitTokenCoinBackdrop';
import { GET_STARTED_URL } from '../config/links';

export function Hero() {
  return (
    <section
      id="home"
      className="hero-grid-pattern relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden bg-[#101827] py-16 sm:py-24"
    >
      <BitTokenCoinBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Eyebrow Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF7900]/35 bg-[#172235]/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FFA126] sm:text-sm">
            <span
              className="h-2 w-2 rounded-full bg-[#FF7900]"
              aria-hidden="true"
            />
            <span>CTC Digital Platform</span>
          </div>

          {/* Primary H1 */}
          <h1 className="font-heading text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            LEARN. CREATE.{' '}
            <span className="text-[#FF7900]">EARN.</span>
          </h1>

          {/* Supporting copy */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8C2D1] sm:text-lg sm:leading-relaxed">
            Learn digital skills, bring your creative ideas to life, and earn
            reward points through eligible activities on BitToken.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={GET_STARTED_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FF7900] px-7 py-3.5 text-base font-bold text-[#101827] shadow-[0_10px_28px_rgba(255,121,0,0.3)] transition-all hover:bg-[#FFA126]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#172235]/85 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-[#FFA126]/60 hover:bg-[#1c2940]"
            >
              <span>Explore How It Works</span>
              <ArrowDownRight className="h-5 w-5 text-[#FFA126]" aria-hidden="true" />
            </a>
          </div>

          {/* Grounded ecosystem summary strip */}
          <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#FFA126] uppercase">
                Ecosystem
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#B8C2D1]">
                Built within CTC for digital learners and creators
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#FFA126] uppercase">
                Participation
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#B8C2D1]">
                Skills, content creation, and community activities
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-[#FFA126] uppercase">
                Rewards
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#B8C2D1]">
                Activity-based reward points governed by rules
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
