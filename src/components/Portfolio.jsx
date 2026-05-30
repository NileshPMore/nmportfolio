import { motion } from "framer-motion";

export default function Portfolio() {
  const skills = [
    "PHP",
    "Laravel",
    "React.js",
    "JavaScript",
    "Python",
    "MySQL",
    "Oracle SQL",
    "PL/SQL",
    "Bootstrap",
    "HTML",
    "CSS",
    "jQuery",
  ];

  const projects = [
    {
      title: "E-Commerce & Booking Platform",
      tech: "React.js • REST API • Responsive UI",
      description:
        "Built a scalable e-commerce and booking platform with responsive design, product management, and backend API integration.",
    },
    {
      title: "Finmon Bank System",
      tech: "Oracle SQL • Financial Systems",
      description:
        "Worked on bank reconciliation systems handling pointing and non-pointing transactions with improved accuracy and performance.",
    },
   {
    title: "Digital Account Opening & Amendment System",
    tech: "PHP • Laravel • Oracle SQL • PL/SQL • Bootstrap • jQuery",
    description:
        "Developed a comprehensive banking onboarding and customer maintenance platform supporting Savings, Current, Salary, Joint, NRI, and Corporate account opening workflows. Implemented eKYC verification, document upload and validation, customer onboarding, amendment and profile update processes, maker-checker approval workflows, and integration with core banking systems. Optimized Oracle SQL queries and PL/SQL procedures to enhance performance, security, and operational efficiency."
        },

        {
    title: "Banking Audit & Risk Management System",
    tech: "PHP • Laravel • Oracle SQL • PL/SQL • Bootstrap • jQuery",
    description:
        "Developed an enterprise banking audit and risk management platform for monitoring financial operations, compliance checks, and risk assessment. Implemented monthly, quarterly, and annual audit report generation, automated calculation engines, risk scoring mechanisms, exception tracking, compliance monitoring, audit workflow management, approval processes, and dashboard analytics."
    },
    {
      title: "Android MCA Project",
      tech: "Firebase • Android",
      description:
        "Created a secure Android application using Firebase Authentication with Material Design implementation.",
    },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            Nilesh<span className="text-cyan-400">.dev</span>
          </h1>

          <nav className="hidden md:flex gap-8 text-slate-300">
            <a href="#about" className="hover:text-cyan-400">
              About
            </a>
            <a href="#skills" className="hover:text-cyan-400">
              Skills
            </a>
            <a href="#experience" className="hover:text-cyan-400">
              Experience
            </a>
            <a href="#projects" className="hover:text-cyan-400">
              Projects
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 mb-6">
            💻 Senior Full Stack Developer
          </div>

          <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            Building Modern
            <span className="block text-cyan-400">Web Experiences</span>
          </h1>

          <p className="text-slate-300 text-lg leading-8 mb-8">
            Experienced Web Developer with 4+ years of expertise in Laravel,
            React.js, Oracle SQL, REST APIs, and scalable full-stack
            applications.
          </p>

          <div className="flex gap-4 flex-wrap mb-8">
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600"
            >
              View Projects
            </button>

           <button
  onClick={() => {
    const link = document.createElement("a");
    link.href = "/NileshMore.pdf";
    link.download = "NileshMore.pdf";
    link.click();
  }}
  className="px-8 py-4 rounded-2xl border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition duration-300"
>
  Download Resume
</button>
          </div>

          <div className="flex flex-wrap gap-6 text-slate-400">
            <div>📍 Kalyan, India</div>
            <div>📧 npmore28@gmail.com</div>
            <div>📞 +91 9769274629</div>
          </div>
        </motion.div>

        <div className="flex justify-center">
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 p-1">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-7xl font-black text-cyan-400">
              NM
            </div>
            
          </div>
          
        </div>
        
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-cyan-400 mb-4">
              About Me
            </h2>

            <p className="text-slate-300 leading-8">
              Skilled in building secure, scalable, and high-performance web
              applications using Laravel, React.js, MySQL, and Oracle SQL.
              Passionate about solving technical challenges and delivering
              business-focused solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
              <div className="text-4xl mb-3">💼</div>
              <h3 className="text-3xl font-bold">4+</h3>
              <p className="text-slate-400">Years Experience</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
              <div className="text-4xl mb-3">🌐</div>
              <h3 className="text-3xl font-bold">4+</h3>
              <p className="text-slate-400">Projects Completed</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
              <div className="text-4xl mb-3">🗄️</div>
              <h3 className="text-3xl font-bold">REST</h3>
              <p className="text-slate-400">API Development</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
              <div className="text-4xl mb-3">💻</div>
              <h3 className="text-3xl font-bold">Full Stack</h3>
              <p className="text-slate-400">Development</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-center text-5xl font-bold mb-12">
          Technical <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {skills.map((skill) => (
            <motion.div
              key={skill}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-center text-5xl font-bold mb-12">
          Work <span className="text-cyan-400">Experience</span>
        </h2>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <div className="flex flex-col md:flex-row justify-between mb-8">
            <div>
              <h3 className="text-3xl font-bold">
                AppinSource Technologies
              </h3>
              <p className="text-cyan-400">Senior Web Developer</p>
            </div>

            <div className="text-slate-400">
              Jan 2022 – Apr 2026
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-950 p-5 rounded-xl">
              Developed scalable web applications and secure REST APIs.
            </div>

            <div className="bg-slate-950 p-5 rounded-xl">
              Optimized MySQL and Oracle SQL queries.
            </div>

            <div className="bg-slate-950 p-5 rounded-xl">
              Built responsive React.js interfaces.
            </div>

            <div className="bg-slate-950 p-5 rounded-xl">
              Mentored junior developers.
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-center text-5xl font-bold mb-12">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -5 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-sm mb-4">
                {project.tech}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-slate-300">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
          <div>
            <h3 className="text-2xl font-bold">
              Nilesh<span className="text-cyan-400">.dev</span>
            </h3>
            <p className="text-slate-400">
              Senior Full Stack Web Developer
            </p>
          </div>

          <div className="flex gap-4 mt-4 md:mt-0 text-2xl">
            <span>🐙</span>
            <span>💼</span>
           
          </div>
        </div>
      </footer>
    </div>
  );
}