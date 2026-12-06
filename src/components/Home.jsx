import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import ThreeScene from "./ThreeScene";
import ThreeHeroBg from "./ThreeHeroBg";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaTerminal,
  FaCode,
} from "react-icons/fa";
import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

const Home = () => {
  return (
    <section
      id="Home"
      className="relative min-h-screen pt-28 sm:pt-32 pb-20 flex items-center overflow-hidden bg-[#090B0A] text-[#F5F7F4]"
    >
      {/* Subtle Futuristic Grid, 3D Particle Wave & Ambient Neon Glow */}
      <div className="absolute inset-0 z-0 opacity-75 pointer-events-none">
        <ThreeHeroBg />
      </div>
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-45"></div>
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#FF6B6B]/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-[#FF6B6B]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#151A17] border border-[#FF6B6B]/30 shadow-[0_0_20px_rgba(255,107,107,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B6B] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B6B]"></span>
              </span>
              <span className="text-[11px] font-mono font-semibold tracking-widest text-[#FF6B6B] uppercase">
                AVAILABLE FOR OPPORTUNITIES.
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-[#F5F7F4]">
                Building Digital{" "}
                <span className="text-accent-gradient">Experiences</span> That
                Matter.
              </h1>

              <p className="text-base sm:text-lg font-medium text-[#F5F7F4]/90">
                Hi, I&apos;m <span className="text-[#FF6B6B] font-semibold">Uttam Kumar</span> — Frontend Developer &amp; MERN Stack Developer.
              </p>

              {/* Animated Role Text */}
              <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-[#929B93] h-7">
                <FaTerminal className="text-[#FF6B6B] text-xs shrink-0" />
                <TypeAnimation
                  sequence={[
                    "React.js & TypeScript Specialist",
                    2000,
                    "Full-Stack MERN Engineer",
                    2000,
                    "Enterprise UI & ERP Architect",
                    2000,
                    "Open-Source NPM Author",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-[#FF6B6B]"
                />
              </div>
            </div>

            {/* Short Professional Description */}
            <p className="text-sm sm:text-base text-[#929B93] leading-relaxed max-w-2xl">
              1.5+ years of commercial engineering experience crafting high-performance
              React.js, Next.js, and Node.js applications — from enterprise ERP &amp; B2B
              systems to real-time robotics teleoperation platforms.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="Projects"
                smooth
                duration={500}
                offset={-80}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF6B6B] hover:bg-[#ff8585] text-[#090B0A] font-display font-bold text-sm shadow-[0_0_25px_rgba(255,107,107,0.3)] hover:shadow-[0_0_35px_rgba(255,107,107,0.45)] transition cursor-pointer"
              >
                <span>Explore My Work</span>
                <FaArrowRight className="text-xs" />
              </Link>

              <Link
                to="Contact"
                smooth
                duration={500}
                offset={-80}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#151A17] hover:bg-[#1c231f] text-[#F5F7F4] border border-[#FF6B6B]/25 hover:border-[#FF6B6B]/60 font-display font-semibold text-sm transition cursor-pointer"
              >
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-[#FF6B6B]/15 flex flex-wrap items-center gap-5 text-sm text-[#929B93]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#929B93]/70">
                Connect:
              </span>
              <a
                href="https://github.com/uttam9721"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#FF6B6B] transition"
              >
                <FaGithub className="text-base" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/uttam-fullstack"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#FF6B6B] transition"
              >
                <FaLinkedin className="text-base" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:uttammaurya377@gmail.com"
                className="inline-flex items-center gap-2 hover:text-[#FF6B6B] transition"
              >
                <FaEnvelope className="text-base" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Futuristic Interactive Developer Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Outer Neon Ring + Three.js 3D WebGL Backdrop */}
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              <div className="absolute -inset-10 z-0 opacity-80 pointer-events-none">
                <ThreeScene />
              </div>
              <div className="relative z-10 w-full h-full m-4 rounded-3xl border border-[#FF6B6B]/20 bg-[#151A17]/65 backdrop-blur-xl shadow-[0_0_60px_-15px_rgba(255,107,107,0.2)] overflow-hidden">
                <div className="absolute inset-0 dot-matrix opacity-40"></div>
                {/* Top Terminal Bar */}
                <div className="relative z-10 px-4 py-3 border-b border-[#FF6B6B]/15 bg-[#090B0A]/80 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B]"></span>
                  </div>
                  <span className="font-mono text-[11px] text-[#929B93]">
                    uttam.sys // v2.0
                  </span>
                </div>

                {/* Core Code & Metrics Visual */}
                <div className="relative z-10 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 flex items-center justify-center text-[#FF6B6B]">
                        <FaCode className="text-lg" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-sm text-[#F5F7F4]">
                          Uttam Kumar
                        </p>
                        <p className="font-mono text-[11px] text-[#FF6B6B]">
                          Frontend &amp; MERN Architect
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#FF6B6B]/10 border border-[#FF6B6B]/25 font-mono text-[10px] text-[#FF6B6B]">
                      ONLINE
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#090B0A]/90 border border-[#FF6B6B]/15 p-4 font-mono text-xs space-y-1.5 text-[#929B93]">
                    <p>
                      <span className="text-[#FF6B6B]">const</span>{" "}
                      <span className="text-[#F5F7F4]">engineer</span> = {"{"}
                    </p>
                    <p className="pl-4">
                      experience: <span className="text-[#FF6B6B]">&quot;1.5+ Years&quot;</span>,
                    </p>
                    <p className="pl-4">
                      stack: [<span className="text-[#F5F7F4]">&quot;React&quot;</span>,{" "}
                      <span className="text-[#F5F7F4]">&quot;TS&quot;</span>,{" "}
                      <span className="text-[#F5F7F4]">&quot;Node&quot;</span>],
                    </p>
                    <p className="pl-4">
                      dsaSolved: <span className="text-[#FF6B6B]">180+</span>,
                    </p>
                    <p className="pl-4">
                      npmLib: <span className="text-[#F5F7F4]">&quot;cb-react-smart-loader&quot;</span>
                    </p>
                    <p>{"}"};</p>
                  </div>

                  {/* Mini Stat Row */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <div className="p-2.5 rounded-xl bg-[#090B0A]/80 border border-[#FF6B6B]/15 text-center">
                      <p className="font-display font-bold text-base text-[#FF6B6B]">1.5+</p>
                      <p className="font-mono text-[10px] text-[#929B93]">Yrs Exp</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#090B0A]/80 border border-[#FF6B6B]/15 text-center">
                      <p className="font-display font-bold text-base text-[#F5F7F4]">20+</p>
                      <p className="font-mono text-[10px] text-[#929B93]">Projects</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#090B0A]/80 border border-[#FF6B6B]/15 text-center">
                      <p className="font-display font-bold text-base text-[#FF6B6B]">180+</p>
                      <p className="font-mono text-[10px] text-[#929B93]">LeetCode</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-3 right-4 z-20 p-3 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/35 shadow-[0_0_20px_rgba(255,107,107,0.25)] text-[#FF6B6B]"
              >
                <SiReact className="text-2xl" />
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="absolute -bottom-3 left-4 z-20 p-3 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/35 shadow-[0_0_20px_rgba(255,107,107,0.2)] text-[#F5F7F4]"
              >
                <SiTypescript className="text-xl text-[#FF6B6B]" />
              </motion.div>

              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
                className="hidden sm:flex absolute top-1/2 -right-4 z-20 p-2.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/30 text-[#FF6B6B] shadow-lg"
              >
                <SiNodedotjs className="text-xl" />
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
                className="hidden sm:flex absolute top-10 -left-4 z-20 p-2.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/30 text-[#F5F7F4] shadow-lg"
              >
                <SiNextdotjs className="text-xl" />
              </motion.div>

              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="hidden sm:flex absolute -bottom-3 right-10 z-20 p-2.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/30 text-[#FF6B6B] shadow-lg"
              >
                <SiMongodb className="text-xl" />
              </motion.div>

              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
                className="hidden sm:flex absolute bottom-20 -right-4 z-20 p-2.5 rounded-xl bg-[#151A17] border border-[#FF6B6B]/30 text-[#FF6B6B] shadow-lg"
              >
                <SiTailwindcss className="text-xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
