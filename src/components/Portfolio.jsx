import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaRobot, FaCreditCard, FaCar, FaBoxes, FaUsersCog, FaCode } from "react-icons/fa";

import billnestImg from "../assets/billnest.png";
import flavoroImg from "../assets/flavoro.png";
import dogImg from "../assets/dog.png";
import analyzerImg from "../assets/analyzer.png";
import coinImg from "../assets/coin.png";
import codeImg from "../assets/code.png";
import schoolImg from "../assets/school.png";
import clothingImg from "../assets/image.png";
import floraImg from "../assets/flora.png";
import portfolioImg from "../assets/portfolio.png";

const Portfolio = () => {
  const projects = [
    {
      id: "robotics-control-platform",
      name: "Autonomous Robot Teleoperation & Fleet Control",
      subtitle: "Robotics & Teleoperation",
      image: null,
      icon: <FaRobot className="text-3xl text-[#FF6B6B]" />,
      description:
        "Mission-critical robotics control and teleoperation platform with Auth0 dual login (User/Admin), multi-tenant Organizations, and Swagger OpenAPI endpoints.",
      tech: ["React.js", "Tailwind CSS", "Auth0", "Swagger"],
      demo: "",
      github: null,
    },
    {
      id: "digital-payments-platform",
      name: "Digital Payment & FinTech Platform",
      subtitle: "FinTech Architecture",
      image: null,
      icon: <FaCreditCard className="text-3xl text-[#FF6B6B]" />,
      description:
        "Modern digital payment platform built with React (TSX), NestJS, and PostgreSQL, supporting multi-tier merchant transactions and settlement tracking.",
      tech: ["React.tsx", "TypeScript", "NestJS", "PostgreSQL"],
      demo: "",
      github: null,
    },
    {
      id: "fleet-hr-management",
      name: "HR & Fleet Operations Platform",
      subtitle: "Fleet & HR Operations",
      image: null,
      icon: <FaCar className="text-3xl text-[#FF6B6B]" />,
      description:
        "Enterprise HR and fleet management web app coordinating drivers, vehicle allocations, shift rosters, and digital Car Inspection workflows.",
      tech: ["React.tsx", "TypeScript", "Tailwind CSS", "REST APIs"],
      demo: "",
      github: null,
    },
    {
      id: "planipro",
      name: "Planipro — Aspice Affair B2B",
      subtitle: "Enterprise B2B Platform",
      image: null,
      icon: <FaBoxes className="text-3xl text-[#FF6B6B]" />,
      description:
        "B2B enterprise platform built with React.js, Node.js/Express, MongoDB, and Nginx reverse proxy, featuring lazy-loaded routes and memoization.",
      tech: ["React.js", "Node.js", "MongoDB", "Nginx"],
      demo: "https://planipro.aspiceaffair.com",
      github: null,
    },
    {
      id: "enterprise-crm",
      name: "Enterprise CRM & Pipeline System",
      subtitle: "CRM & Pipeline Platform",
      image: null,
      icon: <FaUsersCog className="text-3xl text-[#FF6B6B]" />,
      description:
        "Custom CRM platform tracking customer lifecycles, sales pipeline stages, lead filtering, deal forecasting, and agent performance metrics.",
      tech: ["React.tsx", "TypeScript", "Tailwind CSS", "Axios"],
      demo: "",
      github: null,
    },
    {
      id: "modexa",
      name: "Modexa",
      subtitle: "Developer Portfolio & AI",
      image: portfolioImg,
      description:
        "Personal engineering studio & portfolio platform built with React.js, Tailwind CSS, Framer Motion, Three.js, and Google Gemini AI.",
      tech: ["React.js", "Three.js", "Framer Motion", "Gemini AI"],
      demo: "https://www.modexa.in/",
      github: "https://github.com/uttam9721",
    },
    {
      id: "qalb-soulmate",
      name: "Qalb Soulmate",
      subtitle: "Real-Time Dating & Matrimonial",
      image: analyzerImg,
      description:
        "Full-stack matchmaking platform featuring real-time Socket.io messaging, authentication, profile discovery, and responsive UI.",
      tech: ["React.js", "Node.js", "MongoDB", "Socket.io"],
      demo: "https://qalbsoulmate.com",
      github: "https://github.com/uttam9721",
    },
    {
      id: "billnest",
      name: "BillNest",
      subtitle: "Billing & Invoice Platform",
      image: billnestImg,
      description:
        "Smart invoicing and billing web application designed for small businesses to generate GST-ready invoices and track payments.",
      tech: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
      demo: "https://billnest.modexa.in/",
      github: "https://github.com/uttam9721",
    },
    {
      id: "crypto-dashboard",
      name: "CryptoPlace — Crypto Dashboard",
      subtitle: "Live Market Tracker",
      image: coinImg,
      description:
        "Real-time cryptocurrency market analytics dashboard with live price feeds, historical charts, and multi-currency conversion.",
      tech: ["React.js", "CoinGecko API", "Charts", "CSS3"],
      demo: "https://coin-weld-zeta.vercel.app/",
      github: "https://github.com/uttam9721",
    },
    {
      id: "lms-elearning",
      name: "DPGIC — LMS / E-learning",
      subtitle: "Academic Portal",
      image: schoolImg,
      description:
        "Scalable Learning Management System with role-based routing across 4 user roles, interactive course dashboards, and JWT auth.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      demo: "https://dpgic.vercel.app/",
      github: "https://github.com/uttam9721",
    },
    {
      id: "rudrastyles",
      name: "RudraStyles",
      subtitle: "E-Commerce Apparel Catalog",
      image: clothingImg,
      description:
        "Modern e-commerce storefront featuring dynamic product filtering, cart state management, and responsive product galleries.",
      tech: ["React.js", "Redux", "Tailwind CSS", "JavaScript"],
      demo: "https://rudraStyles.vercel.app/",
      github: "https://github.com/uttam9721/rudraStyles",
    },
    {
      id: "flavoro",
      name: "Gokul Sweets / Flavoro",
      subtitle: "Food Ordering Platform",
      image: flavoroImg,
      description:
        "Interactive food ordering web app with category filtering, dynamic cart management, and smooth checkout experience.",
      tech: ["React.js", "Redux Toolkit", "Tailwind CSS"],
      demo: "https://flavoro-amber.vercel.app/",
      github: "https://github.com/uttam9721/flavoro",
    },
    {
      id: "petworld",
      name: "PetWorld",
      subtitle: "Pet Adoption Full-Stack",
      image: dogImg,
      description:
        "Full-stack pet adoption platform connecting pet lovers with shelters, complete with search filters and adoption workflows.",
      tech: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
      demo: "https://pet-word.vercel.app/",
      github: "https://github.com/uttam9721/petWord",
    },
    {
      id: "devscope",
      name: "DevScope",
      subtitle: "Developer Analytics",
      image: null,
      icon: <FaCode className="text-3xl text-[#FF6B6B]" />,
      description:
        "Developer analytics dashboard for tracking GitHub metrics, coding activity, and repository insights.",
      tech: ["React.js", "GitHub API", "Tailwind CSS"],
      demo: "",
      github: "https://github.com/uttam9721/DevScope",
    },
    {
      id: "codeview",
      name: "CodeView",
      subtitle: "Web Code Editor & Runner",
      image: codeImg,
      description:
        "Browser-based code editor and runner supporting live HTML, CSS, and JavaScript preview.",
      tech: ["React.js", "JavaScript", "CSS3"],
      demo: "",
      github: "https://github.com/uttam9721/CodeView_collegeProject",
    },
    {
      id: "floravision",
      name: "FloraVision",
      subtitle: "Botanical Showcase",
      image: floraImg,
      description:
        "Responsive botanical showcase web application with clean UI, plant catalog, and smooth animations.",
      tech: ["React.js", "Tailwind CSS", "JavaScript"],
      demo: "https://floravision-pied.vercel.app/",
      github: "https://github.com/uttam9721",
    },
  ];

  return (
    <section
      id="Projects"
      className="relative py-16 bg-[#090B0A] text-[#F5F7F4] border-t border-[#FF6B6B]/15 overflow-hidden"
    >
      <div className="absolute inset-0 dot-matrix pointer-events-none opacity-25"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-[#FF6B6B] mb-2">
            // 04. Selected Works
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight">
            Featured <span className="text-accent-gradient">Projects</span>
          </h2>
          <p className="text-[#929B93] text-xs sm:text-sm mt-2 max-w-xl">
            Enterprise systems, production web apps, and full-stack platforms engineered with clean architecture.
          </p>
        </motion.div>

        {/* Compact 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="group rounded-xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B]/45 overflow-hidden flex flex-col transition-all duration-300 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)] hover:shadow-[0_12px_30px_-10px_rgba(255,107,107,0.14)]"
            >
              {/* Compact Screenshot or Icon Banner */}
              <div className="relative h-36 sm:h-40 overflow-hidden bg-[#090B0A] border-b border-[#FF6B6B]/15 flex items-center justify-center">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center tech-grid">
                    <div className="p-4 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/25">
                      {project.icon}
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#151A17] via-transparent to-transparent opacity-70 pointer-events-none"></div>
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#090B0A]/85 backdrop-blur-md border border-[#FF6B6B]/25 font-mono text-[10px] text-[#FF6B6B]">
                  {project.subtitle}
                </span>
              </div>

              {/* Compact Content */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#F5F7F4] group-hover:text-[#FF6B6B] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs text-[#929B93] leading-relaxed mt-1 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Tech Badges & Actions */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#090B0A] border border-[#FF6B6B]/15 font-mono text-[10px] text-[#929B93]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {(project.demo || project.github) && (
                    <div className="flex items-center gap-2 pt-2 border-t border-[#FF6B6B]/10">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF6B6B] hover:bg-[#ff8585] text-[#090B0A] font-display font-bold text-[11px] transition"
                        >
                          <span>Live Demo</span>
                          <FaExternalLinkAlt className="text-[9px]" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B0A] hover:bg-[#1c231f] text-[#F5F7F4] border border-[#FF6B6B]/20 hover:border-[#FF6B6B]/50 font-mono text-[11px] transition"
                        >
                          <FaGithub className="text-xs" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
