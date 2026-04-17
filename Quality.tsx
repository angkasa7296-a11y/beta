import { Droplets, Filter, TestTube, CheckCircle, Leaf, Handshake } from "lucide-react";

export function Quality() {
  return (
    <div className="pt-24 w-full">
      {/* Hero Section */}
      <header className="pt-32 pb-24 md:pt-48 md:pb-32 px-8 md:px-16 max-w-[1920px] mx-auto relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          <div className="md:col-span-7 space-y-6">
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-primary leading-[1.1]">
              Uncompromising<br/>Quality Control.
            </h1>
            <p className="font-body text-lg md:text-xl text-secondary max-w-2xl leading-relaxed">
              Rigorous testing, international certifications, and end-to-end traceability for export-grade Indonesian Arabica. We guarantee consistency at global scale.
            </p>
          </div>
          <div className="md:col-span-5 relative">
            <div className="aspect-square bg-surface-container-low rounded-xl overflow-hidden relative">
              <img alt="Coffee Inspection" className="w-full h-full object-cover mix-blend-multiply opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_Nti92h0hIwhWXu15EYrelNj1jzuA9l4PrkbYeEtE66hx_K4mY0luEi6IjkbAOt5zkE0zI3BFir1aXn6LCIn8YT7-ivwSDmHhF3su2NFVPWAzVqWAAb2_eQlEpA5px66PTE2yg7Es1RNj_8j0I5EsnT9Su7QcY57nP9JtTvDHlxMGmBkC9JQxK2LciNypAAFtBG-7b3kP8Mxjg0BGVGPkJXL80Y404bl-kInaO2Kct5h4dvSGfKlhOFDUQTa7AbCeCN7QEPuJj5Q" />
            </div>
          </div>
        </div>
      </header>

      {/* Laboratory Testing & Analysis */}
      <section className="py-24 bg-surface-container-low px-8 md:px-16 border-y border-outline-variant/20">
        <div className="max-w-[1920px] mx-auto">
          <div className="mb-16 md:w-2/3">
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary mb-6">Laboratory Analysis &amp; Defect Profiling</h2>
            <p className="font-body text-lg text-secondary">Every micro-lot undergoes strict physical and sensory evaluation in our state-of-the-art facilities before reaching the export floor.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-10 rounded-xl shadow-[0_20px_40px_rgba(0,30,64,0.06)] relative overflow-hidden">
              <div className="mb-6 text-primary">
                <Droplets className="w-10 h-10" />
              </div>
              <h3 className="font-headline text-xl font-bold text-primary mb-4">Moisture Analytics</h3>
              <p className="font-body text-secondary text-sm leading-relaxed mb-6">Targeting the optimal 10-12% moisture range using precision hydrometers to ensure stability during oceanic transit.</p>
              <div className="text-4xl font-headline font-light text-primary-container">11.5%</div>
              <div className="text-xs font-label uppercase tracking-widest text-secondary mt-2">Target Median</div>
            </div>
            
            <div className="bg-surface-container-lowest p-10 rounded-xl shadow-[0_20px_40px_rgba(0,30,64,0.06)]">
              <div className="mb-6 text-primary">
                <Filter className="w-10 h-10" />
              </div>
              <h3 className="font-headline text-xl font-bold text-primary mb-4">Optical Defect Sorting</h3>
              <p className="font-body text-secondary text-sm leading-relaxed mb-6">Automated laser sorting combined with manual secondary inspection guarantees Grade 1 classification (Max 11 defects/300g).</p>
              <div className="text-4xl font-headline font-light text-primary-container">&lt; 1%</div>
              <div className="text-xs font-label uppercase tracking-widest text-secondary mt-2">Defect Tolerance</div>
            </div>
            
            <div className="bg-surface-container-lowest p-10 rounded-xl shadow-[0_20px_40px_rgba(0,30,64,0.06)]">
              <div className="mb-6 text-primary">
                <TestTube className="w-10 h-10" />
              </div>
              <h3 className="font-headline text-xl font-bold text-primary mb-4">SCA Cupping Protocol</h3>
              <p className="font-body text-secondary text-sm leading-relaxed mb-6">Licensed Q-Graders evaluate fragrance, flavor, acidity, and body. Only beans scoring 80+ points proceed to specialty export.</p>
              <div className="text-4xl font-headline font-light text-primary-container">84+</div>
              <div className="text-xs font-label uppercase tracking-widest text-secondary mt-2">Min. Specialty Score</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-32 px-8 md:px-16 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative h-[600px] rounded-xl overflow-hidden shadow-2xl">
            <img alt="Certified Coffee" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9BaOjJ-KqclXH8F1DFwzK-Ep00QfH0Ju_xd8AlbkvuTuxuX-f1mg0mBZPrRoE327nT8NnGtKhycmeJfMT30XWmNExEYbVjozFgKSkHhpQIfaOgu_SvXtsjom8oX8uVJa25DFbEjgdHAGlLiUaQdUElwwXDMa2lKewE8AXJFnPX13rJId9UNJgVB63JR04ByBYyV82-BYIfZiCa7Om3SObvNY3M5TROpy1a8Q1X-a3kagcC3tQj4nqKlbyrCSqeUidOzfn98K9AgQ" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary mb-8">Global Certifications</h2>
            <p className="font-body text-lg text-secondary mb-12 leading-relaxed">
              Compliance is our foundation. Our supply chain adheres to stringent international standards for environmental sustainability, fair labor practices, and organic integrity.
            </p>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <CheckCircle className="text-primary-container w-8 h-8 mt-1" />
                <div>
                  <h4 className="font-headline text-lg font-bold text-primary">SCA Standard Compliance</h4>
                  <p className="font-body text-secondary text-sm mt-1">Full adherence to Specialty Coffee Association green grading protocols.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Leaf className="text-primary-container w-8 h-8 mt-1" />
                <div>
                  <h4 className="font-headline text-lg font-bold text-primary">USDA Organic / EU Organic</h4>
                  <p className="font-body text-secondary text-sm mt-1">Certified pesticide-free cultivation for designated organic origins.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Handshake className="text-primary-container w-8 h-8 mt-1" />
                <div>
                  <h4 className="font-headline text-lg font-bold text-primary">Fair Trade Certified</h4>
                  <p className="font-body text-secondary text-sm mt-1">Ensuring equitable compensation and community development for our partner farms.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traceability */}
      <section className="py-24 bg-primary text-on-primary px-8 md:px-16">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-headline text-3xl md:text-5xl font-bold mb-6">Farm to Port Traceability</h2>
            <p className="font-body text-lg text-slate-300">Our blockchain-enabled ledger tracks every lot from the specific washing station to the container seal.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-slate-700 -z-10 transform -translate-y-1/2"></div>
            
            <div className="bg-primary-container p-8 rounded-xl relative z-10 border border-slate-700/50">
              <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-headline font-bold text-xl mb-6 mx-auto">1</div>
              <h4 className="font-headline text-center font-bold mb-2">Harvest &amp; Lot Tagging</h4>
              <p className="font-body text-sm text-center text-slate-300">Geospatial data and farmer ID assigned at collection point.</p>
            </div>
            
            <div className="bg-primary-container p-8 rounded-xl relative z-10 border border-slate-700/50">
              <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-headline font-bold text-xl mb-6 mx-auto">2</div>
              <h4 className="font-headline text-center font-bold mb-2">Processing Protocol</h4>
              <p className="font-body text-sm text-center text-slate-300">Washing, fermentation times, and drying logs recorded digitally.</p>
            </div>
            
            <div className="bg-primary-container p-8 rounded-xl relative z-10 border border-slate-700/50">
              <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-headline font-bold text-xl mb-6 mx-auto">3</div>
              <h4 className="font-headline text-center font-bold mb-2">Lab Clearance</h4>
              <p className="font-body text-sm text-center text-slate-300">Q-Grader scores and moisture readings attached to the lot ID.</p>
            </div>
            
            <div className="bg-primary-container p-8 rounded-xl relative z-10 border border-slate-700/50">
              <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-headline font-bold text-xl mb-6 mx-auto">4</div>
              <h4 className="font-headline text-center font-bold mb-2">Export Sealing</h4>
              <p className="font-body text-sm text-center text-slate-300">Container numbers and phytosanitary certificates finalized.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Warehouse Standards */}
      <section className="py-32 px-8 md:px-16 max-w-[1920px] mx-auto">
        <div className="mb-16">
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary mb-6">Climate-Controlled Warehousing</h2>
          <p className="font-body text-lg text-secondary max-w-2xl">Protecting the integrity of the green bean prior to export requires architectural precision and constant atmospheric monitoring.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-surface-container-low p-12 rounded-xl flex flex-col justify-center">
            <div className="space-y-10">
              <div>
                <h4 className="font-headline text-xl font-bold text-primary mb-2">Temperature Stability</h4>
                <p className="font-body text-secondary text-sm">Maintained between 18°C - 22°C to prevent lipid degradation and preserve volatile aromatics.</p>
              </div>
              <div>
                <h4 className="font-headline text-xl font-bold text-primary mb-2">Humidity Regulation</h4>
                <p className="font-body text-secondary text-sm">Strictly controlled relative humidity (60-65%) to prevent mold growth or bean desiccation.</p>
              </div>
              <div>
                <h4 className="font-headline text-xl font-bold text-primary mb-2">Palletization Logistics</h4>
                <p className="font-body text-secondary text-sm">Bags are elevated on treated wooden pallets with precise spacing for optimal airflow.</p>
              </div>
            </div>
          </div>
          <div className="h-full min-h-[400px] rounded-xl overflow-hidden relative shadow-xl">
            <img alt="Warehouse facility" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAU4tf-zNbCx23PEprXXSYTlSOZWMIXfFfbxlW1EFJRaHmwycFPiqLmak8ypy6FPSzKkx_V9G_tPOYPRL68ZFKoUtOtjEsEqpBeuh7-5M9AHA9ZrXvp_wPxqj45Vs_rdoJWINu0Iu03hOG7DPL7SUA2GxAyoEGQ7DN_E0wSuxlpPQ3QkDlHyNnzz3N34H-kLBdHu-WpjGRWPTicVnW4RBJzmMdjWaejNcMHOkdASiQ6h8Z2Loze-jhyk8Q2YWM1y6eaqNl7Ag_LKic" />
          </div>
        </div>
      </section>

    </div>
  );
}
