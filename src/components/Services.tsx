import { siteData } from "@/data";
import { Check } from "lucide-react";
import * as motion from "motion/react-client";

export function Services() {
  return (
    <section id="services" className="py-24 bg-transparent backdrop-blur-md relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-900/30 rounded-full blur-[100px] opacity-60"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-900/30 rounded-full blur-[100px] opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-blue-400 font-bold mb-4 tracking-wider text-sm uppercase bg-blue-500/10 px-4 py-2 rounded-full">
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Comprehensive IT Solutions
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            We offer end-to-end software development services tailored to your business needs, ensuring quality, security, and scalability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {siteData.services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={service.title}
                className="group relative bg-slate-900/50 backdrop-blur-md rounded-3xl p-8 shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col border border-white/10 hover:border-transparent"
              >
                {/* Gradient border effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/400 via-indigo-500 to-purple-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-[2px] scale-[1.02]"></div>
                <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-md rounded-3xl z-0 transition-transform duration-300"></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-900/40 to-indigo-900/40 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-md">
                    <Icon className="w-7 h-7 text-blue-400 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-colors">{service.title}</h3>
                  <p className="text-slate-300 text-sm mb-8 flex-grow leading-relaxed">{service.description}</p>
                  
                  <ul className="space-y-3 mt-auto">
                    {service.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-200 font-medium">
                        <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-blue-400" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                    {service.features.length > 4 && (
                      <li className="text-sm font-bold text-blue-400 pt-2 flex items-center gap-1">
                        + {service.features.length - 4} more features
                      </li>
                    )}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
