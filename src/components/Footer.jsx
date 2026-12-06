import { Link } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#090B0A] text-[#929B93] py-12 border-t border-[#FF6B6B]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#FF6B6B]/10">
          {/* Uttam Kumar Branding */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#151A17] border border-[#FF6B6B]/30 flex items-center justify-center font-mono font-bold text-xs text-[#FF6B6B]">
              UK
            </div>
            <div>
              <span className="font-display font-extrabold text-[#F5F7F4] text-base tracking-wide">
                Uttam Kumar<span className="text-[#FF6B6B]">.</span>
              </span>
              <p className="text-[11px] font-mono text-[#929B93]">
                Frontend &amp; MERN Stack Developer
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium">
            {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
              <Link
                key={item}
                to={item}
                smooth
                duration={500}
                offset={-80}
                className="hover:text-[#FF6B6B] cursor-pointer transition"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/uttam9721"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B] hover:text-[#FF6B6B] transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/uttam-fullstack"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B] hover:text-[#FF6B6B] transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:uttammaurya377@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B] hover:text-[#FF6B6B] transition"
            >
              <FaEnvelope />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2.5 rounded-xl bg-[#FF6B6B] text-[#090B0A] hover:bg-[#ff8585] transition"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#929B93]/80">
          <p>© {new Date().getFullYear()} Uttam Kumar. All rights reserved.</p>
          <p>Engineered by Uttam Kumar</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
