import { siteData } from "@/data";
import * as motion from "motion/react-client";

export function Technologies() {
  const categories = [
    { name: "Frontend", tools: siteData.technologies.frontend },
    { name: "Backend", tools: siteData.technologies.backend },
    { name: "Mobile", tools: siteData.technologies.mobile },
    { name: "Database", tools: siteData.technologies.database },
    { name: "Cloud & DevOps", tools: siteData.technologies.cloud },
  ];

  return (
    <section id="technologies" className="py-24 bg-slate-950/80 backdrop-blur-md text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/30 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-blue-400 font-bold mb-4 tracking-wider text-sm uppercase bg-blue-900/30 border border-blue-500/20 px-4 py-2 rounded-full">
            Technologies We Use
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Modern Tech Stack
          </h2>
          <p className="text-lg text-slate-400 font-medium leading-relaxed">
            We leverage the latest and most reliable technologies to build robust, scalable, and secure software applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {categories.map((category, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={category.name} 
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 hover:bg-slate-900 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <h3 className="text-2xl font-bold mb-8 text-white group-hover:text-blue-400 transition-colors">{category.name}</h3>
              <div className="flex flex-wrap gap-3">
                {category.tools.map((tool, i) => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    key={tool}
                    className="px-5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-sm font-semibold text-slate-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 hover:text-white hover:border-transparent hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all duration-300 cursor-default transform hover:-translate-y-0.5"
                  >
                    {tool}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
