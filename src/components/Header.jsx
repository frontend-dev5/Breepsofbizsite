import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/imgs/breep-sofbiz-logo-final-YNqyGGNOK8hQ0D3M.avif";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/Services" },
  { label: "Projects", to: "/#projects" },
  { label: "Courses", to: "/courses", hasDropdown: true },
  { label: "About", to: "/about" },
  { label: "Contact Us", to: "/contact-us" },
];

const COURSE_ITEMS = [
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

function ChevronDownIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MenuIcon({ isOpen }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isOpen ? (
        <>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </>
      ) : (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </>
      )}
    </svg>
  );
}

function Header() {
  const location = useLocation();
  const currentRoute = `${location.pathname}${location.hash}`;

  const [mobileMenuRoute, setMobileMenuRoute] = useState(null);
  const [desktopCoursesRoute, setDesktopCoursesRoute] = useState(null);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);

  const mobileMenuOpen = mobileMenuRoute === currentRoute;
  const desktopCoursesOpen = desktopCoursesRoute === currentRoute;

  const headerRef = useRef(null);
  const desktopDropdownRef = useRef(null);

  // Close menus on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(event.target)
      ) {
        setDesktopCoursesRoute(null);
      }

      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuRoute(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setDesktopCoursesRoute(null);
        setMobileMenuRoute(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const isActiveLink = (to) => {
    if (to.startsWith("/#")) {
      return location.pathname === "/" && location.hash === to.slice(1);
    }
    if (to === "/courses") {
      return (
        location.pathname === "/courses" ||
        COURSE_ITEMS.some((course) => course.to === location.pathname)
      );
    }
    return location.pathname === to && !location.hash;
  };

  const handleLinkClick = () => {
    setDesktopCoursesRoute(null);
    setMobileMenuRoute(null);
    setMobileCoursesOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-[var(--color-white)] border-b border-[var(--color-light-gray)]/80 shadow-xs"
    >
      <div className="container">
        <div className="flex items-center justify-between gap-4 py-3.5 xl:py-4">
          {/* Left: Logo */}
          <Link
            to="/"
            onClick={handleLinkClick}
            className="shrink-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] rounded"
            aria-label="Breep Sofbiz Home"
          >
            <img
              src={logo}
              alt="Breep Sofbiz"
              className="w-36 md:w-40 xl:w-44 h-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            className="hidden min-[768px]:flex items-center justify-center flex-1"
            aria-label="Primary Navigation"
          >
            <ul className="flex items-center gap-3 xl:gap-5 2xl:gap-8">
              {NAV_ITEMS.map((item) => {
                const active = isActiveLink(item.to);

                if (item.hasDropdown) {
                  return (
                    <li
                      key={item.label}
                      ref={desktopDropdownRef}
                      className="relative"
                      onMouseEnter={() => setDesktopCoursesRoute(currentRoute)}
                      onMouseLeave={() => setDesktopCoursesRoute(null)}
                    >
                      <div className="flex items-center gap-1">
                        <Link
                          to={item.to}
                          onClick={handleLinkClick}
                          className={`py-2 text-[15px] 2xl:text-base font-medium whitespace-nowrap transition-colors duration-200 ${active
                            ? "text-[var(--color-amber)]"
                            : "text-[var(--color-charcoal)] hover:text-[var(--color-amber)]"
                            }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setDesktopCoursesRoute((prev) =>
                              prev === currentRoute ? null : currentRoute
                            )
                          }
                          aria-expanded={desktopCoursesOpen}
                          aria-haspopup="true"
                          aria-label="Toggle Courses dropdown"
                          className={`p-1 rounded transition-colors duration-200 cursor-pointer ${active || desktopCoursesOpen
                            ? "text-[var(--color-amber)]"
                            : "text-[var(--color-charcoal)] hover:text-[var(--color-amber)]"
                            }`}
                        >
                          <ChevronDownIcon
                            className={`transition-transform duration-200 ${desktopCoursesOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                      </div>

                      {/* Courses Dropdown Panel */}
                      <div
                        className={`absolute left-0 top-full pt-2 z-50 w-64 transition-all duration-200 ease-out origin-top ${desktopCoursesOpen
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2 pointer-events-none"
                          }`}
                      >
                        <ul
                          role="menu"
                          aria-label="Courses"
                          className="bg-[var(--color-white)] border border-[var(--color-light-gray)] rounded-xl shadow-lg py-2 overflow-hidden"
                        >
                          {COURSE_ITEMS.map((course) => {
                            const courseActive =
                              location.pathname === course.to;
                            return (
                              <li key={course.to} role="none">
                                <Link
                                  to={course.to}
                                  role="menuitem"
                                  onClick={handleLinkClick}
                                  className={`block w-full px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${courseActive
                                    ? "bg-[var(--color-amber)]/10 text-[var(--color-amber)]"
                                    : "text-[var(--color-charcoal)] hover:bg-[var(--color-amber)]/10 hover:text-[var(--color-amber)]"
                                    }`}
                                >
                                  {course.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={handleLinkClick}
                      className={`py-2 text-[15px] 2xl:text-base font-medium whitespace-nowrap transition-colors duration-200 ${active
                        ? "text-[var(--color-amber)]"
                        : "text-[var(--color-charcoal)] hover:text-[var(--color-amber)]"
                        }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Desktop CTA */}
          <div className="hidden min-[768px]:flex items-center shrink-0">
            <Link
              to="/contact-us"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center px-4 xl:px-6 py-2.5 xl:py-3 rounded-lg border-0 bg-[var(--color-amber)] text-[var(--color-white)] hover:bg-[var(--color-black)] hover:text-[var(--color-white)] font-semibold text-sm xl:text-[15px] 2xl:text-base whitespace-nowrap transition-colors duration-300"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile/Tablet Hamburger Button */}
          <button
            type="button"
            onClick={() =>
              setMobileMenuRoute((prev) =>
                prev === currentRoute ? null : currentRoute
              )
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="min-[768px]:hidden inline-flex items-center justify-center p-2 rounded-lg text-[var(--color-dark-navy)] hover:bg-[var(--color-light-gray)]/50 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
          >
            <MenuIcon isOpen={mobileMenuOpen} />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Backdrop Overlay */}
      <div
        onClick={() => setMobileMenuRoute(null)}
        aria-hidden="true"
        className={`min-[768px]:hidden fixed inset-0 z-[55] bg-[rgba(0,0,0,0.35)] transition-opacity duration-300 ease-in-out ${mobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
          }`}
      />

      {/* Mobile & Tablet Sliding Drawer */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!mobileMenuOpen}
        className={`min-[768px]:hidden fixed top-0 right-0 z-[60] w-[75vw] h-[100dvh] flex flex-col overflow-x-hidden bg-[var(--color-white)] shadow-2xl transition-transform duration-300 ease-in-out ${mobileMenuOpen
            ? "translate-x-0"
            : "translate-x-full pointer-events-none"
          }`}
      >
        {/* Mobile Panel Header (Close Button) */}
        <div className="shrink-0 border-b border-[var(--color-light-gray)]/80">
          <div className="container">
            <div className="flex items-center justify-end py-3.5">
              <button
                type="button"
                onClick={() => setMobileMenuRoute(null)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center p-2 rounded-lg text-[var(--color-dark-navy)] hover:bg-[var(--color-light-gray)]/50 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
              >
                <MenuIcon isOpen={true} />
              </button>
            </div>
          </div>
        </div>

        <nav
          className="container flex-1 py-4 overflow-y-auto overflow-x-hidden"
          aria-label="Mobile Navigation"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActiveLink(item.to);

              if (item.hasDropdown) {
                return (
                  <li key={item.label} className="flex flex-col">
                    <div className="flex items-center justify-between rounded-lg">
                      <Link
                        to={item.to}
                        onClick={handleLinkClick}
                        className={`flex-1 py-3 px-3 text-base font-medium rounded-lg transition-colors duration-150 ${active
                          ? "text-[var(--color-amber)]"
                          : "text-[var(--color-charcoal)] hover:text-[var(--color-amber)]"
                          }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileCoursesOpen((prev) => !prev)}
                        aria-expanded={mobileCoursesOpen}
                        aria-label="Toggle Courses submenu"
                        className="p-3 rounded-lg text-[var(--color-charcoal)] hover:text-[var(--color-amber)] hover:bg-[var(--color-light-gray)]/30 transition-colors duration-150 cursor-pointer"
                      >
                        <ChevronDownIcon
                          className={`transition-transform duration-200 ${mobileCoursesOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                    </div>

                    {/* Collapsible Courses Submenu */}
                    <div
                      className={`overflow-hidden transition-all duration-200 ease-in-out ${mobileCoursesOpen
                        ? "max-h-[600px] opacity-100 mt-1 mb-2"
                        : "max-h-0 opacity-0"
                        }`}
                    >
                      <ul className="flex flex-col gap-0.5 pl-4 ml-3 border-l-2 border-[var(--color-light-gray)]">
                        {COURSE_ITEMS.map((course) => {
                          const courseActive = location.pathname === course.to;
                          return (
                            <li key={course.to}>
                              <Link
                                to={course.to}
                                onClick={handleLinkClick}
                                className={`block w-full py-2.5 px-3 rounded-lg text-sm font-medium transition-colors duration-150 ${courseActive
                                  ? "bg-[var(--color-amber)]/10 text-[var(--color-amber)]"
                                  : "text-[var(--color-slate-gray)] hover:bg-[var(--color-amber)]/10 hover:text-[var(--color-amber)]"
                                  }`}
                              >
                                {course.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={handleLinkClick}
                    className={`block w-full py-3 px-3 rounded-lg text-base font-medium transition-colors duration-150 ${active
                      ? "bg-[var(--color-amber)]/10 text-[var(--color-amber)]"
                      : "text-[var(--color-charcoal)] hover:bg-[var(--color-light-gray)]/30 hover:text-[var(--color-amber)]"
                      }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile CTA */}
          <div className="mt-4 pt-4 border-t border-[var(--color-light-gray)]">
            <Link
              to="/contact-us"
              onClick={handleLinkClick}
              className="flex items-center justify-center w-full px-6 py-3 rounded-lg border-0 bg-[var(--color-amber)] text-[var(--color-white)] hover:bg-[var(--color-black)] hover:text-[var(--color-white)] font-semibold text-base transition-colors duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
