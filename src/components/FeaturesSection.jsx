import { ArrowLeftRight, Award, Layers, Users } from 'lucide-react';

const FEATURES = [
  {
    title: 'Digital rewards',
    description:
      'Earn and track activity-based reward points inside the platform when participating in qualifying tasks under official rules.',
    icon: Award,
  },
  {
    title: 'Community activities',
    description:
      'Engage with CTC peer discussions, guided learning cohorts, and collaborative community events.',
    icon: Users,
  },
  {
    title: 'Content creation opportunities',
    description:
      'Apply digital skills by producing creative media, educational posts, and eligible community contributions.',
    icon: Layers,
  },
  {
    title: 'P2P features',
    description:
      'Access peer-to-peer platform interactions structured around community utility and BitToken guidelines.',
    icon: ArrowLeftRight,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-[#101827] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#FFA126] uppercase">
            Platform Features
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
            Designed around practical community utility
          </h2>
          <p className="mt-4 text-base text-[#B8C2D1]">
            Core capabilities aligned with BitToken&apos;s skill-building and
            activity-based participation model.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="flex items-start gap-5 rounded-2xl border border-white/10 bg-[#172235] p-6 transition-colors hover:border-[#FF7900]/45 sm:p-7"
              >
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF7900]/30 bg-[#FF7900]/12 text-[#FFA126]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#B8C2D1]">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
