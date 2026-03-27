export default function Projects() {
  const projects = [
    { 
      id: 1, 
      title: "Visionary Interface", 
      category: "WebGL / Creative", 
      color: "from-blue-600/20 to-purple-900/40" 
    },
    { 
      id: 2, 
      title: "Nano Banana Core", 
      category: "Interactive Tech", 
      color: "from-yellow-600/20 to-orange-900/40" 
    },
    { 
      id: 3, 
      title: "Dark Matter OS", 
      category: "Dashboard UI", 
      color: "from-zinc-800/40 to-black/80" 
    },
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 tracking-tight">
          Selected Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative h-96 rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(255,255,255,0.03)] cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  {project.category}
                </span>
                <h3 className="text-2xl font-semibold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 ease-out">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
