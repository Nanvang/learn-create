import { Info } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Create an account.',
    description:
      'Register on the official BitToken platform and review the platform guidelines.',
  },
  {
    number: '02',
    title: 'Explore available activities.',
    description:
      'Browse current learning modules, creative prompts, and community initiatives available within CTC.',
  },
  {
    number: '03',
    title: 'Participate in eligible activities.',
    description:
      'Complete qualifying tasks, contribute creative work, and engage responsibly with community features.',
  },
  {
    number: '04',
    title: 'Earn and track applicable reward points.',
    description:
      'Monitor reward points credited for qualifying participation according to current platform rules.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-white/10 bg-[#172235]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#FFA126] uppercase">
            How It Works
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
            Four clear steps to participate
          </h2>
          <p className="mt-4 text-base text-[#B8C2D1]">
            Participation follows a transparent process from account setup to
            tracking applicable reward points.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-white/10 bg-[#101827] p-6"
            >
              <span className="font-heading inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF7900]/15 text-sm font-bold text-[#FFA126]">
                {step.number}
              </span>
              <h3 className="font-heading mt-5 text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8C2D1]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Reward Points vs BTT Tokens clarity callout */}
        <div className="mt-10 rounded-2xl border border-[#FF7900]/35 bg-[#101827] p-6 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF7900]/15 text-[#FFA126]">
              <Info className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-white sm:text-lg">
                Reward Points vs. BTT Tokens
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#B8C2D1] sm:text-base">
                Reward points earned on BitToken track qualifying platform
                activity and are <strong className="text-white">distinct from BTT tokens</strong>.
                Eligibility, calculation, and any applicable platform rules are
                determined by official BitToken guidelines, and rewards are{' '}
                <strong className="text-white">not guaranteed</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
