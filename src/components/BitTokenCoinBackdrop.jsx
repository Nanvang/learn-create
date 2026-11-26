import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Animated background featuring three instances of the approved 3D BitToken coin PNG
 * positioned behind hero content at varied depths, scales, and subtle motion paths.
 */
export function BitTokenCoinBackdrop() {
  const containerRef = useRef(null);
  const floatCoinRef = useRef(null);
  const curveCoinRef = useRef(null);
  const rotateCoinRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !containerRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Coin 1: Slow vertical float with slight breathing scale
      if (floatCoinRef.current) {
        gsap.to(floatCoinRef.current, {
          y: -18,
          scale: 1.025,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Coin 2: Gentle curved arc path using smooth phase-offset motion
      if (curveCoinRef.current) {
        const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } });
        tl.to(curveCoinRef.current, {
          x: 22,
          y: -16,
          rotation: 4,
          duration: 4.2,
        })
          .to(curveCoinRef.current, {
            x: 34,
            y: 6,
            rotation: 7,
            duration: 4.2,
          })
          .to(curveCoinRef.current, {
            x: 12,
            y: 18,
            rotation: 2,
            duration: 4.2,
          })
          .to(curveCoinRef.current, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 4.2,
          });
      }

      // Coin 3: Subtle restrained tilt rotation in background depth
      if (rotateCoinRef.current) {
        gsap.fromTo(
          rotateCoinRef.current,
          { rotation: -12 },
          {
            rotation: 12,
            duration: 9,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Ambient radial lighting tuned to the restrained BitToken palette */}
      <div className="absolute -top-28 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#FF7900]/12 blur-[120px] sm:h-[540px] sm:w-[540px]" />
      <div className="absolute bottom-[-18%] left-[-12%] h-[340px] w-[340px] rounded-full bg-[#172235] blur-[90px] sm:h-[460px] sm:w-[460px]" />

      {/* Coin 1 (Primary large depth coin — slow vertical float) */}
      <div
        ref={floatCoinRef}
        className="bt-coin-float-fallback absolute right-[-3.5rem] bottom-[6%] w-48 opacity-25 sm:right-[4%] sm:bottom-[10%] sm:w-64 sm:opacity-35 lg:right-[7%] lg:bottom-[14%] lg:w-80 lg:opacity-75"
      >
        <img
          src="/images/bittoken-coin.png"
          alt=""
          className="h-auto w-full drop-shadow-[0_24px_48px_rgba(255,121,0,0.22)]"
        />
      </div>

      {/* Coin 2 (Midground medium coin — gentle curved arc path) */}
      <div
        ref={curveCoinRef}
        className="absolute top-[11%] right-[6%] w-24 opacity-20 sm:top-[14%] sm:right-[22%] sm:w-32 sm:opacity-30 lg:top-[16%] lg:right-[26%] lg:w-36 lg:opacity-45"
      >
        <img
          src="/images/bittoken-coin.png"
          alt=""
          className="h-auto w-full blur-[0.5px] drop-shadow-[0_18px_34px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* Coin 3 (Distant background coin — subtle rotation & soft blur) */}
      <div
        ref={rotateCoinRef}
        className="bt-coin-rotate-fallback absolute top-[18%] left-[-2.5rem] w-20 opacity-15 blur-[2px] sm:top-[20%] sm:left-[3%] sm:w-24 sm:opacity-20 lg:w-28 lg:opacity-25"
      >
        <img
          src="/images/bittoken-coin.png"
          alt=""
          className="h-auto w-full"
        />
      </div>

      {/* Protective gradient veil behind text column so headline & CTA contrast never drops */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 28% 45%, rgba(16, 24, 39, 0.88) 0%, rgba(16, 24, 39, 0.58) 52%, rgba(16, 24, 39, 0.25) 100%)',
        }}
      />
    </div>
  );
}
