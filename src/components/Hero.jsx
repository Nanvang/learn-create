import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BitTokenCoinBackdrop } from './BitTokenCoinBackdrop';
import { GET_STARTED_URL, WHATSAPP_COMMUNITY_URL } from '../config/links';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * BitToken Hero — Continuous coin backdrop + slower repeating headline loop.
 *
 * - Coins: 4.6s – 6.4s continuous sweeping loops (BitTokenCoinBackdrop).
 * - Headline sequence: LEARN. → CREATE. → EARN. → EXPLORE.
 *   Initial reveal followed by a 10.5s continuous staggered wave loop that
 *   never hides all text simultaneously and never hides the CTA buttons.
 * - Buttons stay visible & interactive; Get Started glows and WhatsApp icon
 *   pulses as each cycle reaches the CTA phase.
 * - Pauses animations via IntersectionObserver when hero is out of viewport.
 */
export function Hero() {
  const sectionRef = useRef(null);
  const backdropRef = useRef(null);
  const wordLearnRef = useRef(null);
  const wordCreateRef = useRef(null);
  const wordEarnRef = useRef(null);
  const exploreRef = useRef(null);
  const getStartedRef = useRef(null);
  const whatsappRef = useRef(null);
  const arrowRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) {
      return undefined;
    }

    const words = [
      wordLearnRef.current,
      wordCreateRef.current,
      wordEarnRef.current,
      exploreRef.current,
    ].filter(Boolean);

    // Initial entrance timeline (~2.8s), then starts the 10.5s repeating headline loop
    const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    introTl
      .fromTo(
        wordLearnRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55 },
        0.15,
      )
      .fromTo(
        wordCreateRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55 },
        0.75,
      )
      .fromTo(
        wordEarnRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55 },
        1.35,
      )
      .fromTo(
        exploreRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55 },
        1.95,
      );

    // 10.5-second repeating headline + CTA emphasis loop
    // Never hides all text at once: each word softly dips & rises in turn
    const loopTl = gsap.timeline({
      repeat: -1,
      paused: true,
    });

    // Hold readable state at start of each cycle (2.2s)
    loopTl.to({}, { duration: 2.2 });

    // Staggered wave across LEARN → CREATE → EARN → EXPLORE (4 x ~1.4s, overlapped)
    words.forEach((el, idx) => {
      const startAt = 2.2 + idx * 1.25;
      loopTl
        .to(
          el,
          {
            opacity: 0.22,
            y: -8,
            duration: 0.55,
            ease: 'power2.in',
          },
          startAt,
        )
        .to(
          el,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
          },
          startAt + 0.55,
        );
    });

    // CTA emphasis phase (~7.5s into the 10.5s cycle) — buttons never disappear
    const ctaAt = 7.3;
    if (getStartedRef.current) {
      loopTl.fromTo(
        getStartedRef.current,
        { boxShadow: '0 12px 32px rgba(255,121,0,0.30)' },
        {
          boxShadow: '0 12px 46px rgba(255,161,38,0.72)',
          duration: 0.45,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut',
        },
        ctaAt,
      );
    }

    const waIcon = whatsappRef.current?.querySelector('.whatsapp-icon');
    if (waIcon) {
      loopTl.fromTo(
        waIcon,
        { scale: 1 },
        {
          scale: 1.24,
          duration: 0.3,
          yoyo: true,
          repeat: 3,
          ease: 'power1.inOut',
        },
        ctaAt + 0.8,
      );
    }

    // Pad end of cycle so total loop duration = 10.5s
    loopTl.to({}, { duration: Math.max(0.1, 10.5 - loopTl.duration()) });

    introTl.call(() => {
      loopTl.play(0);
    });

    // Gentle continuous downward motion for Discover More arrow
    const arrowTween = arrowRef.current
      ? gsap.to(arrowRef.current, {
          y: 7,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      : null;

    // Pause animations when hero scrolls out of viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          introTl.resume();
          if (introTl.progress() === 1) loopTl.resume();
          arrowTween?.resume();
          backdropRef.current?.resume();
        } else {
          introTl.pause();
          loopTl.pause();
          arrowTween?.pause();
          backdropRef.current?.pause();
        }
      },
      { threshold: 0.05 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      introTl.kill();
      loopTl.kill();
      arrowTween?.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-grid-pattern relative flex min-h-screen items-center overflow-hidden bg-[#101827]"
    >
      <BitTokenCoinBackdrop ref={backdropRef} />

      {/* Hero content — left-weighted column */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-28 pt-24 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Headline: three words animated in sequence */}
          <h1
            className="font-heading text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[5.5rem]"
            aria-label="Learn. Create. Earn."
          >
            <span
              ref={wordLearnRef}
              className="block text-white will-change-transform"
              aria-hidden="true"
            >
              LEARN.
            </span>
            <span
              ref={wordCreateRef}
              className="block text-white will-change-transform"
              aria-hidden="true"
            >
              CREATE.
            </span>
            <span
              ref={wordEarnRef}
              className="block text-[#FF7900] will-change-transform"
              aria-hidden="true"
            >
              EARN.
            </span>
          </h1>

          {/* Supporting EXPLORE line */}
          <p
            ref={exploreRef}
            className="mt-6 text-base font-medium leading-relaxed text-[#B8C2D1] will-change-transform sm:text-lg"
          >
            <span className="font-bold tracking-wider text-[#FFA126] uppercase">
              EXPLORE.
            </span>{' '}
            Discover digital skills, creative activities, and reward points on
            the BitToken platform.
          </p>

          {/* CTAs — always visible & clickable */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <a
              ref={getStartedRef}
              href={GET_STARTED_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl
                         bg-[#FF7900] px-8 py-3.5
                         text-base font-bold text-[#101827]
                         shadow-[0_12px_32px_rgba(255,121,0,0.30)]
                         transition-colors hover:bg-[#FFA126]
                         focus-visible:outline-2 focus-visible:outline-[#FFA126]"
            >
              Get Started
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              ref={whatsappRef}
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-2xl
                         border border-[#25D366]/50 bg-[#172235]/90
                         px-6 py-3.5
                         text-base font-semibold text-white
                         transition-colors hover:border-[#25D366] hover:bg-[#172235]
                         focus-visible:outline-2 focus-visible:outline-[#25D366]"
            >
              <WhatsAppIcon
                className="whatsapp-icon h-5 w-5 shrink-0 text-[#25D366]"
                aria-hidden="true"
              />
              Join Student Community
            </a>
          </div>

          {/* Discover More arrow */}
          <div className="mt-12">
            <a
              href="#about"
              aria-label="Discover More — scroll to learn about BitToken"
              className="group inline-flex flex-col items-center gap-1.5 text-xs font-semibold tracking-widest text-[#B8C2D1] uppercase transition-colors hover:text-[#FFA126]"
            >
              <span>Discover More</span>
              <svg
                ref={arrowRef}
                className="h-5 w-5 text-[#FF7900] will-change-transform"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 8l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
