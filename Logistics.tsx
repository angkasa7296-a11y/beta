import { Ship, ArrowRight, MapPin, Mail, MessageCircle, Network, ClipboardCheck, Infinity as InfinityIcon } from "lucide-react";

export function Logistics() {
  return (
    <div className="pt-32 w-full">
      {/* Hero Section */}
      <section className="max-w-[1920px] mx-auto px-8 md:px-16 mb-32 relative pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 z-10">
            <h1 className="text-5xl md:text-7xl leading-tight font-extrabold tracking-tight text-primary mb-6">
              Global Scale,<br/>Precision Logistics.
            </h1>
            <p className="text-lg text-on-surface-variant font-body leading-relaxed mb-8 max-w-md">
              We facilitate seamless international trade with capacities designed to meet institutional demands. From rigorous sourcing to final delivery, our process is built on reliability.
            </p>
            <a className="inline-flex items-center text-sm font-headline font-bold text-surface-tint border-b-2 border-surface-tint pb-1 hover:text-primary transition-colors" href="#contact">
              INITIATE PARTNERSHIP <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
          <div className="lg:col-span-7 relative">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-low relative shadow-[0_20px_40px_rgba(0,30,64,0.06)]">
              <img alt="Export logistics" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApqbVBBBtTPKptOv0Pa4WzVdGDCURBE9KXVbo4qy9OTZQ7OmZjz4UQpEWUmuxACED7yn9QWnWwplxGHEVZSgXFOaQWYge8kK5thqsfRwwd_BtlO5E1IW69r20COvam1vAJUMecHJFpo6MU-CaRiBBhRih4GAwisZ0Tet_gyAG1Fd_8o3xquSBPTMLbeE7z5_WpIfGgCJspRSxbIeVcQzMrHKNdfR69zqZL7EaQx9JmEw4ZOh9_JAohBqvuKpWruq3OXh3Qms2BDW0" />
              <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 glass-panel rounded-lg p-6 border border-white/20">
                <div className="flex items-start gap-4">
                  <Ship className="w-8 h-8 text-primary" />
                  <div>
                    <div className="text-2xl font-bold font-headline text-primary">20 MT</div>
                    <div className="text-xs font-body text-on-surface-variant mt-1 uppercase tracking-wider">Maximum Capacity Per Shipment</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terms & Logistics */}
      <section className="py-32 mb-32 border-y border-outline-variant/20 bg-surface">
        <div className="max-w-[1920px] mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-outline-variant/20 pb-12 lg:pb-0 lg:pr-12">
              <h2 className="text-4xl font-extrabold font-headline text-primary mb-6 tracking-tight">Institutional<br/>Shipping Terms</h2>
              <p className="text-base text-on-surface-variant font-body leading-relaxed mb-8">
                Our logistical frameworks are structured to provide maximum security, clarity, and efficiency for global operations, adhering to international trade standards.
              </p>
            </div>
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface-container-lowest p-8 border-l-4 border-primary">
                  <h3 className="text-xl font-bold font-headline text-primary mb-3">FOB (Free On Board)</h3>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed">
                    We manage all costs and risks up to the point the goods are loaded onto the vessel at the designated Indonesian port, ensuring full compliance prior to departure.
                  </p>
                </div>
                <div className="bg-surface-container-lowest p-8 border-l-4 border-surface-tint">
                  <h3 className="text-xl font-bold font-headline text-primary mb-3">CIF (Cost, Insurance, and Freight)</h3>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed">
                    Comprehensive coverage including freight and premium marine insurance to your destination port, mitigating risk for institutional buyers.
                  </p>
                </div>
                <div className="bg-surface-container-lowest p-8 border-l-4 border-outline-variant md:col-span-2">
                  <h3 className="text-xl font-bold font-headline text-primary mb-3">Structured Partial Shipments</h3>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed mb-4">
                    To accommodate evolving supply chain requirements, we offer structured partial shipments. This allows for optimized inventory management without committing to full container loads upfront.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Network Architecture */}
      <section className="max-w-[1920px] mx-auto px-8 md:px-16 mb-40">
        <div className="bg-tertiary text-on-tertiary rounded-2xl p-12 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10 relative">
            <div>
              <h2 className="text-4xl font-extrabold font-headline text-white tracking-tight">Global Network Architecture</h2>
              <p className="mt-4 text-tertiary-fixed-dim font-body max-w-xl text-lg">Strategic shipping routes connecting our Indonesian hubs to major international markets. Designed for high-volume, institutional reliability.</p>
            </div>
          </div>
          
          <div className="aspect-[21/9] w-full relative bg-[#0f172a] rounded-xl overflow-hidden mb-12 flex items-center justify-center border border-white/10 shadow-inner z-10">
             <div className="absolute inset-0 opacity-30 mix-blend-luminosity" style={{backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuC1pDUzaiOh9bm9kMMVO5pAjC0RHCXgqicbiZ0R3R0pL0h58AilGj3103hs7dveHAxMZXMWRBGUFLquPZw8VcLggr1pPCA47p77hdZzcFWUPslxNyNdA4cXvJaCylNM6cH5zpqCVbPECKZFo2r7e3wchOouOUVM9uKCJlfAj9iDSlv0BC9acGm8dsCImiyUfnWf18lW49V3OCkVb_14Mi0m7fRsXWWP2hKykdOPPhZSryC99Xm-z52NI_P3N8Uecf7IJ5vTkYT9nl4)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
             <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/10 z-10 relative">
            <div>
              <h4 className="text-xs font-bold font-mono text-blue-400 mb-2 uppercase tracking-widest">Asia Pacific Routes</h4>
              <p className="text-sm font-body text-slate-300 leading-relaxed">Direct rapid transit to major Asian ports. Optimized for high-frequency deliveries.<br/><span className="text-white mt-1 block font-mono text-xs">EST: 7-14 DAYS</span></p>
            </div>
            <div>
              <h4 className="text-xs font-bold font-mono text-blue-400 mb-2 uppercase tracking-widest">European Network</h4>
              <p className="text-sm font-body text-slate-300 leading-relaxed">Comprehensive, compliant routing across the EU via primary northern hubs.<br/><span className="text-white mt-1 block font-mono text-xs">EST: 21-35 DAYS</span></p>
            </div>
            <div>
              <h4 className="text-xs font-bold font-mono text-blue-400 mb-2 uppercase tracking-widest">Americas Coverage</h4>
              <p className="text-sm font-body text-slate-300 leading-relaxed">Structured cross-Pacific logistics to key North and South American entry points.<br/><span className="text-white mt-1 block font-mono text-xs">EST: 28-45 DAYS</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Pillars */}
      <section className="max-w-[1920px] mx-auto px-8 md:px-16 mb-40">
        <div className="border-t border-outline-variant/30 pt-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold font-headline text-primary tracking-tight">Institutional Pillars</h2>
            <p className="mt-4 text-lg text-on-surface-variant font-body max-w-2xl mx-auto">The foundation of our operational reliability and market advantage.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/30 border border-outline-variant/30">
            <div className="bg-surface p-12 relative group hover:bg-surface-container-lowest transition-colors duration-300">
              <div className="w-16 h-16 bg-primary/5 rounded flex items-center justify-center mb-8">
                <Network className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-headline text-primary mb-4">Direct Sourcing</h3>
              <p className="text-base font-body text-on-surface-variant leading-relaxed">
                We eliminate intermediaries, engaging directly with primary producers to ensure strict oversight, transparency, and superior competitive market positioning.
              </p>
            </div>
            <div className="bg-surface p-12 relative group hover:bg-surface-container-lowest transition-colors duration-300">
              <div className="w-16 h-16 bg-primary/5 rounded flex items-center justify-center mb-8">
                <ClipboardCheck className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-headline text-primary mb-4">Consistent Quality</h3>
              <p className="text-base font-body text-on-surface-variant leading-relaxed">
                Rigorous, multi-stage quality control protocols are mandatorily applied before containerization, guaranteeing that exact institutional specifications are met without deviation.
              </p>
            </div>
            <div className="bg-surface p-12 relative group hover:bg-surface-container-lowest transition-colors duration-300">
              <div className="w-16 h-16 bg-primary/5 rounded flex items-center justify-center mb-8">
                <InfinityIcon className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-headline text-primary mb-4">Reliable Supply</h3>
              <p className="text-base font-body text-on-surface-variant leading-relaxed">
                A robust, vertically integrated supply chain infrastructure designed to ensure uninterrupted delivery schedules, insulating clients from seasonal market volatility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-24" id="contact">
        <div className="rounded-xl overflow-hidden nexa-gradient text-on-primary">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 flex flex-col justify-center">
              <h2 className="text-3xl md:text-5xl font-extrabold font-headline mb-6 tracking-tight">Let's build a long-term partnership.</h2>
              <p className="text-on-primary/80 font-body mb-12 max-w-md text-base leading-relaxed">
                Connect with our logistics and export specialists to discuss your volume requirements, structural terms, and delivery schedules.
              </p>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-on-primary/60 uppercase tracking-wider font-bold mb-1">Headquarters</div>
                    <div className="text-base font-medium">Jakarta, Indonesia</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-on-primary/60 uppercase tracking-wider font-bold mb-1">Corporate Inquiries</div>
                    <div className="text-base font-medium">trade@nexaglobal.co.id</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-on-primary/60 uppercase tracking-wider font-bold mb-1">Direct Line (WhatsApp)</div>
                    <div className="text-base font-medium">+62 812 3456 7890</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-surface p-12 md:p-20 text-on-background flex flex-col justify-center">
              <form className="space-y-8">
                <div className="space-y-8">
                  <div className="relative">
                    <input className="block w-full px-0 py-4 text-base text-on-background bg-transparent border-0 border-b border-outline-variant appearance-none focus:outline-none focus:ring-0 focus:border-primary peer transition-colors duration-300" id="name" placeholder=" " required type="text" />
                    <label className="absolute text-base text-on-surface-variant duration-300 transform -translate-y-6 scale-75 top-4 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6" htmlFor="name">Company / Name</label>
                  </div>
                  <div className="relative">
                    <input className="block w-full px-0 py-4 text-base text-on-background bg-transparent border-0 border-b border-outline-variant appearance-none focus:outline-none focus:ring-0 focus:border-primary peer transition-colors duration-300" id="email" placeholder=" " required type="email" />
                    <label className="absolute text-base text-on-surface-variant duration-300 transform -translate-y-6 scale-75 top-4 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6" htmlFor="email">Corporate Email Address</label>
                  </div>
                </div>
                <button className="w-full py-4 bg-primary text-on-primary rounded font-label text-sm font-medium tracking-wide uppercase hover:bg-primary-container transition-all duration-300 shadow-[0_20px_40px_rgba(0,30,64,0.06)]" type="button">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
