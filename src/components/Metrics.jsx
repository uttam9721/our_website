import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaTerminal,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const Metrics = () => {
  const dsaTopics = [
    { name: "Arrays & Strings", count: "55+ Problems", progress: 90 },
    { name: "Two Pointers & Sliding Window", count: "30+ Problems", progress: 85 },
    { name: "Hash Maps & Sets", count: "35+ Problems", progress: 85 },
    { name: "Binary Search", count: "25+ Problems", progress: 80 },
    { name: "Trees & Binary Trees", count: "20+ Problems", progress: 75 },
    { name: "Dynamic Programming & Recursion", count: "15+ Problems", progress: 70 },
  ];

  const pinnedRepos = [
    {
      name: "B2B Commerce Platform",
      desc: "Scalable enterprise B2B platform streamlining wholesale buyer and vendor interactions, bulk ordering, and invoice tracking.",
      language: "React.js / TypeScript / Node.js",
      category: "Enterprise B2B",
      link: "https://github.com/uttam9721",
    },
    {
      name: "Qalb",
      desc: "Real-time matchmaking platform built from scratch with React, TypeScript, Tailwind CSS, Firebase auth, and Socket.io live chat.",
      language: "React / TypeScript / Socket.io",
      category: "Real-Time Full-Stack",
      link: "https://qalbsoulmate.com",
    },
    {
      name: "BillNest",
      desc: "Modern invoicing and commercial billing management platform with high-velocity data entry and print-ready PDF generation.",
      language: "React.js / Tailwind CSS / Vercel",
      category: "Commercial Web App",
      link: "https://billnest.modexa.in/",
    },
  ];

  return (
    <section
      id="Stats"
      className="relative py-20 bg-[#090B0A] text-[#F5F7F4] overflow-hidden border-t border-[#FF6B6B]/15"
    >
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-35"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151A17] border border-[#FF6B6B]/25 text-[#FF6B6B] text-xs font-mono uppercase tracking-wider mb-3">
            <FaTerminal className="text-[11px]" />
            <span>Verified Code Analytics</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight">
            Problem solving &amp;{" "}
            <span className="text-accent-gradient">open source activity</span>.
          </h2>
          <p className="text-[#929B93] text-xs sm:text-sm mt-2 max-w-2xl">
            Consistent coding discipline across algorithm challenges, open-source repositories, and system design.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: LeetCode DSA Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 p-6 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/15 space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/30 flex items-center justify-center text-[#FF6B6B]">
                  <SiLeetcode className="text-xl" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#F5F7F4]">
                    LeetCode DSA
                  </h3>
                  <p className="font-mono text-xs text-[#FF6B6B]">
                    180+ Problems Solved
                  </p>
                </div>
              </div>
              <a
                href="https://leetcode.com/u/uttammaurya01/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B0A] border border-[#FF6B6B]/20 hover:border-[#FF6B6B] font-mono text-[11px] text-[#F5F7F4] transition"
              >
                <span>Profile</span>
                <FaExternalLinkAlt className="text-[9px] text-[#FF6B6B]" />
              </a>
            </div>

            <div className="space-y-3.5">
              {dsaTopics.map((topic) => (
                <div key={topic.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#F5F7F4] font-medium">{topic.name}</span>
                    <span className="font-mono text-[#FF6B6B] text-[11px]">{topic.count}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#090B0A] overflow-hidden border border-[#FF6B6B]/10">
                    <div
                      className="h-full rounded-full bg-[#FF6B6B]"
                      style={{ width: `${topic.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Open-Source & Pinned Repositories */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-sm font-display font-bold text-[#F5F7F4]">
                <FaGithub className="text-[#FF6B6B]" />
                <span>Pinned Open-Source &amp; Builds</span>
              </div>
              <a
                href="https://github.com/uttam9721"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#FF6B6B] hover:underline inline-flex items-center gap-1"
              >
                <span>@uttam9721</span>
                <FaExternalLinkAlt className="text-[9px]" />
              </a>
            </div>

            {pinnedRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B]/45 transition group"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h4 className="font-display font-bold text-base text-[#F5F7F4] group-hover:text-[#FF6B6B] transition-colors">
                    {repo.name}
                  </h4>
                  <span className="px-2 py-0.5 rounded bg-[#090B0A] border border-[#FF6B6B]/20 font-mono text-[10px] text-[#FF6B6B]">
                    {repo.category}
                  </span>
                </div>
                <p className="text-xs text-[#929B93] leading-relaxed mb-2.5">
                  {repo.desc}
                </p>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#929B93]">
                  <span>{repo.language}</span>
                  <FaExternalLinkAlt className="text-[10px] text-[#FF6B6B] opacity-70 group-hover:opacity-100" />
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Metrics;
