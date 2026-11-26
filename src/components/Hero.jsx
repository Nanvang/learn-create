import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { BitTokenCoinBackdrop } from './BitTokenCoinBackdrop';
import { GET_STARTED_URL, WHATSAPP_COMMUNITY_URL } from '../config/links';
import { WhatsAppIcon } from './WhatsAppIcon';
import { assetUrl } from '../utils/assetUrl';

/**
 * BitToken Hero — cinematic 6-scene entrance sequence.
 *
 * Scene 1  Coin slides in from right           ~1.2 s
 * Scene 2  LEARN → CREATE → EARN appear        ~1.5 s
 * Scene 3  EXPLORE tagline fades in            ~0.5 s
 * Scene 4  Get Started glows in                ~0.7 s
 * Scene 5  WhatsApp CTA pulses in              ~0.7 s
 * Scene 6  Discover More arrow drops in        ~0.5 s
 *          Total intro ≈ 5–6 s
 *
 * After the intro the coins idle-loop via BitTokenCoinBackdrop.enter().
 * Buttons and links are always interactive (pointer-events kept on).
 * Reduced-motion: all content visible immediately, no animation.
 */
export function Hero() {
  /* ── refs ─────────────────────────────────────────── */
  const coinRef = useRef(null);        // wrapper div around backdrop — used for entrance
  const backdropRef = useRef(null);    // BitTokenCoinBackdrop forwarded ref
  const wordLearnRef = useRef(null);
  const wordCreateRef = useRef(null);
  const wordEarnRef = useRef(null);
  const exploreRef = useRef(null);
  const getStartedRef = useRef(null);
  const whatsappRef = useRef(null);
  const arrowRef = useRef(null);

  /* ── entrance sequence ────────────────────────────── */
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) {
      // Show everything immediately
      [
        wordLearnRef, wordCreateRef, wordEarnRef,
        exploreRef, getStartedRef, whatsappRef, arrowRef,
      ].forEach((r) => {
        if (r.current) gsap.set(r.current, { opacity: 1, y: 0, scale: 1 });
      });
      backdropRef.current?.enter();
      return;
    }

    // Set initial hidden states
    gsap.set(
      [
        wordLearnRef.current, wordCreateRef.current, wordEarnRef.current,
        exploreRef.current, getStartedRef.current, whatsappRef.current,
        arrowRef.current,
      ].filter(Boolean),
      { opacity: 0 },
    );

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    /* Scene 1 — Primary coin enters from the right */
    // The backdrop's primary coin starts at opacity:0 via inline style.
    // We animate it in here using the coinRef wrapper.
    if (coinRef.current) {
      // Find the primary coin wrapper inside the backdrop
      const primaryCoinEl = coinRef.current.querySelector('div[class*="absolute right"]');
      if (primaryCoinEl) {
        gsap.set(primaryCoinEl, { x: 120, opacity: 0 });
        tl.to(primaryCoinEl, {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power2.out',
        }, 0);
      }
      // Mid and far coins also fade in subtly
      const allCoinDivs = coinRef.current.querySelectorAll('div[style*="opacity: 0"]');
      allCoinDivs.forEach((el, i) => {
        tl.to(el, { opacity: 1, duration: 0.8 }, 0.6 + i * 0.15);
      });
    }

    /* Scene 2 — LEARN → CREATE → EARN */
    tl.fromTo(wordLearnRef.current,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.5 },
      1.0,
    );
    tl.fromTo(wordCreateRef.current,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.5 },
      1.5,
    );
    tl.fromTo(wordEarnRef.current,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.5 },
      2.0,
    );

    /* Scene 3 — EXPLORE */
    tl.fromTo(exploreRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5 },
      2.6,
    );

    /* Scene 4 — Get Started glows in */
    tl.fromTo(getStartedRef.current,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        onComplete() {
          // Brief glow pulse — does not repeat
          if (getStartedRef.current) {
            gsap.fromTo(
              getStartedRef.current,
              { boxShadow: '0 10px 30px rgba(255,121,0,0.25)' },
              {
                boxShadow: '0 10px 48px rgba(255,161,38,0.65)',
                duration: 0.4,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut',
              },
            );
          }
        },
      },
      3.2,
    );

    /* Scene 5 — WhatsApp CTA pulses in */
    tl.fromTo(whatsappRef.current,
      { opacity: 0, x: -12 },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        onComplete() {
          // Icon pulse
          const icon = whatsappRef.current?.querySelector('svg, .whatsapp-icon');
          if (icon) {
            gsap.fromTo(icon,
              { scale: 1 },
              { scale: 1.22, duration: 0.3, yoyo: true, repeat: 3, ease: 'power1.inOut' },
            );
          }
        },
      },
      3.8,
    );

    /* Scene 6 — Discover More arrow drops in */
    tl.fromTo(arrowRef.current,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.5 },
      4.4,
    );

    /* After intro: start idle coin loops */
    tl.call(() => backdropRef.current?.enter(), [], 4.6);

    return () => tl.kill();
  }, []);

  return (
    <section
      id="home"
      className="hero-grid-pattern relative flex min-h-screen items-center overflow-hidden bg-[#101827]"
    >
      {/* Coin backdrop — coinRef wraps it so the entrance can target children */}
      <div ref={coinRef} className="absolute inset-0">
        <BitTokenCoinBackdrop ref={backdropRef} />
      </div>

      {/* ── Hero content — left-weighted column ── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-28 pt-24 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="max-w-xl lg:max-w-2xl">

          {/* ── Headline: three words revealed in sequence ── */}
          <h1
            className="font-heading text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[5.5rem]"
            aria-label="Learn. Create. Earn."
          >
            {/* Each span is independently animated */}
            <span
              ref={wordLearnRef}
              className="block text-white"
              aria-hidden="true"
            >
              LEARN.
            </span>
            <span
              ref={wordCreateRef}
              className="block text-white"
              aria-hidden="true"
            >
              CREATE.
            </span>
            <span
              ref={wordEarnRef}
              className="block text-[#FF7900]"
              aria-hidden="true"
            >
              EARN.
            </span>
          </h1>

          {/* ── Scene 3: EXPLORE tagline ── */}
          <p
            ref={exploreRef}
            className="mt-6 text-base font-medium leading-relaxed text-[#B8C2D1] sm:text-lg"
          >
            <span className="font-bold tracking-wider text-[#FFA126] uppercase">
              EXPLORE
            </span>{' '}
            — discover digital skills, creative activities, and reward points on
            the BitToken platform.
          </p>

          {/* ── CTAs ── */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">

            {/* Scene 4: Get Started */}
            <a
              ref={getStartedRef}
              href={GET_STARTED_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl
                         bg-[#FF7900] px-8 py-3.5
                         text-base font-bold text-[#101827]
                         shadow-[0_12px_32px_rgba(255,121,0,0.30)]
                         transition-all hover:bg-[#FFA126] hover:shadow-[0_16px_40px_rgba(255,121,0,0.45)]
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

            {/* Scene 5: Join Student Community (WhatsApp) */}
            <a
              ref={whatsappRef}
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-2xl
                         border border-[#25D366]/50 bg-[#172235]/90
                         px-6 py-3.5
                         text-base font-semibold text-white
                         transition-all hover:border-[#25D366] hover:bg-[#172235]
                         focus-visible:outline-2 focus-visible:outline-[#25D366]"
            >
              <WhatsAppIcon
                className="whatsapp-icon h-5 w-5 shrink-0 text-[#25D366]"
                aria-hidden="true"
              />
              Join Student Community
            </a>
          </div>

          {/* Scene 6: Discover More arrow */}
          <div ref={arrowRef} className="mt-12">
            <a
              href="#about"
              aria-label="Discover More — scroll to learn about BitToken"
              className="group inline-flex flex-col items-center gap-1.5 text-xs font-semibold tracking-widest text-[#B8C2D1] uppercase transition-colors hover:text-[#FFA126]"
            >
              <span>Discover More</span>
              {/* Animated downward chevron */}
              <svg
                className="h-5 w-5 animate-bounce text-[#FF7900]"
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
