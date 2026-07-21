import { siteData } from "@/data";
import { Check, Star, Plus } from "lucide-react";
import * as motion from "motion/react-client";
import { useState } from "react";
import { cn } from "@/utils";

export function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="pricing" className="py-24 bg-transparent backdrop-blur-md relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Pricing */}
        <div className="mb-32">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-blue-400 font-bold mb-4 tracking-wider text-sm uppercase bg-blue-500/10 px-4 py-2 rounded-full">
              Transparent Pricing
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Plans that fit your needs
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {siteData.pricing.map((plan, idx) => {
              const isPopular = plan.plan === "Professional";
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={plan.plan}
                  className={cn(
                    "relative p-8 rounded-3xl transition-all duration-300 flex flex-col group",
                    isPopular 
                      ? "bg-slate-900 text-white shadow-2xl scale-105 z-10 border-0" 
                      : "bg-slate-900/50 backdrop-blur-md border border-white/10 text-white shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1"
                  )}
                >
                  {isPopular && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/400 via-indigo-500 to-purple-500 rounded-3xl opacity-20 blur-xl -z-10"></div>
                      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-3xl pointer-events-none"></div>
                      <div className="absolute -top-5 left-0 right-0 flex justify-center">
                        <span className="bg-gradient-to-r from-blue-900/400 to-purple-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                          Most Popular
                        </span>
                      </div>
                    </>
                  )}
                  
                  <div className="mb-8 relative z-10">
                    <h3 className={cn("text-xl font-bold mb-4", isPopular ? "text-blue-300" : "text-white")}>
                      {plan.plan}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-4 mb-8 flex-grow relative z-10">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className={cn("mt-1 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0", isPopular ? "bg-blue-500/100/20" : "bg-blue-500/10")}>
                          <Check className={cn("w-3 h-3 flex-shrink-0", isPopular ? "text-blue-400" : "text-blue-400")} />
                        </div>
                        <span className={cn("font-medium", isPopular ? "text-slate-300" : "text-slate-300")}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={cn(
                    "w-full py-4 px-6 rounded-xl font-bold transition-all duration-300 relative z-10",
                    isPopular 
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] text-white hover:scale-[1.02]" 
                      : "bg-blue-500/10 text-blue-300 hover:bg-blue-600 hover:text-white"
                  )}>
                    Get Started
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-32">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight text-white">Client Testimonials</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {siteData.testimonials.map((testimonial, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={testimonial.name}
                className="bg-slate-800/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:shadow-lg hover:border-transparent transition-all duration-300 group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/400/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 mb-6 italic leading-relaxed text-lg">"{testimonial.text}"</p>
                <div className="font-bold text-white group-hover:text-blue-400 transition-colors">{testimonial.name}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl font-extrabold tracking-tight text-white">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {siteData.faq.map((item, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                key={item.q}
                className={cn("border rounded-2xl overflow-hidden transition-colors duration-300", openFaq === idx ? "border-blue-200 bg-blue-500/10/30" : "border-white/10 bg-slate-900/50 backdrop-blur-md")}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between font-bold text-left text-white hover:text-blue-400 transition-colors"
                >
                  {item.q}
                  <Plus className={cn("w-5 h-5 transition-transform duration-300", openFaq === idx ? "rotate-45 text-blue-400" : "text-gray-400")} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-slate-300 leading-relaxed font-medium">
                    {item.a}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
