/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, ExternalLink, Code, Briefcase, GraduationCap, User, ChevronDown } from "lucide-react";
import { PROFILE, SKILLS, PROJECTS, EXPERIENCE, EDUCATION } from "./constants";

const Section = ({ title, icon: Icon, children, id }: { title: string; icon: any; children: ReactNode; id: string }) => (
  <section id={id} className="py-20 px-6 max-w-6xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 mb-12"
    >
      <div className="p-3 bg-indigo-500/10 rounded-xl">
        <Icon className="w-6 h-6 text-indigo-400" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-white">{title}</h2>
    </motion.div>
    {children}
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-300 font-sans selection:bg-indigo-500/30">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0c]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-white font-bold text-xl tracking-tighter">AC.</span>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="px-4 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-slate-200 transition-colors"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-400/10 rounded-full border border-indigo-400/20">
            Available for Internships
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter leading-tight">
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{PROFILE.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-10 leading-relaxed font-light">
            {PROFILE.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-500 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20"
            >
              View Projects
            </a>
            <div className="flex gap-2">
              {[
                { icon: Github, href: PROFILE.github },
                { icon: Linkedin, href: PROFILE.linkedin },
                { icon: Mail, href: `mailto:${PROFILE.email}` },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors"
                >
                  <social.icon className="w-6 h-6 text-white" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10"
        >
          <ChevronDown className="w-6 h-6 text-slate-500" />
        </motion.div>
      </header>

      {/* About Section */}
      <Section title="About Me" icon={User} id="about">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg leading-relaxed">
            <p>{PROFILE.about}</p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              {EDUCATION.map((edu, i) => (
                <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <GraduationCap className="w-5 h-5 text-indigo-400 mb-2" />
                  <h4 className="text-white font-bold text-sm">{edu.school}</h4>
                  <p className="text-xs text-slate-500">{edu.degree}</p>
                  <p className="text-xs text-indigo-400 mt-1">GPA: {edu.gpa}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <img
              src="https://picsum.photos/seed/profile/600/600"
              alt="Profile"
              className="relative rounded-3xl w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section title="Technical Skills" icon={Code} id="skills">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/[0.07] transition-all"
            >
              <h3 className="text-white font-bold mb-4 text-lg">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:border-indigo-500/50 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section title="Featured Projects" icon={Code} id="projects">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/[0.07] transition-all"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a href={project.github} className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={project.link} className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <span key={j} className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Experience Section */}
      <Section title="Experience" icon={Briefcase} id="experience">
        <div className="space-y-8">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="relative pl-8 border-l border-white/10 pb-8 last:pb-0">
              <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <span className="text-sm font-medium text-indigo-400">{exp.period}</span>
              </div>
              <p className="text-lg text-slate-300 mb-2">{exp.company}</p>
              <p className="text-slate-400 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section title="Get In Touch" icon={Mail} id="contact">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[2.5rem] p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Let's work together</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            I'm currently looking for internship opportunities and open-source projects to contribute to.
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-bold rounded-2xl hover:bg-slate-100 transition-all hover:scale-105 active:scale-95"
          >
            <Mail className="w-5 h-5" />
            Send an Email
          </a>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}
