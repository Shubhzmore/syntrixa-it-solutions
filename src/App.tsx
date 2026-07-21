/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Technologies } from "./components/Technologies";
import { Process } from "./components/Process";
import { Portfolio } from "./components/Portfolio";
import { Pricing } from "./components/Pricing";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-transparent selection:bg-blue-100 selection:text-blue-900 font-sans relative">
      {/* Global Background Image */}
      <div className="fixed inset-0 z-[-1] w-full h-full pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat transition-all duration-700"></div>
        <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply"></div>
      </div>
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Technologies />
        <Process />
        <Portfolio />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
