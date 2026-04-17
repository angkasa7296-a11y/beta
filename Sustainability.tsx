import { GraduationCap, Landmark, Droplets, Leaf, Zap, ArrowRight } from "lucide-react";

export function Sustainability() {
  return (
    <div className="pt-24 mt-8 w-full">
      {/* Hero Section */}
      <section className="relative min-h-[819px] flex items-center bg-surface-container-lowest overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img alt="Plantation" className="w-full h-full object-cover object-center opacity-80 mix-blend-multiply filter grayscale-[30%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXTH93nivg5jZbWbulXR8g5gAw1edq2IqW3FINk3MCtLKA6Ls_AaroFw-5Xlmmxupo84YVo8JTh1nwMETteyRdM5xhUUMzNK4X-lr8eohElV7XmBfsjkCCAKt896oIfoaN7kRrXqektBZQeXXrdhqHNvsLzpRiQI60FwCb4qgbkwFWcuEMu17eoLtrLHuD39Mvj2znBfvsJJhSb44_hQcrTmed9XnUOfGGIV6wsleeAeew2QSk1AxB3B2iNtAoTFllvLqOv4QRWmE" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full px-8 md:px-16 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 lg:col-span-6 pt-12 md:pt-24 pb-24">
            <span className="text-sm font-label text-primary-container tracking-widest block mb-6 uppercase">Environmental &amp; Social Governance</span>
            <h1 className="text-5xl md:text-6xl font-headline font-bold text-on-surface mb-8 leading-tight">
              Cultivating the Future of Global Export.
            </h1>
            <p className="text-lg text-secondary mb-12 max-w-2xl leading-relaxed">
              At Nexa Global Group, we believe true prestige is rooted in responsibility. Our commitment extends beyond the boardroom, reaching deep into the Indonesian soil and the communities that cultivate our world-class commodities.
            </p>
            <div className="flex items-center flex-wrap gap-6">
              <button className="px-8 py-4 bg-primary text-on-primary font-label text-sm uppercase tracking-widest rounded hover-nexa-gradient transition-all duration-300 shadow-[0_20px_40px_rgba(0,30,64,0.15)]">
                Explore Initiatives
              </button>
              <a className="flex items-center text-primary font-headline text-lg hover:text-primary-container transition-colors group" href="#">
                <span className="border-b-2 border-surface-tint pb-1 inline-block transform group-hover:-translate-y-1 transition-transform">Download 2024 ESG Report</span>
                <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ESG Commitment Stats */}
      <section className="py-24 bg-surface-container-low border-t border-surface-variant/30">
        <div className="px-8 md:px-16 max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="border-l border-outline-variant/30 pl-6">
              <span className="text-4xl md:text-5xl font-headline font-bold text-primary block mb-2">100%</span>
              <h3 className="text-lg font-medium text-on-surface mb-2">Traceable Supply Chain</h3>
              <p className="text-base text-secondary">Every bean tracked from farm to port.</p>
            </div>
            <div className="border-l border-outline-variant/30 pl-6">
              <span className="text-4xl md:text-5xl font-headline font-bold text-primary block mb-2">12,000+</span>
              <h3 className="text-lg font-medium text-on-surface mb-2">Partner Farmers</h3>
              <p className="text-base text-secondary">Empowered through fair trade protocols.</p>
            </div>
            <div className="border-l border-outline-variant/30 pl-6">
              <span className="text-4xl md:text-5xl font-headline font-bold text-primary block mb-2">45%</span>
              <h3 className="text-lg font-medium text-on-surface mb-2">Water Reduction</h3>
              <p className="text-base text-secondary">In processing facilities since 2020.</p>
            </div>
            <div className="border-l border-outline-variant/30 pl-6">
              <span className="text-4xl md:text-5xl font-headline font-bold text-primary block mb-2">Zero</span>
              <h3 className="text-lg font-medium text-on-surface mb-2">Deforestation</h3>
              <p className="text-base text-secondary">Strict sourcing policies enforced globally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Farmer Empowerment */}
      <section className="py-32 bg-surface">
        <div className="px-8 md:px-16 max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 relative z-10">
              <span className="text-sm font-label text-primary-container tracking-widest block mb-4 uppercase">Social Impact</span>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface mb-8">Empowering the Architect of the Bean.</h2>
              <p className="text-lg text-secondary mb-8 leading-relaxed">
                The foundation of our export quality lies in the hands of Indonesian farmers. We invest heavily in community development, providing modern agricultural education, financial literacy programs, and direct-trade premiums that guarantee living wages.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <GraduationCap className="w-8 h-8 text-primary-container mt-1 mr-4" />
                  <div>
                    <h4 className="text-lg font-medium text-on-surface">Agronomy Masterclasses</h4>
                    <p className="text-base text-secondary mt-1">Bi-annual training on climate-resilient farming techniques.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Landmark className="w-8 h-8 text-primary-container mt-1 mr-4" />
                  <div>
                    <h4 className="text-lg font-medium text-on-surface">Micro-Financing Access</h4>
                    <p className="text-base text-secondary mt-1">Zero-interest loans for equipment upgrades and infrastructure.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7 relative h-[600px] rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,30,64,0.06)] lg:-ml-12 mt-12 lg:mt-0">
              <img alt="Farmer hands" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC79zc1UjMZQ-yKLcInbhvGISSwbQq4Hg3IlLbtIU7A9ETCA4jRaTZHYgzlUaCil1CHEnfmkDEVy8rqIS86oqX-U83VyqW-Cign3aWgZZmuqZuF8rRQH5t1UQKPnzbrbkGC-OHDQ24uXfXL-_kIyZ8POcoVUKLXvqiX6HI6VPsB3hbFIXO4FCCdiNudIIYs6pKjvjovWjlLAKmFiE_Z6EACf0uG5NWiuOMjCjIkwA2cVaZ36UC-kN7gIibrC4vLMwL4-5EVYH46mPQ" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Sourcing */}
      <section className="py-32 bg-surface-container-low">
        <div className="px-8 md:px-16 max-w-[1920px] mx-auto">
          <div className="mb-16 max-w-3xl">
            <span className="text-sm font-label text-primary-container tracking-widest block mb-4 uppercase">Environmental Stewardship</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface mb-6">Sustainable Sourcing Architecture.</h2>
            <p className="text-lg text-secondary">
              Our operational blueprint minimizes ecological footprint while maximizing yield quality. We employ advanced monitoring and regenerative practices across all estates.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-12 relative overflow-hidden group shadow-[0_20px_40px_rgba(0,30,64,0.04)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed-dim/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
              <Droplets className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">Precision Water Management</h3>
              <p className="text-lg text-secondary max-w-xl">
                We utilize closed-loop washing stations in our primary processing facilities, recycling over 80% of water used during the pulping and fermentation stages. This drastic reduction ensures local watersheds remain undisturbed.
              </p>
            </div>
            
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_20px_40px_rgba(0,30,64,0.04)] flex flex-col justify-between">
              <div>
                <Leaf className="w-8 h-8 text-primary-container mb-4" />
                <h3 className="text-xl font-headline font-bold text-on-surface mb-3">Soil Regeneration</h3>
                <p className="text-base text-secondary">
                  Mandatory use of organic compost derived from coffee cherry pulp, returning vital nutrients to the earth.
                </p>
              </div>
            </div>
            
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_20px_40px_rgba(0,30,64,0.04)] flex flex-col justify-between">
              <div>
                <Zap className="w-8 h-8 text-primary-container mb-4" />
                <h3 className="text-xl font-headline font-bold text-on-surface mb-3">Renewable Energy</h3>
                <p className="text-base text-secondary">
                  Transitioning 60% of our warehouse and sorting operations to solar power by the end of 2025.
                </p>
              </div>
            </div>
            
            <div className="md:col-span-2 h-80 rounded-xl overflow-hidden relative shadow-[0_20px_40px_rgba(0,30,64,0.04)]">
              <img alt="Organic coffee" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJncbohtbOKbgO3iPiI-BDUagl8Qcwov5qGBtVxpNl05vSVFlvqJl8-rj5PMSwksKoYWzG5dtqe5PQWLm0zdE5uNk_BA0sdACNKFpElv_8NTKcv30-Ni7x8El6JWIEAHywVtsUuVbETszkEf2tabsd0QC3uK9vYINZccwkjON5Wo0BrRAVxK_PF-lp4S4fEV3LbHjxhd_aZbn7LQh1-q3zI_rSX_cMF7EqV_FEgbtkMG6E4cvgxhmMWDtNslk_lWDVoECuisSEuJk" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001e40]/80 to-transparent flex items-end p-8">
                <h3 className="text-2xl font-headline font-bold text-white">Biodiversity Integration Areas</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
