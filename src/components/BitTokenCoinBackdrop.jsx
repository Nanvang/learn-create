import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(MotionPathPlugin);

const COIN_SRC = assetUrl('images/bittoken-coin.png');

/**
 * Continuous multi-depth BitToken coin animation backdrop.
 *
 * - Coins travel meaningful distances across the right side of the hero
 *   (entering from the right, sweeping along curved paths with 3D perspective
 *   and rotation, exiting smoothly, and wrapping seamlessly).
 * - Target loop durations: 4.6s – 6.4s per coin.
 * - Mobile (< 640px) renders only 2 coins to keep performance light.
 * - Pauses automatically when the hero leaves the viewport.
 */
export const BitTokenCoinBackdrop = forwardRef(function BitTokenCoinBackdrop(
  _props,
  ref,
) {
  const containerRef = useRef(null);
  const coin1Ref = useRef(null);
  const coin2Ref = useRef(null);
  const coin3Ref = useRef(null);
  const coin4Ref = useRef(null);
  const timelinesRef = useRef([]);

  useImperativeHandle(ref, () => ({
    pause() {
      timelinesRef.current.forEach((tl) => tl.pause());
    },
    resume() {
      timelinesRef.current.forEach((tl) => tl.resume());
    },
  }));

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced || !containerRef.current) {
      // Static balanced positions for reduced motion
      if (coin1Ref.current) gsap.set(coin1Ref.current, { opacity: 0.9, x: 0, y: 0 });
      if (coin2Ref.current) gsap.set(coin2Ref.current, { opacity: 0.65, x: 0, y: 0 });
      if (coin3Ref.current) gsap.set(coin3Ref.current, { opacity: 0.45, x: 0, y: 0 });
      if (coin4Ref.current) gsap.set(coin4Ref.current, { opacity: 0.25, x: 0, y: 0 });
      return undefined;
    }

    const mm = gsap.matchMedia();
    const createdTimelines = [];

    mm.add(
      {
        isDesktop: '(min-width: 640px)',
        isMobile: '(max-width: 639px)',
      },
      (context) => {
        const { isDesktop } = context.conditions;

        // Coin 1: Prominent hero sweeper (5.6s seamless loop)
        // Enters from right edge, arcs across right-center, exits toward left
        if (coin1Ref.current) {
          const sweepX = isDesktop ? 520 : 280;
          const exitX = isDesktop ? -680 : -360;
          const tl1 = gsap.timeline({ repeat: -1 });
          tl1
            .set(coin1Ref.current, {
              x: sweepX,
              y: 60,
              scale: 0.86,
              rotation: -18,
              rotateY: -22,
              rotateX: 10,
              opacity: 0,
              force3D: true,
            })
            .to(coin1Ref.current, {
              x: isDesktop ? 120 : 40,
              y: -18,
              scale: 1.04,
              rotation: 4,
              rotateY: 8,
              rotateX: -6,
              opacity: 0.95,
              duration: 1.9,
              ease: 'power1.out',
            })
            .to(coin1Ref.current, {
              x: isDesktop ? -260 : -140,
              y: -75,
              scale: 0.96,
              rotation: 16,
              rotateY: 20,
              rotateX: 6,
              opacity: 0.85,
              duration: 2.1,
              ease: 'none',
            })
            .to(coin1Ref.current, {
              x: exitX,
              y: -120,
              scale: 0.8,
              rotation: 28,
              rotateY: 32,
              opacity: 0,
              duration: 1.6,
              ease: 'power1.in',
            });
          createdTimelines.push(tl1);
        }

        // Coin 2: Secondary prominent coin (5.2s loop, phase-offset so a large coin
        // is always visible on the right side while Coin 1 wraps)
        if (coin2Ref.current) {
          const tl2 = gsap.timeline({ repeat: -1 });
          tl2
            .set(coin2Ref.current, {
              x: isDesktop ? 420 : 240,
              y: -90,
              scale: 0.82,
              rotation: 12,
              rotateY: 18,
              opacity: 0,
              force3D: true,
            })
            .to(coin2Ref.current, {
              motionPath: {
                path: isDesktop
                  ? [
                      { x: 220, y: -30 },
                      { x: -40, y: 35 },
                      { x: -340, y: -20 },
                      { x: -580, y: -95 },
                    ]
                  : [
                      { x: 110, y: -25 },
                      { x: -30, y: 25 },
                      { x: -220, y: -20 },
                      { x: -340, y: -70 },
                    ],
                curviness: 1.4,
              },
              rotation: -18,
              rotateY: -22,
              scale: 1,
              duration: 5.2,
              ease: 'none',
            })
            .fromTo(
              coin2Ref.current,
              { opacity: 0 },
              {
                opacity: 0.72,
                duration: 1.1,
                ease: 'power1.out',
              },
              0,
            )
            .to(
              coin2Ref.current,
              {
                opacity: 0,
                duration: 1.1,
                ease: 'power1.in',
              },
              4.1,
            );
          // Start half-cycle ahead so Coin 1 & Coin 2 alternate seamlessly
          tl2.progress(0.52);
          createdTimelines.push(tl2);
        }

        // Coin 3 & Coin 4: Desktop/tablet depth layers only (hidden on mobile)
        if (isDesktop && coin3Ref.current) {
          const tl3 = gsap.timeline({ repeat: -1 });
          tl3
            .set(coin3Ref.current, {
              x: 340,
              y: 120,
              scale: 0.78,
              rotation: -14,
              opacity: 0,
              force3D: true,
            })
            .to(coin3Ref.current, {
              motionPath: {
                path: [
                  { x: 140, y: 20 },
                  { x: -120, y: -60 },
                  { x: -420, y: 15 },
                ],
                curviness: 1.5,
              },
              rotation: 20,
              scale: 1.05,
              duration: 4.6,
              ease: 'none',
            })
            .fromTo(
              coin3Ref.current,
              { opacity: 0 },
              { opacity: 0.48, duration: 0.9, ease: 'power1.out' },
              0,
            )
            .to(
              coin3Ref.current,
              { opacity: 0, duration: 0.9, ease: 'power1.in' },
              3.7,
            );
          tl3.progress(0.25);
          createdTimelines.push(tl3);
        }

        if (isDesktop && coin4Ref.current) {
          const tl4 = gsap.timeline({ repeat: -1 });
          tl4
            .set(coin4Ref.current, {
              x: 280,
              y: -140,
              scale: 0.75,
              rotation: 10,
              opacity: 0,
              force3D: true,
            })
            .to(coin4Ref.current, {
              x: -460,
              y: 90,
              rotation: -16,
              scale: 0.95,
              duration: 6.4,
              ease: 'none',
            })
            .fromTo(
              coin4Ref.current,
              { opacity: 0 },
              { opacity: 0.28, duration: 1.2, ease: 'power1.out' },
              0,
            )
            .to(
              coin4Ref.current,
              { opacity: 0, duration: 1.2, ease: 'power1.in' },
              5.2,
            );
          tl4.progress(0.75);
          createdTimelines.push(tl4);
        }

        timelinesRef.current = createdTimelines;

        return () => {
          createdTimelines.forEach((tl) => tl.kill());
          timelinesRef.current = [];
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ perspective: '1000px' }}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Ambient orange glow — right */}
      <div className="absolute -top-20 right-[-5%] h-[460px] w-[460px] rounded-full bg-[#FF7900]/14 blur-[130px] sm:h-[600px] sm:w-[600px]" />
      {/* Ambient cool shadow — left */}
      <div className="absolute bottom-[-15%] left-[-8%] h-[360px] w-[360px] rounded-full bg-[#172235] blur-[90px] sm:h-[480px] sm:w-[480px]" />

      {/* Coin 1: Primary large hero sweeper */}
      <div
        ref={coin1Ref}
        className="bt-hero-coin absolute right-[6%] bottom-[12%] w-48 will-change-transform sm:right-[10%] sm:bottom-[14%] sm:w-72 lg:w-[23rem]"
      >
        <img
          src={COIN_SRC}
          alt=""
          width={368}
          height={336}
          className="h-auto w-full drop-shadow-[0_28px_56px_rgba(255,121,0,0.32)]"
          loading="eager"
        />
      </div>

      {/* Coin 2: Secondary prominent midground sweeper */}
      <div
        ref={coin2Ref}
        className="bt-hero-coin absolute top-[20%] right-[12%] w-32 will-change-transform sm:top-[22%] sm:right-[14%] sm:w-48 lg:w-56"
      >
        <img
          src={COIN_SRC}
          alt=""
          width={224}
          height={205}
          className="h-auto w-full drop-shadow-[0_20px_40px_rgba(255,121,0,0.22)]"
          loading="eager"
        />
      </div>

      {/* Coin 3: Desktop/tablet upper-right curved-path coin */}
      <div
        ref={coin3Ref}
        className="bt-hero-coin hidden sm:block absolute top-[14%] right-[22%] w-28 will-change-transform lg:w-36"
      >
        <img
          src={COIN_SRC}
          alt=""
          width={144}
          height={132}
          className="h-auto w-full blur-[0.5px] drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
          loading="eager"
        />
      </div>

      {/* Coin 4: Deep background subtle coin (desktop/tablet) */}
      <div
        ref={coin4Ref}
        className="bt-hero-coin hidden sm:block absolute top-[45%] right-[18%] w-20 will-change-transform lg:w-24"
      >
        <img
          src={COIN_SRC}
          alt=""
          width={96}
          height={88}
          className="h-auto w-full blur-[1.5px]"
          loading="eager"
        />
      </div>

      {/* Protective radial veil behind left text column for crisp contrast */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at 22% 50%, rgba(16,24,39,0.92) 0%, rgba(16,24,39,0.68) 48%, rgba(16,24,39,0.16) 100%)',
        }}
      />
    </div>
  );
});
