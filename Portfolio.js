import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaReact,
  FaPython,
  FaJava,
  FaDatabase,
} from "react-icons/fa";

function App() {
  const projects = [
    {
      title: "Nutrition Tracker",
      desc: "Smart Android application for nutrition tracking and analytics.",
      tech: "Android • Firebase • Java",
      emoji: "🥗",
    },
    {
      title: "Queue Management System",
      desc: "Modern queue optimization platform for efficient customer handling.",
      tech: "React • Flask • MySQL",
      emoji: "📊",
    },
  ];

  const skills = [
    "React",
    "JavaScript",
    "Python",
    "Java",
    "Machine Learning",
    "NLP",
    "Firebase",
    "Flask",
    "MySQL",
    "REST APIs",
  ];

  return (
    <div className="bg-[#050816] text-white overflow-x-hidden">
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full"></div>

      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Portfolio
          </h1>

          <div className="flex gap-8 text-sm md:text-base">
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-cyan-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <span className="px-6 py-3 rounded-full border border-cyan-400/30 bg-white/5 backdrop-blur-lg text-cyan-400 tracking-[3px] text-sm">
              OPEN FOR INTERNSHIPS & PLACEMENTS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-[55px] md:text-[95px] font-black leading-tight"
          >
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              G P Sreematii
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-cyan-400 text-2xl md:text-3xl font-semibold mt-6"
          >
            Full Stack Developer • AI Enthusiast
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="max-w-4xl mx-auto mt-8 text-slate-300 text-lg md:text-2xl leading-10"
          >
            Passionate about building futuristic digital experiences,
            scalable backend systems, AI-powered applications,
            and impactful modern web platforms.
          </motion.p>

          {/* Buttons */}
          <div className="flex justify-center gap-6 flex-wrap mt-12">
            <a
              href="https://github.com/sreematiigp2022-svg"
              target="_blank"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 font-bold hover:scale-105 transition duration-300 shadow-[0_0_40px_rgba(34,211,238,0.4)]"
            >
              <FaGithub className="inline mr-2" />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/sreematii-g-p-36b628270/"
              target="_blank"
              className="px-8 py-4 rounded-2xl border border-cyan-400 text-cyan-400 font-bold hover:bg-cyan-400 hover:text-black transition duration-300"
            >
              <FaLinkedin className="inline mr-2" />
              LinkedIn
            </a>
          </div>

          {/* Floating Icons */}
          <div className="flex justify-center gap-8 mt-16 text-5xl text-cyan-400/80">
            <FaReact className="animate-spin" style={{ animationDuration: "8s" }} />
            <FaPython />
            <FaJava />
            <FaDatabase />
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-28"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-12"
        >
          <h2 className="text-5xl font-black mb-8 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>

          <p className="text-slate-300 text-xl leading-10">
            I enjoy building modern web applications, scalable full stack platforms, and AI-powered solutions that solve real-world problems. Passionate about software development, innovation, and creating impactful digital experiences through clean design and efficient technology.
          </p>
        </motion.div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="py-28 bg-[#0b1120]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Tech Stack
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.05,
                }}
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center backdrop-blur-xl hover:border-cyan-400 transition duration-300"
              >
                ⚡ {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            ["4+", "Major Projects"],
            ["8.63", "Current CGPA"],
            ["AI", "Focused Learning"],
          ].map((item, index) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={index}
              className="bg-white/5 border border-white/10 rounded-[35px] p-10 text-center backdrop-blur-xl"
            >
              <h1 className="text-6xl font-black text-cyan-400 mb-4">
                {item[0]}
              </h1>

              <p className="text-slate-300 text-lg">
                {item[1]}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="py-28"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                key={index}
                className="bg-white/5 border border-white/10 rounded-[35px] p-10 backdrop-blur-xl hover:border-cyan-400 transition duration-300"
              >
                <div className="text-5xl mb-6">
                  {project.emoji}
                </div>

                <h3 className="text-3xl font-bold mb-6">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-lg leading-9">
                  {project.desc}
                </p>

                <div className="mt-8 text-cyan-400 font-semibold">
                  {project.tech}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-28"
      >
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 border border-white/10 rounded-[40px] p-14 text-center backdrop-blur-2xl"
          >
            <h2 className="text-5xl font-black mb-10 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Let's Connect
            </h2>

            <p className="text-slate-300 text-xl leading-10">
              Open to internships, placements,
              collaborations, and exciting software
              engineering opportunities.
            </p>

            <div className="mt-10 text-2xl text-cyan-400 font-bold">
              📧 gpsreematii@gmail.com
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default App;