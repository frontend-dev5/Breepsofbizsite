import { Link } from "react-router-dom";
import logo from "../assets/imgs/breep-sofbiz-logo-final-YNqyGGNOK8hQ0D3M.avif";

const SERVICE_LINKS = [
  { label: "Web Development Services", to: "/web-development" },
  { label: "Graphic Design Expertise", to: "/graphic-designing" },
];

const QUICK_LINKS = [
  { label: "Home", href: "https://breepsofbiz.com/", external: true },
  { label: "Projects", to: "/#projects", external: false },
  { label: "About Us", to: "/about", external: false },
  {
    label: "Contact Us",
    href: "https://breepsofbiz.com/contact-us",
    external: true,
  },
];

const COURSE_LINKS = [
  { label: "Web Development", to: "/web-development" },
  { label: "Artificial Intelligence", to: "/artificial-intelligence" },
  { label: "Digital Marketing", to: "/digital-marketing" },
  { label: "Web Designing", to: "/web-designing" },
  { label: "Machine Learning", to: "/machine-learning" },
  { label: "Data Analytics", to: "/data-analytics" },
  { label: "Mobile App Development", to: "/mobile-app-development" },
  { label: "PHP Development", to: "/php-development" },
  { label: "Graphic Designing", to: "/graphic-designing" },
  { label: "Cloud Computing", to: "/cloud-computing" },
  { label: "DevOps", to: "/devops" },
];

const LEGAL_LINKS = [
  { label: "Terms and Conditions", to: "/terms-and-conditions" },
  { label: "Privacy Policy", to: "/privacy-policy" },
];

function Footer() {
  return (
      <footer className="w-full overflow-hidden bg-[#000000] text-[var(--color-white)]">
        <div className="container relative mx-auto flex w-full flex-col">
              {/* 5-Column Footer Grid */}
              <div className="grid grid-cols-1 gap-x-8 gap-y-10 pt-14 pb-12 lg:grid-cols-2 xl:grid-cols-3 min-[1120px]:grid-cols-[1.2fr_1fr_0.9fr_1.1fr_1.3fr] min-[1120px]:gap-x-8 min-[1120px]:pt-16 min-[1120px]:pb-14">
                {/* 1. Brand */}
                <div className="flex flex-col gap-4">
                  <Link
                    to="/"
                    className="flex w-fit items-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
                    aria-label="Breep Sofbiz Home"
                  >
                    <img
                      src={logo}
                      alt="Breep Sofbiz"
                      loading="lazy"
                      className="h-9 w-auto object-contain sm:h-10"
                    />
                  </Link>
                  <p className="m-0 max-w-[260px] text-[14px] leading-[1.65] text-[var(--color-silver-gray)]">
                    Crafting unique websites and stunning graphics.
                  </p>
                </div>

                {/* 2. Services */}
                <div>
                    <h5 className="m-0 mb-4 !text-[16px] font-semibold tracking-wide !text-[var(--color-white)]">
                      Services
                    </h5>
                    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                      {SERVICE_LINKS.map((item) => (
                        <li key={item.label}>
                          <Link
                            to={item.to}
                            className="text-[14px] leading-[1.5] text-[var(--color-silver-gray)] transition-colors duration-200 hover:text-[var(--color-amber)]"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                </div>

                {/* 3. Quick Links */}
                <div>
                    <h5 className="m-0 mb-4 !text-[16px] font-semibold tracking-wide !text-[var(--color-white)]">
                      Quick Links
                    </h5>
                    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                      {QUICK_LINKS.map((item) => (
                        <li key={item.label}>
                          {item.external ? (
                            <a
                              href={item.href}
                              className="text-[14px] leading-[1.5] text-[var(--color-silver-gray)] transition-colors duration-200 hover:text-[var(--color-amber)]"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              to={item.to}
                              className="text-[14px] leading-[1.5] text-[var(--color-silver-gray)] transition-colors duration-200 hover:text-[var(--color-amber)]"
                            >
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                </div>

                    {/* 4. Courses (Single Vertical Column) */}
                    <div>
                      <h5 className="m-0 mb-4 !text-[16px] font-semibold tracking-wide !text-[var(--color-white)]">
                        Courses
                      </h5>
                      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                        {COURSE_LINKS.map((course) => (
                          <li key={course.to}>
                            <Link
                              to={course.to}
                              className="text-[14px] leading-[1.45] text-[var(--color-silver-gray)] transition-colors duration-200 hover:text-[var(--color-amber)]"
                            >
                              {course.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                        {/* 5. Contact */}
                        <div>
                          <h5 className="m-0 mb-4 !text-[16px] font-semibold tracking-wide !text-[var(--color-white)]">
                            Contact
                          </h5>
                          <div className="flex flex-col gap-3 text-[14px] leading-[1.6]">
                            <p className="m-0 text-[var(--color-silver-gray)]">
                              Second floor, D-186, Phase 8B, Industrial Area, Sector 74,
                              Sahibzada Ajit Singh Nagar, Punjab 160055
                            </p>
                            <a
                              href="tel:+917658877402"
                              className="w-fit font-medium text-[var(--color-silver-gray)] transition-colors duration-200 hover:text-[var(--color-amber)]"
                            >
                              +91 7658877402
                            </a>
                            <a
                              href="mailto:info@breepsofbiz.com"
                              className="w-fit break-all font-medium text-[var(--color-silver-gray)] transition-colors duration-200 hover:text-[var(--color-amber)]"
                            >
                              info@breepsofbiz.com
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Copyright & Legal Bar */}
                        <div className="flex flex-col gap-3 border-t border-white/15 py-6 lg:flex-row lg:items-center lg:justify-between">
                          <p className="m-0 text-[13px] font-medium text-[var(--color-silver-gray)]">
                            ©2026 All rights reserved to Breep Sofbiz.
                          </p>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-[var(--color-silver-gray)]">
                            {LEGAL_LINKS.map((item, index) => (
                              <span key={item.label} className="inline-flex items-center gap-3">
                                {index > 0 && (
                                  <span className="text-white/25" aria-hidden="true">
                                    |
                                  </span>
                                )}
                                <Link
                                  to={item.to}
                                  className="text-[var(--color-silver-gray)] transition-colors duration-200 hover:text-[var(--color-amber)]"
                                >
                                  {item.label}
                                </Link>
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Decorative Brand Watermark */}
                        {/* <div
          aria-hidden="true"
          className="mt-auto select-none whitespace-nowrap pt-3 text-center font-extrabold leading-none tracking-[-0.05em] text-white/10"
          style={{
            marginBottom: "-0.18em",
            fontSize: "clamp(34px, 12.8vw, 200px)",
          }}
        >
          BREEP SOFBIZ
        </div> */}
                      </div>
                    </footer>
                    );
}

                    export default Footer;
