import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiSocketdotio,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiClerk,
  SiAuth0,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiSwagger,
  SiVite,
  SiNpm,
} from "react-icons/si";
import { FaLaptopCode, FaServer, FaDatabase, FaTools, FaShieldAlt, FaKey } from "react-icons/fa";

const Skills = () => {
  const skillGroups = [
    {
      title: "Frontend & Client Architecture",
      icon: <FaLaptopCode className="text-[#FF6B6B]" />,
      description: "Building responsive, accessible, and fast user interfaces with modern React ecosystem.",
      items: [
        { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-[#F5F7F4]" /> },
        { name: "JavaScript (ES6+)", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "Redux Toolkit", icon: <SiRedux className="text-[#764ABC]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
        { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
        { name: "CSS3", icon: <SiCss3 className="text-[#1572B6]" /> },
      ],
    },
    {
      title: "Backend & Real-Time Services",
      icon: <FaServer className="text-[#FF6B6B]" />,
      description: "Architecting secure RESTful endpoints, auth flows, and real-time WebSocket communication.",
      items: [
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        { name: "NestJS", icon: <SiNestjs className="text-[#E0234E]" /> },
        { name: "Express.js", icon: <SiExpress className="text-[#F5F7F4]" /> },
        { name: "Socket.io", icon: <SiSocketdotio className="text-[#F5F7F4]" /> },
        { name: "RESTful APIs", icon: <FaServer className="text-[#FF6B6B]" /> },
      ],
    },
    {
      title: "Authentication & Identity",
      icon: <FaShieldAlt className="text-[#FF6B6B]" />,
      description: "User onboarding, token lifecycles, OAuth providers, and role-based access control.",
      items: [
        { name: "Firebase Auth", icon: <SiFirebase className="text-[#FFCA28]" /> },
        { name: "Clerk", icon: <SiClerk className="text-[#6C47FF]" /> },
        { name: "Auth0", icon: <SiAuth0 className="text-[#EB5424]" /> },
        { name: "JWT Auth", icon: <FaKey className="text-[#FF6B6B]" /> },
        { name: "RBAC", icon: <FaShieldAlt className="text-[#FF6B6B]" /> },
      ],
    },
    {
      title: "Databases & Storage",
      icon: <FaDatabase className="text-[#FF6B6B]" />,
      description: "Schema design, indexing query patterns, caching, and persistent storage.",
      items: [
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "Mongoose", icon: <SiMongodb className="text-[#880000]" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "SQL / MySQL", icon: <SiMysql className="text-[#4479A1]" /> },
        { name: "Redis", icon: <SiRedis className="text-[#DC382D]" /> },
      ],
    },
    {
      title: "Tooling, DevOps & Workflows",
      icon: <FaTools className="text-[#FF6B6B]" />,
      description: "Production packaging, version control, API validation, and containerization.",
      items: [
        { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
        { name: "GitHub", icon: <SiGithub className="text-[#F5F7F4]" /> },
        { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
        { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
        { name: "Swagger", icon: <SiSwagger className="text-[#85EA2D]" /> },
        { name: "Vite", icon: <SiVite className="text-[#646CFF]" /> },
        { name: "NPM", icon: <SiNpm className="text-[#CB3837]" /> },
      ],
    },
  ];

  return (
    <section
      id="Skills"
      className="relative py-20 bg-[#090B0A] text-[#F5F7F4] border-t border-[#FF6B6B]/15 overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-[#FF6B6B] mb-3">
            // 03. Technical Stack
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Core <span className="text-accent-gradient">Technologies</span>
          </h2>
          <p className="text-[#929B93] text-sm sm:text-base mt-3 max-w-2xl">
            Production-tested tools and frameworks I use to architect fast, reliable, and scalable full-stack applications.
          </p>
        </motion.div>

        {/* Skill Category Cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`p-6 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/15 hover:border-[#FF6B6B]/40 transition group ${
                idx === skillGroups.length - 1 && skillGroups.length % 2 !== 0
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/25 flex items-center justify-center text-lg">
                  {group.icon}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#F5F7F4]">
                  {group.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#929B93] mb-5">
                {group.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {group.items.map((tech) => (
                  <motion.div
                    key={tech.name}
                    whileHover={{ y: -2, borderColor: "rgba(255,107,107,0.5)" }}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/15 transition cursor-default"
                  >
                    <span className="text-base shrink-0">{tech.icon}</span>
                    <span className="font-mono text-xs text-[#F5F7F4] truncate">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
