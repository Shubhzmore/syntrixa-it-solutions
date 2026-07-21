import { siteData } from "@/data";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import * as motion from "motion/react-client";
import { useState, FormEvent } from "react";

export function Contact() {
  const contactMethods = [
    { icon: MapPin, title: "Office", content: siteData.contact.office },
    { icon: Phone, title: "Phone", content: siteData.contact.phone },
    { icon: Mail, title: "Email", content: siteData.contact.email },
    { icon: Clock, title: "Working Hours", content: siteData.contact.workingHours },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const phoneNumber = "918329107229"; // Removed '+' and spaces
    const whatsappMessage = `*New Message from Contact Form*
*Name:* ${formData.name}
*Email:* ${formData.email}
*Subject:* ${formData.subject}

*Message:*
${formData.message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-slate-950/80 backdrop-blur-md text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <div>
            <div className="inline-flex items-center gap-2 text-blue-400 font-bold mb-4 tracking-wider text-sm uppercase bg-blue-900/30 border border-blue-500/20 px-4 py-2 rounded-full">
              Get In Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Let's build something great together.
            </h2>
            <p className="text-slate-400 mb-12 text-lg font-medium leading-relaxed">
              Have a project in mind or need technical guidance? Reach out to us, and our team will get back to you shortly.
            </p>

            <div className="space-y-6">
              {contactMethods.map((method, idx) => {
                const Icon = method.icon;
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    key={method.title}
                    className="flex items-center gap-6 p-4 rounded-2xl hover:bg-slate-800/50 transition-colors group"
                  >
                    <div className="w-14 h-14 bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] group-hover:scale-110">
                      <Icon className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 mb-1 tracking-wide uppercase">{method.title}</h4>
                      <p className="text-white font-medium text-lg whitespace-pre-wrap">{method.content}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900/50 backdrop-blur-md rounded-[2.5rem] p-8 lg:p-12 text-white shadow-2xl relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/400/5 to-purple-500/5 rounded-[2.5rem] pointer-events-none"></div>
            <h3 className="text-3xl font-extrabold mb-8 tracking-tight text-white relative z-10">Send us a message</h3>
            <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-200 mb-2">Full Name</label>
                  <input type="text" id="name" value={formData.name} onChange={handleChange} required className="w-full px-5 py-4 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 focus:bg-slate-900/50 backdrop-blur-md transition-all font-medium" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-slate-200 mb-2">Email Address</label>
                  <input type="email" id="email" value={formData.email} onChange={handleChange} required className="w-full px-5 py-4 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 focus:bg-slate-900/50 backdrop-blur-md transition-all font-medium" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-slate-200 mb-2">Subject</label>
                <input type="text" id="subject" value={formData.subject} onChange={handleChange} required className="w-full px-5 py-4 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 focus:bg-slate-900/50 backdrop-blur-md transition-all font-medium" placeholder="How can we help?" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-slate-200 mb-2">Message</label>
                <textarea id="message" rows={4} value={formData.message} onChange={handleChange} required className="w-full px-5 py-4 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 focus:bg-slate-900/50 backdrop-blur-md transition-all resize-none font-medium" placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl transition-all duration-300 shadow-[0_4px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_8px_30px_rgba(37,99,235,0.4)] hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
