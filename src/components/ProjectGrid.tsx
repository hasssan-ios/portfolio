"use client";

import { motion } from "framer-motion";
import { Shield, ShoppingCart, Gamepad2, Brain, Database, Smartphone, Briefcase } from "lucide-react";

const projects = [
  {
    title: "GuardianEye",
    subtitle: "Secure Mobile Application",
    description: "Developed a secure mobile app for encrypted video recording and cloud storage. Implemented biometric authentication and tamper-proofing to ensure data integrity.",
    icon: <Shield className="w-8 h-8 text-blue-400" />,
    tags: ["Flutter", "Dart", "Cryptography", "Biometrics"]
  },
  {
    title: "MERN E-Commerce",
    subtitle: "Full-Stack Web Platform",
    description: "Designed a dynamic web platform with integrated user authentication and product management. Optimized shopping cart systems and user interaction flows.",
    icon: <ShoppingCart className="w-8 h-8 text-purple-400" />,
    tags: ["MongoDB", "Express.js", "React", "Node.js"]
  },
  {
    title: "Zombie Survival 3D",
    subtitle: "Unity Game Project",
    description: "Created a 3D survival game featuring intelligent enemy AI and interactive level design. Engineered core gameplay mechanics using C# and Unity's physics engine.",
    icon: <Gamepad2 className="w-8 h-8 text-green-400" />,
    tags: ["Unity", "C#", "AI", "Physics Engine"]
  }
];

const skills = [
  { name: "Web Development", items: "MERN Stack, JavaScript, PHP, HTML5, CSS3", icon: <Database className="w-6 h-6" /> },
  { name: "Mobile Development", items: "Flutter and Dart (Cross-platform)", icon: <Smartphone className="w-6 h-6" /> },
  { name: "Game Development", items: "Unity Engine, C# scripting, AI mechanics", icon: <Brain className="w-6 h-6" /> },
];

export const ProjectGrid = () => {
  return (
    <section className="relative z-20 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="mb-24">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight"
        >
          Selected Work
        </motion.h3>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="group relative rounded-3xl overflow-hidden glass p-1 border border-white/10 hover:border-white/30 transition-colors duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="bg-black/40 backdrop-blur-xl rounded-[1.4rem] p-8 h-full flex flex-col relative z-10">
              <div className="p-4 bg-white/5 rounded-2xl inline-flex w-fit mb-6 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                {project.icon}
              </div>

              <h4 className="text-2xl font-bold text-white mb-2">{project.title}</h4>
              <p className="text-blue-400 font-medium text-sm mb-4 uppercase tracking-wider">{project.subtitle}</p>

              <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mb-24">
        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Ongoing Project
          </motion.h3>
          <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="group relative rounded-3xl overflow-hidden glass p-1 border border-white/10 hover:border-white/30 transition-colors duration-500"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="bg-black/40 backdrop-blur-xl rounded-[1.4rem] p-8 md:p-12 relative z-10">
            <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
              <div className="p-4 bg-white/5 rounded-2xl shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                <Briefcase className="w-10 h-10 text-green-400" />
              </div>

              <div className="flex-grow">
                <h4 className="text-3xl font-bold text-white mb-2">Job Application Tracker</h4>
                <p className="text-green-400 font-medium text-sm mb-6 uppercase tracking-wider">Full-Stack SaaS Web Application</p>

                <p className="text-gray-300 font-light leading-relaxed mb-6">
                  A full-stack web application designed to help users efficiently manage and track their job applications in one place. Built using React, Node.js, Express, and MongoDB, the platform provides a modern dashboard with real-time insights, job status tracking, and productivity tools.
                </p>

                <div className="mb-8">
                  <h5 className="text-white font-semibold mb-3">Key Features:</h5>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-400 font-light text-sm">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Secure authentication with JWT</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Job application management</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Dashboard with analytics and charts</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Timeline view for application progress</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Advanced search and filtering</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Dark mode and responsive UI</li>
                    <li className="flex items-start gap-2 col-span-1 md:col-span-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" /> Planned enhancements: auto job import, reminders, Kanban workflow, custom tagging</li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-8">
                  {["React", "Node.js", "Express", "MongoDB", "JWT"].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass border border-white/10 rounded-3xl p-10 bg-black/40 backdrop-blur-xl"
        >
          <h3 className="text-3xl font-bold text-white mb-8">Core Expertise</h3>
          <div className="space-y-6">
            {skills.map(skill => (
              <div key={skill.name} className="flex gap-4 items-start">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 shrink-0 text-white/70">
                  {skill.icon}
                </div>
                <div>
                  <h5 className="text-xl font-semibold text-white mb-1">{skill.name}</h5>
                  <p className="text-gray-400 text-sm">{skill.items}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass border border-white/10 rounded-3xl p-10 bg-black/40 backdrop-blur-xl flex flex-col justify-between"
        >
          <div>
            <h3 className="text-3xl font-bold text-white mb-4">Experience & Education</h3>
            <div className="mb-8">
              <h5 className="text-xl font-semibold text-white">Oracle APEX Developer Intern</h5>
              <p className="text-gray-400 text-sm mb-2">Hunbul Tex (Pvt) Ltd.</p>
              <p className="text-gray-500 text-sm italic">Built and maintained web applications while supporting development tasks in a team environment.</p>
            </div>
            <div>
              <h5 className="text-xl font-semibold text-white">Bachelor of Science in CS</h5>
              <p className="text-gray-400 text-sm mb-2">COMSATS University Islamabad, Abbottabad</p>
              <p className="text-gray-500 text-sm italic">Specialized in Web, Mobile, and Game Development alongside AI and Machine Learning.</p>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/10">
            <h5 className="text-lg font-semibold text-white mb-4">Contact Me</h5>
            <div className="flex flex-col gap-2">
              <a href="mailto:hassanalics25@gmail.com" className="text-gray-400 hover:text-white transition-colors">hassanalics25@gmail.com</a>
              <a href="tel:+923038248512" className="text-gray-400 hover:text-white transition-colors">+92303 8248512</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
