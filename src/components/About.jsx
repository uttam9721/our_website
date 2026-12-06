import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaAward,
  FaRocket,
  FaShieldAlt,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const About = () => {
  const experiences = [
    {
      company: "I-next Web Technologies Pvt. Ltd.",
      role: "Frontend Developer",
      period: "Apr 2026 — Present",
      location: "Chandigarh, India",
      type: "Full-Time",
      website: "https://inextwebtechnologies.com/",
      description:
        "Developing and maintaining ERP-based internal web applications and B2B platforms supporting 8+ enterprise modules.",
      highlights: [
        "Developed and maintained ERP web applications and B2B platforms using React.js, TypeScript, Tailwind CSS, HTML5, and CSS3.",
        "Built 15+ scalable, reusable React.js components for ERPAG, improving UI maintainability and reducing component re-render cycles by 25%.",
        "Optimized ERPAG dashboard modules using memoization and lazy-loaded routes, reducing initial bundle size by ~30%.",
        "Integrated 20+ REST APIs across Aspice Affair B2B solutions, collaborating closely on Node.js/Express endpoint contracts.",
      ],
      skills: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs", "TanStack Query"],
    },
    {
      company: "LzyCrazy Pvt. Ltd.",
      role: "Full Stack Web Developer Intern",
      period: "Nov 2025 — Mar 2026",
      location: "Noida, UP (Remote)",
      type: "Internship",
      website: "https://lzycrazy.com/",
      description:
        "Delivered production-ready features for Lzycrazy Academy (LMS) and a real-time dating web application with 100% responsive UI built from scratch.",
      highlights: [
        "Built and consumed Node.js/Express REST APIs, and implemented secure authentication and role-based access control (RBAC) spanning 3 distinct user roles with MongoDB-backed collections.",
        "Refactored global state management using Context API across 3 core modules, cutting unnecessary re-renders by 20% and reducing page interaction latency.",
      ],
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Context API", "RBAC"],
    },
    {
      company: "Amzsoft Innovexa Pvt. Ltd.",
      role: "Web Development Intern",
      period: "Jul 2024 — Dec 2024",
      location: "Lucknow, UP",
      type: "Internship",
      website: "https://www.amzsoftinnovexa.com/",
      description:
        "Engineered a Learning Management System (LMS) with a React.js frontend and Node.js/Express.js REST APIs on the backend.",
      highlights: [
        "Implemented JWT authentication and role-based routing across 4 user roles, with MongoDB-backed services powering an interactive course dashboard.",
        "Collaborated in an Agile/Scrum team of 6 with 50+ Git-based code reviews and built 10+ reusable components.",
      ],
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Agile/Scrum"],
    },
  ];

  const stats = [
    { value: "1.5+", label: "Years Experience", sub: "Commercial Engineering" },
    { value: "20+", label: "Projects Shipped", sub: "ERP, FinTech, Robotics, B2B" },
    { value: "180+", label: "LeetCode Solved", sub: "Data Structures & Algorithms" },
    { value: "1", label: "NPM Package", sub: "cb-react-smart-loader" },
  ];

  const milestones = [
    {
      icon: <SiLeetcode className="text-[#FF6B6B]" />,
      title: "180+ LeetCode DSA Solved",
      desc: "Strengthened problem-solving across arrays, trees, graphs, and dynamic programming.",
      link: "https://leetcode.com/u/uttammaurya01/",
    },
    {
      icon: <FaAward className="text-[#FF6B6B]" />,
      title: "Web Development — GeeksforGeeks",
      desc: "Certified in full-stack architecture, REST APIs, and database modeling (2024).",
      link: null,
    },
    {
      icon: <FaRocket className="text-[#FF6B6B]" />,
      title: "Published NPM Library",
      desc: "Author of cb-react-smart-loader on npmjs.com for the React ecosystem.",
      link: "https://www.npmjs.com/package/cb-react-smart-loader",
    },
    {
      icon: <FaShieldAlt className="text-[#FF6B6B]" />,
      title: "Enterprise Production Systems",
      desc: "Engineered Robotics Teleoperation, FinTech, Fleet & HR Operations, and B2B platforms.",
      link: null,
    },
  ];

  return (
    <section
      id="About"
      className="relative py-24 bg-[#090B0A] text-[#F5F7F4] border-t border-[#FF6B6B]/15 overflow-hidden"
    >
      <div className="absolute inset-0 dot-matrix pointer-events-none opacity-25"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial About Header & Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-12 gap-10 items-start mb-16"
        >
          <div className="lg:col-span-5">
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-[#FF6B6B] mb-3">
              // 01. About Me
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Engineering{" "}
              <span className="text-accent-gradient">Scalable</span> Web
              Architecture.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[#929B93] text-sm sm:text-base leading-relaxed">
            <p>
              I&apos;m <strong className="text-[#F5F7F4]">Uttam Kumar</strong> (Uttam Maurya), a Frontend &amp; Full-Stack MERN Developer based in Bangalore, India. With <strong className="text-[#FF6B6B]">1.5+ years</strong> of commercial experience, I specialize in building fast, maintainable, and production-grade web applications.
            </p>
            <p>
              From architecting multi-tenant robotics teleoperation dashboards with Auth0 RBAC to optimizing enterprise ERP modules and publishing open-source React libraries, I focus on clean code, performance, and measurable user impact.
            </p>
          </div>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-5 sm:p-6 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B]/45 transition group"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#FF6B6B] mb-1">
                {stat.value}
              </div>
              <div className="font-display font-semibold text-sm sm:text-base text-[#F5F7F4]">
                {stat.label}
              </div>
              <div className="font-mono text-[11px] text-[#929B93] mt-1">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Vertical Timeline */}
        <div id="Experience" className="pt-8 scroll-mt-24">
          <div className="mb-12">
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-[#FF6B6B] mb-2">
              // 02. Experience
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F7F4]">
              Career <span className="text-[#FF6B6B]">Timeline</span>
            </h3>
          </div>

          <div className="relative border-l border-[#FF6B6B]/25 ml-3 sm:ml-6 space-y-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative pl-7 sm:pl-10"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#090B0A] border-2 border-[#FF6B6B] shadow-[0_0_12px_rgba(255,107,107,0.6)]"></span>

                <div className="p-6 sm:p-7 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B]/40 transition">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h4 className="font-display font-bold text-lg sm:text-xl text-[#F5F7F4]">
                          {exp.role}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 font-mono text-[11px] text-[#FF6B6B]">
                          {exp.type}
                        </span>
                      </div>
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF6B6B] hover:underline mt-1"
                      >
                        <FaBriefcase className="text-xs" />
                        <span>{exp.company}</span>
                        <FaExternalLinkAlt className="text-[10px]" />
                      </a>
                    </div>

                    <div className="text-left sm:text-right font-mono text-xs text-[#929B93]">
                      <div className="text-[#F5F7F4]">{exp.period}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>

                  <p className="text-sm text-[#929B93] mb-4">{exp.description}</p>

                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F7F4]/85"
                      >
                        <FaCheckCircle className="text-[#FF6B6B] text-xs mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#090B0A] border border-[#FF6B6B]/15 font-mono text-[11px] text-[#929B93]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key Milestones */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#151A17]/70 border border-[#FF6B6B]/15 hover:border-[#FF6B6B]/35 transition"
            >
              <div className="text-xl mb-3">{m.icon}</div>
              <h5 className="font-display font-bold text-sm text-[#F5F7F4] mb-1.5">
                {m.title}
              </h5>
              <p className="text-xs text-[#929B93] leading-relaxed">{m.desc}</p>
              {m.link && (
                <a
                  href={m.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-3 font-mono text-[11px] text-[#FF6B6B] hover:underline"
                >
                  <span>Verify</span>
                  <FaExternalLinkAlt className="text-[9px]" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
