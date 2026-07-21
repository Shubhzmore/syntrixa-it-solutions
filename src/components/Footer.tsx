import { Facebook, Instagram, Linkedin, Github, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { siteData } from "@/data";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950/80 backdrop-blur-md text-slate-400 py-20 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      
      {/* Decorative blurred backgrounds */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[150px] pointer-events-none translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-900/20 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col items-center gap-12 mb-16">
          
          {/* Brand section */}
          <div className="flex flex-col items-center text-center max-w-2xl">
            <div className="flex items-center gap-2 mb-6 cursor-pointer group" onClick={scrollToTop}>
              <div className="flex flex-col justify-center transition-transform duration-300 group-hover:scale-105">
                <span className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                  Syntrixa
                </span>
                <span className="text-xs md:text-sm font-bold tracking-[0.25em] text-blue-400 uppercase mt-1 pl-1">
                  IT Solutions
                </span>
              </div>
            </div>
            <p className="text-base leading-relaxed mb-8 text-slate-300 font-medium">
              Building Smart Solutions for a Digital Tomorrow. Your vision, our technology. Let's transform the future together.
            </p>
            
            {/* Socials */}
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 text-slate-300 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:-translate-y-1">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 hover:border-pink-500 text-slate-300 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(219,39,119,0.4)] hover:-translate-y-1">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-700 hover:border-blue-600 text-slate-300 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(29,78,216,0.4)] hover:-translate-y-1">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(51,65,85,0.4)] hover:-translate-y-1">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-500 text-slate-300 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:-translate-y-1">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-medium text-slate-400 bg-slate-900/30 p-6 rounded-3xl backdrop-blur-sm">
          <div>© {new Date().getFullYear()} Syntrixa IT Solutions. All Rights Reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
