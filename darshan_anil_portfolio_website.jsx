export default function Portfolio() {
  const experiences = [
    {
      role: "Mechanical Design Engineer",
      company: "AerX Labs India Pvt. Ltd",
      period: "Oct 2024 – Present",
      highlights: [
        "Delivered flight simulators (ALH Dhruv Mk III, HTT-40, DA42) across 57 schools, managing execution, deployment, scheduling, cost, and stakeholders.",
        "Led MK-16 ejection seat replica project for HAL from design through fabrication and delivery.",
        "Coordinated testing and FEA of airborne data units with quality and compliance oversight.",
        "Managed cross-functional execution for aerospace and defense systems including GE Aerospace and IndiGo collaborations."
      ]
    },
    {
      role: "Mechanical Design & Development Engineer",
      company: "Truspectra India Pvt. Ltd",
      period: "Jan 2024 – Oct 2024",
      highlights: [
        "Led autonomous mobile robot development for construction painting applications.",
        "Managed suspension design, kinematics, procurement, and manufacturing timelines.",
        "Ensured DFA, engineering compliance, and system-level integration."
      ]
    },
    {
      role: "Mechanical Design & Analysis Intern",
      company: "Aeronica Advanced Technologies",
      period: "Oct 2023 – Jan 2024",
      highlights: [
        "Developed UAV systems and improved flight stability by 20% through structural and modal analysis."
      ]
    },
    {
      role: "Mechanical Engineering Intern",
      company: "Revogreen Technologies Pvt. Ltd",
      period: "Jul 2022 – Jan 2023",
      highlights: [
        "Managed product lifecycle for lightweight autonomous aircraft mover for defense applications.",
        "Designed hybrid battery assemblies and enclosures."
      ]
    }
  ];

  const projects = [
    {
      title: "SAE BAJA Vehicle Dynamics Lead",
      period: "Jul 2020 – Jun 2023",
      description: "Designed and optimized suspension systems and chassis for an all-terrain 4WD vehicle, improving performance by 27% using MSC Adams and IPG CarMaker while leading a 29-member team.",
    }
  ];

  const skills = [
    "Project Management", "MS Project", "Primavera", "SolidWorks", "ANSYS", "CATIA", "AutoCAD", "Fusion 360", "IPG CarMaker", "MSC Adams", "GD&T", "Vendor Management", "DFM"
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Hero Section */}
      <section className="px-8 md:px-20 py-20 border-b border-slate-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-400 uppercase tracking-[0.3em] text-sm mb-4">Mechanical Engineer • Project Execution • Design Leadership</p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">Darshan Anil</h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Mechanical Engineer specializing in aerospace, UAVs, autonomous systems, and automotive engineering with proven expertise in delivering complex projects through design, scheduling, vendor coordination, and stakeholder management.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:darshananil99@gmail.com" className="px-6 py-3 rounded-2xl bg-blue-500 hover:bg-blue-400 transition font-medium">
                Contact Me
              </a>
              <a href="https://www.linkedin.com/in/darshananil7" className="px-6 py-3 rounded-2xl border border-slate-600 hover:border-slate-400 transition">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-800">
            <h2 className="text-2xl font-semibold mb-6">Core Expertise</h2>
            <div className="grid grid-cols-2 gap-3">
              {skills.slice(0, 8).map((skill) => (
                <div key={skill} className="bg-slate-800 rounded-xl px-4 py-3 text-sm text-slate-300">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">About Me</h2>
          <p className="text-slate-300 text-lg leading-relaxed max-w-4xl">
            Based in Bengaluru, Karnataka, I bring a strong foundation in mechanical engineering from MIT World Peace University (CGPA 9.13) combined with hands-on leadership across flight simulators, aerospace systems, robotics, and high-performance automotive projects. My work consistently bridges technical engineering depth with project execution excellence.
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section className="px-8 md:px-20 py-20 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Professional Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-lg">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-3">
                  <div>
                    <h3 className="text-2xl font-semibold">{exp.role}</h3>
                    <p className="text-blue-400 text-lg">{exp.company}</p>
                  </div>
                  <span className="text-slate-400">{exp.period}</span>
                </div>
                <ul className="space-y-3 text-slate-300">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-blue-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Key Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-900 rounded-3xl p-8 border border-slate-800 hover:scale-[1.02] transition-transform">
                <p className="text-blue-400 mb-2">{project.period}</p>
                <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
                <p className="text-slate-300 leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Achievements */}
      <section className="px-8 md:px-20 py-20 bg-slate-900/50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Education</h2>
            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
              <h3 className="text-xl font-semibold">B.Tech in Mechanical Engineering</h3>
              <p className="text-blue-400">MIT World Peace University, Pune</p>
              <p className="text-slate-300 mt-2">CGPA: 9.13</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Awards & Recognition</h2>
            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 space-y-4 text-slate-300">
              <p>• AIR 1 and AIR 2 in BAJA SAE (2020–21, 2021–22)</p>
              <p>• Selected for SPDC Scholarship under Foreign Ministry</p>
              <p>• Certified in composites, welding, and laser manufacturing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-20 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-4 text-slate-400">
          <p>© {new Date().getFullYear()} Darshan Anil</p>
          <div className="flex flex-wrap gap-6">
            <span>Bengaluru, Karnataka</span>
            <span>darshananil99@gmail.com</span>
            <span>+91 7249453517</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
