
const services = [
  {
    number: "01",
    title: "AI Integration & Automation",
    shortTitle: "AI Solutions",
    description:
      "Make your business smarter with intelligent automation, AI-powered chatbots, custom agents, and connected workflows.",
    features: ["AI Agents", "Chatbots", "Workflow Automation"],
    symbol: "✳",
    accent: "blue",
    size: "large",
  },
  {
    number: "02",
    title: "Web Designing",
    shortTitle: "Creative Design",
    description:
      "Create memorable digital experiences with modern interfaces and thoughtful user-focused design.",
    features: ["UI/UX Design", "Brand Identity", "Prototyping"],
    symbol: "◈",
    accent: "orange",
  },
  {
    number: "03",
    title: "Web Development",
    shortTitle: "Development",
    description:
      "Turn ideas into powerful digital products with scalable websites and high-performance applications.",
    features: ["React Development", "Web Applications", "E-commerce"],
    symbol: "</>",
    accent: "cyan",
  },
  {
    number: "04",
    title: "Digital Marketing",
    shortTitle: "Digital Growth",
    description:
      "Reach the right audience through data-driven marketing strategies that generate traffic and business growth.",
    features: ["SEO", "Paid Advertising", "Content Marketing"],
    symbol: "↗",
    accent: "purple",
  },
];

function ServicesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8FAFB] py-[110px] text-[var(--color-dark-navy)]">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute -left-[200px] top-[5%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle,rgba(56,158,194,0.13)_0%,rgba(56,158,194,0.04)_45%,transparent_70%)] blur-3xl" />

        <div className="absolute -right-[180px] top-[15%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle,rgba(247,156,35,0.12)_0%,rgba(247,156,35,0.03)_50%,transparent_70%)] blur-3xl" />

        <div className="absolute bottom-[-250px] left-[35%] h-[500px] w-[650px] rounded-full bg-[radial-gradient(ellipse,rgba(91,201,223,0.12)_0%,transparent_70%)] blur-3xl" />

        <div className="absolute right-[12%] top-[18%] h-3 w-3 rounded-full bg-[var(--color-accent-orange)] opacity-50" />

        <div className="absolute bottom-[20%] left-[8%] h-4 w-4 rounded-full bg-[var(--color-primary-blue)] opacity-40" />

      </div>

      <div className="container relative z-10">

        {/* Section Header */}
        <div className="mb-14 flex items-end justify-between gap-10">

          <div className="max-w-[750px]">

            <p className="hero-badge mb-7">
              WHAT WE DO
            </p>

            <h2 className="text-[56px] font-bold leading-[1.08] tracking-[-2.5px]">
              Solutions That
              <br />
              <span className="text-[var(--color-primary-blue)]">
                Move Business
              </span>
              <br />
              Forward.
            </h2>

          </div>

          <div className="max-w-[390px] pb-2">

            <p className="text-[17px] leading-[1.8] text-[var(--color-slate-gray)]">
              We combine creativity, technology, and strategy to build
              meaningful digital experiences that help businesses
              move forward.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[var(--color-accent-orange)]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-slate-gray)]">
                Our Expertise
              </span>
            </div>

          </div>

        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-2 gap-6">

          {services.map((service, index) => (
            <div
              key={service.number}
              className={`service-card group relative overflow-hidden rounded-[24px] border border-[var(--color-light-gray)] bg-white/75 p-9 shadow-[0_12px_40px_rgba(13,20,26,0.035)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-primary-blue)] hover:bg-white hover:shadow-[0_25px_60px_rgba(56,158,194,0.12)] ${
                index === 0 ? "min-h-[350px]" : "min-h-[310px]"
              }`}
            >

              {/* Decorative Circle */}
              <div
                className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-50 blur-2xl transition-all duration-700 group-hover:scale-125 ${
                  service.accent === "orange"
                    ? "bg-orange-100"
                    : service.accent === "cyan"
                    ? "bg-cyan-100"
                    : service.accent === "purple"
                    ? "bg-purple-100"
                    : "bg-sky-100"
                }`}
              />

              {/* Decorative Number */}
              <span className="pointer-events-none absolute -right-2 bottom-[-45px] select-none text-[180px] font-bold leading-none text-[#F3F6F8] transition-all duration-500 group-hover:text-[#EAF4F8]">
                {service.number}
              </span>

              <div className="relative z-10 flex h-full flex-col">

                {/* Top Row */}
                <div className="flex items-start justify-between">

                  <div
                    className={`flex h-[62px] w-[62px] items-center justify-center rounded-[19px] text-[27px] font-bold transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${
                      service.accent === "orange"
                        ? "bg-orange-100 text-orange-500"
                        : service.accent === "cyan"
                        ? "bg-cyan-100 text-cyan-600"
                        : service.accent === "purple"
                        ? "bg-purple-100 text-purple-600"
                        : "bg-sky-100 text-sky-600"
                    }`}
                  >
                    {service.symbol}
                  </div>

                  <span className="text-[12px] font-semibold tracking-[0.2em] text-[var(--color-slate-gray)]">
                    {service.number} / 04
                  </span>

                </div>

                {/* Content */}
                <div className="mt-8 max-w-[550px]">

                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-primary-blue)]">
                    {service.shortTitle}
                  </p>

                  <h3 className="text-[29px] font-bold tracking-[-0.8px] text-[var(--color-dark-navy)] transition-colors duration-300 group-hover:text-[var(--color-primary-blue)]">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-[490px] text-[14px] leading-[1.9] text-[var(--color-slate-gray)]">
                    {service.description}
                  </p>

                </div>

                {/* Features */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-[var(--color-light-gray)] bg-white/80 px-4 py-2 text-[11px] font-medium text-[var(--color-slate-gray)]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Bottom Link */}
                <div className="mt-auto flex items-center justify-between pt-8">

                  <a
                    href="/services"
                    className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.15em] text-[var(--color-dark-navy)] transition-colors duration-300 group-hover:text-[var(--color-primary-blue)]"
                  >
                    Explore Service

                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </a>

                  <span className="h-[1px] w-14 bg-[var(--color-light-gray)] transition-all duration-500 group-hover:w-24 group-hover:bg-[var(--color-primary-blue)]" />

                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex items-center justify-between rounded-[20px] border border-[var(--color-light-gray)] bg-white/65 px-9 py-7 backdrop-blur-md">

          <div>
            <h4 className="text-[22px] font-bold">
              Have an idea? Let's make it happen.
            </h4>

            <p className="mt-2 text-[13px] text-[var(--color-slate-gray)]">
              Let's create something that makes a difference.
            </p>
          </div>

          <a href="/contact" className="cta">
            Start a Project <span className="ml-2">↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default ServicesSection;
