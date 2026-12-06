import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaFilePdf, FaSearch } from "react-icons/fa";

const Navbar = ({ onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "Home" },
    { name: "About", to: "About" },
    { name: "Skills", to: "Skills" },
    { name: "Projects", to: "Projects" },
    { name: "Experience", to: "Experience" },
    { name: "Contact", to: "Contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 py-3 px-4 sm:px-6 transition-all duration-300">
        <div
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 border ${
            scrolled
              ? "bg-[#090B0A]/90 backdrop-blur-xl border-[#FF6B6B]/20 shadow-[0_12px_40px_-12px_rgba(255,107,107,0.12)] py-2.5 px-4 sm:px-6"
              : "bg-[#151A17]/55 backdrop-blur-md border-[#FF6B6B]/15 py-3 px-4 sm:px-6"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Brand Logo: Uttam Kumar */}
            <Link
              to="Home"
              smooth
              duration={500}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#151A17] border border-[#FF6B6B]/30 flex items-center justify-center shadow-[0_0_15px_rgba(255,107,107,0.15)] group-hover:border-[#FF6B6B] transition">
                <span className="font-mono font-bold text-sm text-[#FF6B6B]">UK</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-[#F5F7F4] text-base sm:text-lg tracking-wide leading-none">
                  Uttam Kumar<span className="text-[#FF6B6B]">.</span>
                </span>
                <span className="text-[10px] font-mono text-[#929B93] tracking-widest uppercase mt-0.5">
                  Full-Stack Engineer
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-88}
                  spy
                  activeClass="!text-[#FF6B6B] bg-[#FF6B6B]/10 border-[#FF6B6B]/30"
                  className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-[#929B93] hover:text-[#F5F7F4] border border-transparent hover:bg-[#151A17] cursor-pointer transition-all duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {onOpenCommandPalette && (
                <button
                  onClick={onOpenCommandPalette}
                  title="Quick Search (Ctrl+K)"
                  className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B]/40 text-xs font-mono text-[#929B93] hover:text-[#F5F7F4] transition"
                >
                  <FaSearch className="text-[10px] text-[#FF6B6B]" />
                  <span>⌘K</span>
                </button>
              )}

              <a
                href="/Uttam_Kumar_CV.pdf?v=20261206"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF6B6B] hover:bg-[#ff8585] text-[#090B0A] font-display font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(255,107,107,0.25)] transition"
              >
                <FaFilePdf className="text-xs" />
                <span>Download Resume</span>
              </a>

              {/* Mobile Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className="lg:hidden p-2 rounded-xl bg-[#151A17] border border-[#FF6B6B]/20 text-[#F5F7F4] hover:border-[#FF6B6B] transition"
              >
                {mobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-40 lg:hidden rounded-2xl bg-[#151A17]/95 backdrop-blur-xl border border-[#FF6B6B]/25 p-5 shadow-2xl"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-80}
                  spy
                  onClick={() => setMobileMenuOpen(false)}
                  activeClass="!text-[#FF6B6B] bg-[#FF6B6B]/10 border-[#FF6B6B]/30"
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#929B93] hover:text-[#F5F7F4] border border-transparent transition cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="/Uttam_Kumar_CV.pdf?v=20261206"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF6B6B] text-[#090B0A] font-display font-bold text-sm"
              >
                <FaFilePdf />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
