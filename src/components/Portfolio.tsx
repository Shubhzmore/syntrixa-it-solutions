import { siteData } from "@/data";
import { CheckCircle2, Building2 } from "lucide-react";
import * as motion from "motion/react-client";

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-transparent backdrop-blur-md relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-900/30 rounded-full blur-[100px] opacity-50 -translate-y-1/2"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Projects */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-blue-400 font-bold mb-4 tracking-wider text-sm uppercase bg-blue-500/10 px-4 py-2 rounded-full">
              Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Featured Projects
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.projects.map((project, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={project.title}
                className="group bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl mb-8 flex items-center justify-center border border-gray-200/50 group-hover:border-blue-500/50 transition-colors overflow-hidden relative group/img">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110" />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-bold tracking-widest uppercase text-sm border border-white/30 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg">Preview</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                <p className="text-slate-300 text-base leading-relaxed">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Industries and Why Choose Us */}
        <div className="grid lg:grid-cols-2 gap-16 bg-slate-900/50 backdrop-blur-md p-10 md:p-16 rounded-[2.5rem] shadow-sm border border-white/10">
          
          {/* Industries */}
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-8 tracking-tight">Industries We Serve</h2>
            <div className="flex flex-wrap gap-3">
              {siteData.industries.map((industry, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.02 }}
                  key={industry}
                  className="inline-flex items-center gap-2 bg-slate-800/40 backdrop-blur-md px-5 py-2.5 rounded-xl border border-white/10 text-sm font-bold text-slate-700 hover:bg-blue-500/200/10 hover:text-blue-300 hover:border-blue-500/50 transition-colors cursor-default"
                >
                  <Building2 className="w-4 h-4 text-blue-500" />
                  {industry}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-8 tracking-tight">Why Choose Us</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {siteData.whyChooseUs.map((reason, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  key={reason}
                  className="flex items-start gap-3 group"
                >
                  <div className="mt-0.5 bg-blue-500/10 p-1 rounded-full group-hover:bg-blue-900/30 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  </div>
                  <span className="text-slate-200 text-sm font-semibold pt-1">{reason}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
