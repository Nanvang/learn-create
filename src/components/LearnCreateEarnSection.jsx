import { Award, BookOpen, PenTool } from 'lucide-react';

const PILLARS = [
  {
    title: 'LEARN',
    description:
      'Develop practical digital skills and explore learning opportunities.',
    icon: BookOpen,
  },
  {
    title: 'CREATE',
    description:
      'Put your skills into practice through content creation and other eligible activities.',
    icon: PenTool,
  },
  {
    title: 'EARN',
    description:
      "Receive reward points for qualifying activities according to BitToken's reward rules.",
    icon: Award,
  },
];

export function LearnCreateEarnSection() {
  return (
    <section id="pillars" className="bg-[#101827] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#FFA126] uppercase">
            Core Journey
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
            Learn. Create. <span className="text-[#FF7900]">Earn.</span>
          </h2>
          <p className="mt-4 text-base text-[#B8C2D1]">
            Three clear stages guide how participants grow skills and contribute
            within the BitToken platform.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#172235] p-6 transition-colors hover:border-[#FF7900]/45 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF7900]/30 bg-[#FF7900]/12 text-[#FFA126]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-sm font-semibold text-[#B8C2D1]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-heading mt-6 text-2xl font-bold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#B8C2D1]">
                    {pillar.description}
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
