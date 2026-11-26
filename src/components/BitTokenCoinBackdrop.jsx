import { forwardRef, useImperativeHandle, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { assetUrl } from '../utils/assetUrl';

const COIN_SRC = assetUrl('images/bittoken-coin.png');

/**
 * Three-layer BitToken coin backdrop.
 *
 * Ref API: { enter() } — call after the main intro sequence to start
 *           the continuous idle loops.
 *
 * The entrance itself is driven by the Hero GSAP timeline so the two
 * systems stay in sync.  The idle loops start automatically after
 * `enter()` is invoked.
 */
export const BitTokenCoinBackdrop = forwardRef(function BitTokenCoinBackdrop(
  _props,
  ref,
) {
  const containerRef = useRef(null);
  const primaryRef = useRef(null);   // large right-side hero coin
  const midRef = useRef(null);       // medium coin top-right background
  const farRef = useRef(null);       // small distant coin top-left

  // Expose an enter() handle so Hero.jsx can fire idle loops
  useImperativeHandle(ref, () => ({
    enter() {
      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      if (prefersReduced) return;

      // Primary coin: slow vertical float + gentle breathing
      if (primaryRef.current) {
        gsap.to(primaryRef.current, {
          y: -22,
          scale: 1.03,
          duration: 5.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Mid coin: curved arc path
      if (midRef.current) {
        const tl = gsap.timeline({
          repeat: -1,
          defaults: { ease: 'sine.inOut' },
        });
        tl.to(midRef.current, { x: 18, y: -14, rotation: 5, duration: 4.5 })
          .to(midRef.current, { x: 28, y: 8, rotation: 8, duration: 4.5 })
          .to(midRef.current, { x: 10, y: 20, rotation: 3, duration: 4.5 })
          .to(midRef.current, { x: 0, y: 0, rotation: 0, duration: 4.5 });
      }

      // Far coin: slow pendulum tilt
      if (farRef.current) {
        gsap.fromTo(
          farRef.current,
          { rotation: -10 },
          {
            rotation: 10,
            duration: 9,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }
    },
  }));

  // Reduced-motion fallback: expose refs so Hero can still target them
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!prefersReduced) return;
    // Show all coins immediately at full opacity — no animation
    [primaryRef, midRef, farRef].forEach((r) => {
      if (r.current) gsap.set(r.current, { opacity: 1, x: 0, y: 0 });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Ambient orange glow — right */}
      <div className="absolute -top-20 right-[-5%] h-[480px] w-[480px] rounded-full bg-[#FF7900]/14 blur-[130px] sm:h-[600px] sm:w-[600px]" />
      {/* Ambient cool shadow — left */}
      <div className="absolute bottom-[-15%] left-[-8%] h-[360px] w-[360px] rounded-full bg-[#172235] blur-[90px] sm:h-[480px] sm:w-[480px]" />

      {/* ── Coin 1: Primary large hero coin — right side ── */}
      <div
        ref={primaryRef}
        style={{ opacity: 0 }}
        className="absolute right-[-2rem] bottom-[2%]
                   w-52 sm:right-[3%] sm:bottom-[8%] sm:w-72
                   md:right-[5%] md:bottom-[10%] md:w-80
                   lg:right-[6%] lg:bottom-[8%] lg:w-[26rem]"
      >
        <img
          src={COIN_SRC}
          alt=""
          width={416}
          height={380}
          className="h-auto w-full drop-shadow-[0_32px_64px_rgba(255,121,0,0.30)]"
          loading="eager"
        />
      </div>

      {/* ── Coin 2: Medium midground coin — upper right ── */}
      <div
        ref={midRef}
        style={{ opacity: 0 }}
        className="absolute top-[8%] right-[4%]
                   w-20 sm:top-[12%] sm:right-[20%] sm:w-28
                   lg:top-[14%] lg:right-[34%] lg:w-36"
      >
        <img
          src={COIN_SRC}
          alt=""
          width={144}
          height={132}
          className="h-auto w-full blur-[0.5px] drop-shadow-[0_14px_28px_rgba(0,0,0,0.5)] opacity-55"
          loading="eager"
        />
      </div>

      {/* ── Coin 3: Small far-background coin — upper left ── */}
      <div
        ref={farRef}
        style={{ opacity: 0 }}
        className="absolute top-[16%] left-[-1.5rem]
                   w-16 sm:top-[18%] sm:left-[2%] sm:w-20
                   lg:left-[3%] lg:w-24"
      >
        <img
          src={COIN_SRC}
          alt=""
          width={96}
          height={88}
          className="h-auto w-full blur-[2px] opacity-30"
          loading="eager"
        />
      </div>

      {/* Text-side protective gradient so headline contrast never drops */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(16,24,39,0.92) 0%, rgba(16,24,39,0.65) 50%, rgba(16,24,39,0.18) 100%)',
        }}
      />
    </div>
  );
});
