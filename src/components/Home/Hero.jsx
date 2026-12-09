
import { useEffect, useState } from "react";

const marqueeItems = [
  "100% Quality of Work",
  "200+ Applications Built",
  "35+ Engineers & Designers",
  "10+ Years of Experience",
  "95% Client Retention",
  "24/7 Production Support",
];

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationId;

    const duration = 2000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;

      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [end]);

  return (
    <>
      {count.toLocaleString("en-IN")}
      {suffix}
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8FAFB] py-[100px] text-[var(--color-dark-navy)]">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute -left-[180px] -top-[180px] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle,rgba(56,158,194,0.17)_0%,rgba(56,158,194,0.06)_45%,transparent_70%)] blur-2xl" />

        <div className="absolute -right-[150px] top-[100px] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(247,156,35,0.14)_0%,rgba(247,156,35,0.04)_50%,transparent_70%)] blur-2xl" />

        <div className="absolute bottom-[-250px] left-[35%] h-[500px] w-[650px] rounded-full bg-[radial-gradient(ellipse,rgba(91,201,223,0.13)_0%,transparent_70%)] blur-3xl" />

        <div className="absolute left-[8%] top-[38%] h-3 w-3 rounded-full bg-[var(--color-accent-orange)] opacity-60" />

        <div className="absolute right-[12%] bottom-[18%] h-4 w-4 rounded-full bg-[var(--color-primary-blue)] opacity-40" />

        <div className="absolute right-[38%] top-[12%] h-2 w-2 rounded-full bg-[var(--color-accent-orange)] opacity-60" />

      </div>

      <div className="container relative z-10">

        <div className="grid grid-cols-2 items-center gap-16">

          {/* Left Content */}
          <div>
            <p className="hero-badge">
              YOUR DIGITAL GROWTH PARTNER
            </p>

            <h1 className="max-w-[700px] font-bold">
              Build Your
              <br />
              <span className="text-[var(--color-primary-blue)]">
                Digital Future
              </span>
              <br />
              With Us.
            </h1>

            <p className="mt-7 max-w-[520px] text-[20px]">
              From impactful websites to creative designs and intelligent
              digital solutions, we help brands create meaningful connections
              and achieve sustainable growth.
            </p>

            <div className="mt-9 flex items-center gap-5">
              <a href="/services" className="cta">
                Explore Our Services <span className="ml-2">↗</span>
              </a>

              <a href="/contact" className="cta">
                Let's Talk <span className="ml-2">↗</span>
              </a>
            </div>

            {/* Animated Stats */}
            <div className="mt-16 flex gap-16 border-t border-[var(--color-light-gray)] pt-8">

              <div>
                <h3 className="text-4xl font-bold text-[var(--color-primary-blue)]">
                  <Counter end={497} suffix="+" />
                </h3>

                <p className="mt-2 text-sm text-[var(--color-slate-gray)]">
                  Projects Completed
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-[var(--color-accent-orange)]">
                  <Counter end={34} suffix="K+" />
                </h3>

                <p className="mt-2 text-sm text-[var(--color-slate-gray)]">
                  Worldwide Clients
                </p>
              </div>

            </div>
          </div>

          {/* Right Visual */}
          <div className="relative flex h-[560px] items-center justify-center">

            <div className="absolute h-[440px] w-[440px] rounded-full bg-[#E8F6FA]/80 blur-[2px]" />

            <div className="absolute right-10 top-10 h-24 w-24 rounded-full border-[18px] border-[var(--color-accent-orange)] opacity-80" />

            <div className="absolute bottom-10 left-8 h-16 w-16 rounded-full bg-[var(--color-light-cyan)]" />

            {/* Main Visual Card */}
            <div className="relative z-10 flex h-[360px] w-[360px] rotate-[-8deg] items-center justify-center rounded-[70px] bg-gradient-to-br from-[var(--color-primary-blue)] to-[#17658B] shadow-[0_35px_80px_rgba(56,158,194,0.28)]">

              <div className="flex h-[260px] w-[260px] rotate-[8deg] items-center justify-center rounded-[55px] border border-white/40 bg-white/15 backdrop-blur-md">

                <div className="flex h-[180px] w-[180px] items-center justify-center rounded-full bg-white shadow-2xl">
                  <span className="text-[100px] font-bold text-[var(--color-primary-blue)]">
                    B
                  </span>
                </div>

              </div>
            </div>

            {/* Floating Info Cards */}
            <div className="absolute right-0 top-28 z-20 rounded-2xl border border-white/80 bg-white/90 px-6 py-5 shadow-xl backdrop-blur-md">

              <span className="text-xs font-medium text-[var(--color-slate-gray)]">
                Creative Solutions
              </span>

              <h5 className="mt-2 text-lg font-bold text-[var(--color-dark-navy)]">
                Think Beyond.
              </h5>
            </div>

            <div className="absolute bottom-20 left-0 z-20 rounded-2xl border border-white/80 bg-white/90 px-6 py-5 shadow-xl backdrop-blur-md">

              <span className="text-xs font-medium text-[var(--color-slate-gray)]">
                Business Growth
              </span>

              <h5 className="mt-2 text-lg font-bold text-[var(--color-accent-orange)]">
                Make It Happen ↗
              </h5>
            </div>

          </div>
        </div>
      </div>

      {/* Continuous Marquee Slider */}
      <div className="hero-marquee relative z-30 mt-20 w-full overflow-hidden border-y border-[var(--color-light-gray)] bg-white/40 py-6 backdrop-blur-md">

        <div className="hero-marquee-track flex w-max">

          {[0, 1].map((group) => (
            <div
              key={group}
              className="hero-marquee-group flex shrink-0 items-center gap-10 pr-10"
            >
              {marqueeItems.map((item, index) => (
                <div
                  key={`${group}-${index}`}
                  className="flex shrink-0 items-center gap-10"
                >
                  <span className="whitespace-nowrap text-base font-semibold tracking-wide text-[var(--color-dark-navy)]">
                    {item}
                  </span>

                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-accent-orange)]" />
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Hero;
