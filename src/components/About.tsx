import { siteData } from "@/data";
import { CheckCircle2, Target, Eye } from "lucide-react";
import * as motion from "motion/react-client";

export function About() {
  return (
    <section id="about" className="py-24 bg-transparent backdrop-blur-md relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute top-24 left-0 w-72 h-72 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Info */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <div className="inline-flex items-center gap-2 text-blue-400 font-bold mb-4 tracking-wider text-sm uppercase bg-blue-500/10 px-4 py-2 rounded-full">
              About Us
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8 tracking-tight">
              Who We Are
            </h2>
            <div className="space-y-6 text-slate-300 leading-relaxed text-lg font-medium whitespace-pre-wrap">
              {siteData.about.whoWeAre}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {siteData.about.stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={stat.label} 
                  className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(37,99,235,0.1)] transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-blue-400" />
                  </div>
                  <div className="text-4xl font-extrabold text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">{stat.value}</div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-900/60 to-indigo-900/60 backdrop-blur-xl border border-blue-500/20 p-12 rounded-[2.5rem] text-white relative overflow-hidden group shadow-[0_8px_30px_rgba(37,99,235,0.15)]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
              <Target className="w-40 h-40 text-blue-400" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-500/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-blue-500/30">
                <Target className="w-8 h-8 text-blue-300" />
              </div>
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight">Our Mission</h3>
              <p className="text-blue-100/90 text-xl leading-relaxed font-medium">{siteData.about.mission}</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-purple-900/60 to-fuchsia-900/60 backdrop-blur-xl border border-purple-500/20 p-12 rounded-[2.5rem] text-white relative overflow-hidden group shadow-[0_8px_30px_rgba(168,85,247,0.15)]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
              <Eye className="w-40 h-40 text-purple-400" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-purple-500/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-purple-500/30">
                <Eye className="w-8 h-8 text-purple-300" />
              </div>
              <h3 className="text-3xl font-extrabold mb-4 tracking-tight">Our Vision</h3>
              <p className="text-purple-100/90 text-xl leading-relaxed font-medium">{siteData.about.vision}</p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-white mb-6 tracking-tight">Our Core Values</h2>
            <p className="text-lg text-slate-300 font-medium leading-relaxed">The principles that guide our decisions, actions, and the way we work together to deliver excellence.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {siteData.about.coreValues.map((value, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                key={value}
                className="flex flex-col lg:flex-row items-center lg:items-start gap-3 sm:gap-4 bg-slate-900/50 backdrop-blur-md border border-white/10 shadow-sm p-4 sm:p-6 rounded-2xl hover:shadow-md hover:border-blue-500/30 transition-all duration-300 group text-center lg:text-left"
              >
                <div className="bg-blue-500/10 p-2 rounded-xl group-hover:bg-blue-900/30 transition-colors shrink-0">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
                </div>
                <span className="font-bold text-slate-100 text-sm sm:text-base lg:text-lg leading-tight flex-1 break-words lg:pt-1">{value}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
