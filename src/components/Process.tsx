import { siteData } from "@/data";
import * as motion from "motion/react-client";
import { cn } from "@/utils";

export function Process() {
  return (
    <section className="py-32 bg-transparent backdrop-blur-md relative overflow-hidden">
      <div className="absolute inset-0 bg-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 text-blue-400 font-bold mb-4 tracking-wider text-sm uppercase bg-blue-500/10 px-4 py-2 rounded-full">
            Development Process
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            How We Work
          </h2>
          <p className="text-lg text-slate-300 font-medium leading-relaxed">
            A proven, agile methodology to ensure your project is delivered on time, within budget, and to the highest quality standards.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[40px] left-8 right-8 h-1 bg-gradient-to-r from-blue-100 via-indigo-200 to-purple-100 rounded-full z-0"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-7 gap-6 md:gap-4 relative z-10">
            {siteData.process.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
                  key={step.title}
                  className="flex flex-col items-center text-center group relative"
                >
                  <div className="w-20 h-20 bg-slate-900/50 backdrop-blur-md rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border-2 border-transparent flex items-center justify-center mb-6 group-hover:border-blue-400 group-hover:shadow-[0_8px_30px_rgba(37,99,235,0.15)] transition-all duration-300 transform group-hover:-translate-y-2 relative z-10">
                    <Icon className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute -bottom-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
                      0{idx + 1}
                    </div>
                  </div>
                  
                  <div className="bg-slate-900/50 backdrop-blur-md/80 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-white/10 group-hover:shadow-md transition-shadow w-full">
                    <h3 className="text-sm font-extrabold text-white mb-2 group-hover:text-blue-400 transition-colors">{step.title}</h3>
                    <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
