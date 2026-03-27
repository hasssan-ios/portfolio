import Scrollytelling from "@/components/Scrollytelling";
import { ProjectGrid } from "@/components/ProjectGrid";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <Scrollytelling />
      
      <div className="relative z-10 bg-black">
        <ProjectGrid />
        
        {/* Footer */}
        <footer className="w-full py-12 px-4 text-center text-gray-500 text-sm border-t border-white/10 relative z-20 bg-[#121212] flex flex-col items-center justify-center gap-6">
          <div className="flex flex-wrap gap-8 items-center justify-center text-gray-400">
            <span className="text-white font-medium text-base uppercase tracking-widest hidden md:inline-block border-r border-white/10 pr-6">Contact Me</span>
            <a href="mailto:hassanalics25@gmail.com" className="hover:text-white transition-colors duration-300">Mail</a>
            <a href="https://wa.me/923038248512" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors duration-300">WhatsApp</a>
            <a href="https://www.linkedin.com/in/hassan-ali-564560323?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors duration-300">LinkedIn</a>
            <a href="https://github.com/hasssan-ios" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">GitHub</a>
          </div>
          <p>© {new Date().getFullYear()} Hassan Ali. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
