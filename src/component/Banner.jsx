import React, { useEffect, useRef } from "react";

const ParallaxBanner = () => {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const bg = bgRef.current;
    const text = textRef.current;
    const container = containerRef.current;

    let target = 0;
    let current = 0;

    const smooth = 0.08; // smoother parallax
    const bgMove = 20;   // background movement
    const textMove = -35; // foreground text movement

    const lerp = (a, b, n) => a + (b - a) * n;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const center = window.innerHeight / 2;
      target = (rect.top + rect.height / 2 - center) / center; // normalized -1..1
      requestAnimationFrame(animate);
    };

    const animate = () => {
      current = lerp(current, target, smooth);

      bg.style.transform = `translate3d(0, ${current * bgMove}px, 0) scale(1.05)`;
      text.style.transform = `translate3d(0, ${current * textMove}px, 0)`;

      // gentle fade so text stays readable
      text.style.opacity = `${1 - Math.abs(current) * 0.25}`;
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden h-[60vh] md:h-[55vh] flex items-center justify-center"
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('./back.png')",
          willChange: "transform",
        }}
      />

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Text */}
      <div
        ref={textRef}
        className="relative z-10 text-center px-4"
        style={{
          willChange: "transform, opacity",
          textShadow: "0px 4px 25px rgba(0,0,0,0.8)",
        }}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Magnify your Career
        </h1>

        <p className="mt-4 text-xl md:text-2xl text-white font-semibold">
          Upskill and Succeed with NMIMS
        </p>

        <div className="mt-6 grid grid-cols-2 gap-6 text-white text-left max-w-lg mx-auto">

          <div>
            <div className="text-5xl md:text-6xl font-bold">40+</div>
            <p className="mt-2 text-base md:text-lg">
              Years of Excellence in Multidisciplinary Education.
            </p>
          </div>

          <div>
            <div className="text-5xl md:text-6xl font-bold">30+</div>
            <p className="mt-2 text-base md:text-lg">
              Programs designed for working professionals.
            </p>
          </div>

        </div>

        <p className="mt-6 text-lg italic text-white/90">
          Upgrade Without Interruptions
        </p>
      </div>
    </section>
  );
};

export default ParallaxBanner;
