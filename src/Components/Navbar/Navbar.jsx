import { useEffect, useState } from "react";
import { HiMenuAlt2, HiX } from "react-icons/hi";
import logo from "../../assets/logo.webp";
import { navLinks, profile } from "../../data/portfolio";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the link for the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const linkClass = (id) =>
    `block py-2 md:py-0 transition-colors hover:text-green-400 ${
      active === id ? "text-green-400" : "text-gray-200"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? "bg-black/80 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#home" className="flex items-center gap-3" aria-label="Back to top">
          <img src={logo} alt="" width="44" height="44" className="h-11 w-11 rounded-xl" />
          <span className="hidden sm:block font-semibold tracking-tight">{profile.name}</span>
        </a>

        <button
          type="button"
          className="md:hidden rounded-lg p-1 text-white hover:text-green-400"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <HiX size={28} /> : <HiMenuAlt2 size={28} />}
        </button>

        <ul
          id="nav-menu"
          className={`${
            menuOpen ? "block" : "hidden"
          } absolute inset-x-0 top-full border-t border-white/10 bg-black/90 px-6 py-4 text-center md:static md:flex md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setMenuOpen(false)} className={linkClass(id)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
