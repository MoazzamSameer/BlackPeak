/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-surface text-on-surface selection:bg-white selection:text-black overflow-x-hidden">
      {/* Monolith Scroller */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 w-px h-[200px] bg-outline-variant/30 z-50 hidden md:block">
        <motion.div 
          className="w-full bg-white origin-top"
          style={{ height: "40px", scaleY }}
        />
      </div>

      {/* Top Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-6 transition-all duration-500 ${isScrolled ? "bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10" : "bg-transparent"}`}>
        <div className="text-2xl font-bold tracking-tighter text-white font-headline">BLACK PEAK</div>
        <div className="hidden md:flex items-center space-x-12">
          {["Source", "Precision", "Collection"].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-headline uppercase tracking-widest text-[10px] text-on-surface-variant hover:text-white transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>
        <button className="bg-white text-black px-6 md:px-8 py-2.5 md:py-3 font-headline text-[10px] md:text-xs uppercase tracking-widest hover:bg-on-surface-variant transition-colors duration-300">
          Order Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 2, ease: "easeOut" }}
            alt="Luxury bottle of Black Peak natural spring water from the Himalayas against a mountain backdrop" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida/ADBb0uhnv-UzfCGzKV6mZM-9nAPCHrgaGzMJ-ZG-YQvDWOe2vVGDP8w3Rq-02ukKCpaEExWfUTrKEFF4Xn8pcGN-anJLOjI8-cJr-eRwu4DTXAQFqBtgLlTa-BarPgxVULSWkXfZROmD5Q0E9O20cInlnvviLTNCNruBnfrliWTxzB9y2O9HErMnWK580uTOhyaKOHOjaBz7SWUtmgcOc2iJCcD9VWAZwjBVpXMcOFElYg1WVwVWj_GiRt-N6WN2tHH5qXk0KDPspksnYQ"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface"></div>
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-[15vw] md:text-[8rem] font-extrabold tracking-tighter text-white leading-none font-headline mb-6"
          >
            BLACK PEAK
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-sm md:text-xl font-light tracking-[0.4em] uppercase text-on-surface-variant font-label"
          >
            Crisp. Cold. Exclusive.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-neutral-500">Discover</span>
          <ChevronDown className="text-white animate-bounce w-5 h-5" />
        </motion.div>
      </section>

      {/* Section 1: Source Purity */}
      <section id="source" className="py-24 md:py-32 px-6 md:px-24 bg-surface grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="md:col-span-5 order-2 md:order-1"
        >
          <div className="mb-8 flex items-center gap-4">
            <span className="h-[1px] w-12 bg-outline-variant"></span>
            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Origin 48.2N</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-headline font-bold mb-8 leading-tight">SOURCE PURITY</h2>
          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed mb-12 max-w-md">
            Forged beneath the ancient glaciers of the northern peaks. Our water undergoes a natural filtration through layers of metamorphic rocks and silver-flecked granite for centuries before it reaches the surface.
          </p>
          <button className="border border-outline-variant/30 px-8 md:px-10 py-3 md:py-4 font-headline text-[10px] md:text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500">
            Explore the Source
          </button>
        </motion.div>
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="md:col-span-7 order-1 md:order-2 flex justify-end"
        >
          <div className="relative w-full aspect-[4/5] md:w-4/5 overflow-hidden">
            <img 
              alt="Close-up of crystal clear glacial water rushing over dark ancient river rocks" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCq_77XI4vcKb3hskC27vc5TA9bCJKdMkxwLCx9spszh59C8uq3zYeazgj75hRPemSsrgydOTpkAmQqwR9ZG11fGP2JgzmYwPw5dWrt05FbSbMtQxb6_bVDRhNpLY1el4SPcTMdhxJeF3qzCFNTkgPmuYxqLj_Ha2IF4lbhua2fsNo5QueFlAWo9JlyY_NFrCYwH6eeri3ZE5N61Ri55Ed-imSImkBhd0NNUNlGm-SzkLRhjqSY37GfVN6THCfc28ZIrhhmZksLpiQ"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </section>

      {/* Section 2: The Precision (Bento Style) */}
      <section id="precision" className="py-24 md:py-32 bg-surface-container-low px-6 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-headline font-bold mb-4">THE PRECISION</h2>
              <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Technical Refinement Process</p>
            </motion.div>
            <div className="h-[1px] flex-grow bg-outline-variant/30 mx-12 hidden md:block mb-4"></div>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="max-w-xs text-on-surface-variant text-xs md:text-sm leading-relaxed"
            >
              A proprietary micro-carbonation technique that preserves the water's structural integrity while delivering a silk-like effervescence.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/20">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-surface p-8 md:p-12 flex flex-col justify-between min-h-[350px] md:min-h-[400px]"
            >
              <span className="text-4xl font-headline font-light text-outline-variant">01</span>
              <div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">CRYOGENIC CHILL</h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">Water is stabilized at 2°C to ensure maximum gas solubility and mineral retention.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-surface-container-high flex items-center justify-center overflow-hidden"
            >
              <img 
                alt="Abstract visual of water molecules and bubbles" 
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5HTekrcO6O1KIcPKgwO5FgDUFuJHSwiHqVpWaqa1jdTCpqBElMGjP452blyfwlC1BKn-mcK1bHqEYcf4bl5L0uuy5B6mvnlH_5SY668uAzlX0GrdVGb_lKx1NI5lI-RpMk9h6umuyRirdIhe2InAoYurGwGnlzdL-2QvilfcNAI_NPj3g2cDnJWaWjndxp0d5quuhDvcK99J97kadesc2FGRXvoQhnOKzfZQVo_i3yhwltty6x7H5I1pp89oTIk_YXx-ZqsiN1Zc"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-surface p-8 md:p-12 flex flex-col justify-between min-h-[350px] md:min-h-[400px]"
            >
              <span className="text-4xl font-headline font-light text-outline-variant">02</span>
              <div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">SILVER FILTRATION</h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">Final refinement through 99.9% pure silver mesh to achieve unparalleled crispness.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Collection */}
      <section id="collection" className="py-24 md:py-32 bg-surface px-6 md:px-24">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-headline font-black tracking-tight mb-4"
          >
            COLLECTION
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-[2px] bg-white mx-auto origin-center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/20 max-w-7xl mx-auto">
          {[
            { id: "01", name: "STILL", img: "https://lh3.googleusercontent.com/aida/ADBb0ug4V_6WtX_icgCyrA6ggL9Jw1gOQSdRjAdDhUcIu69qTr-flHR-0jsD4V5tPBDffE_yfRGTrEhbaWKTc4vQrwGGi_TiA_kyNSutyIOHU1Ulp5AuNxYvNhoKXi0Jsre21pGy0JyS2hP8HOwxNHozNO4aiPcVFebouN7ut2wcoDtj4aUL_r8KMo_zlkLWkHb1l_RRxQZbglgLZxN6msFiupApHw-nbl_0H2UwIsQGI-6-4uHKymwZgBdoVQyGRUFgLw3X4_tjSlxxuw" },
            { id: "02", name: "SPARKLING", img: "https://lh3.googleusercontent.com/aida/ADBb0uh6Is0S8fuhvZ3vH8Q2Vk15mILq-x9xbF75Qsughr2lXosHlZ67PhBDXO7DRD7NGub0ENVn2AtZcHt1rQY-tgkS6HHApMNy9DPqTKIM-Og9R4s3nTy5Jy3NiyO40pE_lLzzcvzYIf0vFCE26nYW8oG9Xb8x1jhOc770dt8TI6RdG3fIPcKn6ArYTNF3euc-2FXeKWsK0tz7GWQCpW_avhI52LJAA-YFhK3aoaURaxfm0vOtqrq-zT-2K9QdSOGf9fSshDels9ejgw" },
            { id: "03", name: "INFUSED", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMsT0KyA7Az1wCLry5TpPLkKq6_VmAV0FwBdFNfEUD-FhPZ-oEeieiY-wKtaUz0HharEPRZNeSws3jjiA-uc3jEY2nJ26Z6qMyI7NKGGYD9R6eKHvp7IqIncIk1oQyhMxTk1KVqj82XID7xhjWjMmBH5KZ23GleEg_NjDfScHo1YjsKH4hAOKac4J9IlNiR5PE6KyahU60y9cly1JlYRJKFOyc0mUN3SU0kstfm2h8FY6KPVEhGIEc4_DssufzdvFTr4V4G-qS_hI" }
          ].map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-surface p-8 md:p-12 group cursor-pointer"
            >
              <div className="aspect-[2/3] mb-12 overflow-hidden bg-surface-container-lowest relative">
                <img 
                  alt={`${product.name} water bottle`} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                  src={product.img}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-neutral-500">Edition {product.id}</span>
                  <h3 className="text-2xl font-bold font-headline mt-1 uppercase tracking-tighter">{product.name}</h3>
                </div>
                <span className="text-on-surface-variant font-label text-xs tracking-widest">750ML</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 md:px-12 py-20 bg-surface-container-lowest flex flex-col md:flex-row justify-between items-center border-t border-outline-variant/10">
        <div className="mb-12 md:mb-0 text-center md:text-left">
          <div className="text-lg font-black text-white font-headline tracking-tighter mb-4">BLACK PEAK</div>
          <p className="font-label text-[10px] tracking-widest uppercase text-neutral-500">
            © 2026 BLACK PEAK MONOLITHIC. ALL RIGHTS RESERVED.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {["Instagram", "Privacy", "Terms", "Mineral Report"].map((link) => (
              <a 
                key={link}
                href="#" 
                className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
          <button className="flex items-center gap-4 border border-outline-variant/30 px-6 py-3 hover:bg-white hover:text-black transition-all duration-500 group">
            <span className="font-label text-[10px] uppercase tracking-widest">Stockists</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </footer>
    </div>
  );
}
