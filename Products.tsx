import { MapPin, Layers, Droplets, Maximize, Droplet, Bug, Archive, ArrowRight } from "lucide-react";

export function Products() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-surface-container-low pt-32 pb-32 flex items-center overflow-hidden min-h-[614px]">
        <div className="absolute inset-0 z-0">
          <img alt="Hero background" className="w-full h-full object-cover opacity-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1-0EXtk7SgKPYqhWPdkXG06yH1twfNmCd5L7fyK_NkHLkztf-NWUqOuNjOPIqq0gmfSOP5A3Vs3Ll8sOYtEbHkh-DwNzj3xoiSDgoSqXmtjiTl1UE7HiWdghSpOnCYdhP0g-o_yC6DcM50ebbBX_sGzb56Ae_nhCQ2PtgI5hwmy6Iiiorzbl1DhvCRLTl2G-9-6pcw0TtCN948LloDjfGU79hdL9Dw5aQhLlPb8hV2M76ANRSIkW0n1szKLrW3wInlR_BYG09wZM" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container mix-blend-multiply opacity-80"></div>
        </div>
        <div className="max-w-[1920px] mx-auto px-8 md:px-16 relative z-10 w-full mt-10">
          <div className="max-w-3xl">
            <h1 className="font-headline text-[3.5rem] leading-[1.1] tracking-[-0.02em] font-extrabold text-white mb-6">
              Indonesian Arabica<br/>
              <span className="text-primary-fixed-dim">Green Coffee Beans.</span>
            </h1>
            <p className="font-body text-lg text-secondary-fixed-dim max-w-2xl leading-relaxed mb-10">
              Sourced from the high-altitude volcanic estates of Gayo, Toraja, and Kintamani. We deliver commodity-scale volume with boutique-level technical precision for global B2B buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Product Origins Bento */}
      <section className="py-[120px] bg-surface relative">
        <div className="max-w-[1920px] mx-auto px-8 md:px-16">
          <div className="mb-16">
            <h2 className="font-headline text-4xl font-extrabold text-primary mb-4 tracking-tight">The Heritage Estates</h2>
            <p className="font-body text-lg text-on-surface-variant max-w-2xl">Discover the distinct terroir profiles of our primary origin regions, cultivated for superior cup quality.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-none overflow-hidden hover:shadow-[0_20px_40px_rgba(0,30,64,0.08)] transition-all duration-300 relative group flex flex-col h-full">
              <div className="h-72 overflow-hidden relative">
                <img alt="Gayo origin" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpg-6Vo0RxzJ1eQ1PtIAMkKacjuWDG4yCZUh3kfosgQs3A8lOMBEj7SJfqq2WBF2tOnI9GgbaPpvDICU5okk3zm8MIZTeiHt7snvNW6hi567BslfSy6dfUXNF3xusoxZ3xcZYxQt1O-XCcIAEnBbrUqUHR-QaURKrtOtSyknKxSkjsB2js254Y1o8xxhN5Si1eM2Cl0pMrDjUJX1ub9uuXSBKv4PtFpNEfhIbhCilzHzK7JPT4KCN3QqGpqEkzWUGQEvGZCGTGWfo" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2 text-white/90">
                    <MapPin className="w-[18px] h-[18px] fill-current" />
                    <span className="font-label font-bold text-xs tracking-[0.15em] uppercase">Sumatra, Indonesia</span>
                  </div>
                  <h3 className="font-headline text-3xl font-bold text-white">Gayo Estate</h3>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="font-body text-on-surface-variant text-base leading-relaxed mb-8 flex-grow">
                  Cultivated between 1,200 - 1,700 MASL. Renowned for its complex earthiness, full body, and low acidity. A foundational origin for premium blends.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-outline-variant/20">
                  <div>
                    <div className="font-label text-xs uppercase tracking-widest text-surface-tint font-bold mb-1">Process</div>
                    <div className="font-body text-sm font-medium text-primary">Giling Basah (Wet-Hulled)</div>
                  </div>
                  <div>
                    <div className="font-label text-xs uppercase tracking-widest text-surface-tint font-bold mb-1">Profile</div>
                    <div className="font-body text-sm font-medium text-primary">Earthy, Spice, Cacao</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-none overflow-hidden hover:shadow-[0_20px_40px_rgba(0,30,64,0.08)] transition-all duration-300 relative group flex flex-col h-full">
              <div className="h-72 overflow-hidden relative">
                <img alt="Toraja origin" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9IJucOC1mxfvvUiYcIXH6Hs3Yij1alSenDX0CAkrjJyjEQqNcweZD9QlvJo5w4I3R66G6zmOruuFbdB7u4G4VT9P12PnzY73aylSTRI951KSkVVplNK3v7tfyFN7VSCNGNoWRIq8vlG0idjiIdSRTP_doZ3QSOwaqgGGIgSYG3c6EKHBmTbMbiqoN37oSUm9MaMkBLunA7gUH4DO6obcQY9CJFF_DRlyHzIGzXg5BTOgwMigCI_vWYHdRcDFjwsFZC_NJW_SBbe4" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2 text-white/90">
                    <MapPin className="w-[18px] h-[18px] fill-current" />
                    <span className="font-label font-bold text-xs tracking-[0.15em] uppercase">Sulawesi, Indonesia</span>
                  </div>
                  <h3 className="font-headline text-3xl font-bold text-white">Toraja Estate</h3>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="font-body text-on-surface-variant text-base leading-relaxed mb-8 flex-grow">
                  Cultivated between 1,400 - 1,900 MASL. Celebrated for its multi-dimensional flavor profile, prominent dark chocolate notes, and vibrant fruit acidity.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-outline-variant/20">
                  <div>
                    <div className="font-label text-xs uppercase tracking-widest text-surface-tint font-bold mb-1">Process</div>
                    <div className="font-body text-sm font-medium text-primary">Fully Washed</div>
                  </div>
                  <div>
                    <div className="font-label text-xs uppercase tracking-widest text-surface-tint font-bold mb-1">Profile</div>
                    <div className="font-body text-sm font-medium text-primary">Dark Chocolate, Floral</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-none overflow-hidden hover:shadow-[0_20px_40px_rgba(0,30,64,0.08)] transition-all duration-300 relative group flex flex-col h-full">
              <div className="h-72 overflow-hidden relative">
                <img alt="Kintamani origin" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoO7-h_i-lejDfcNRpZojcBgJBetIObJM5UgYryt1iP2wSDs-ak_enj0o4OzRTX98KOS3BceH9-9-t1edClZYIOkHlOEiOC3EKo6x8ETEn77oqBjJzKoIsoa-iGPfAP5vIImeSIIeYWLAPFqbvgQVBSxiDmWXEhybX1ag051EVuIGBtXR6ugJkKDj5KziLrfTYXGudsl0m0Lnn0OVIVoW8VZBLg4F4McOjDDSjzeqK8Rg4uPDE6x3y0V6-PnWdkR32Ks61rd6mDNM" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2 text-white/90">
                    <MapPin className="w-[18px] h-[18px] fill-current" />
                    <span className="font-label font-bold text-xs tracking-[0.15em] uppercase">Bali, Indonesia</span>
                  </div>
                  <h3 className="font-headline text-3xl font-bold text-white">Kintamani Estate</h3>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="font-body text-on-surface-variant text-base leading-relaxed mb-8 flex-grow">
                  Cultivated between 1,200 - 1,500 MASL. Distinctive for its clean, bright citrus acidity and smooth finish, a result of the unique micro-climate and intercropping practices.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-outline-variant/20">
                  <div>
                    <div className="font-label text-xs uppercase tracking-widest text-surface-tint font-bold mb-1">Process</div>
                    <div className="font-body text-sm font-medium text-primary">Natural / Honey</div>
                  </div>
                  <div>
                    <div className="font-label text-xs uppercase tracking-widest text-surface-tint font-bold mb-1">Profile</div>
                    <div className="font-body text-sm font-medium text-primary">Citrus, Sweet, Clean</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-[120px] bg-surface-container-low relative border-y border-outline-variant/20">
        <div className="max-w-[1920px] mx-auto px-8 md:px-16">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <h2 className="font-headline text-4xl font-extrabold text-primary mb-2 tracking-tight">Technical Specifications</h2>
              <p className="font-body text-on-surface-variant mb-10 text-lg">Export-grade parameters strictly maintained across all origin processing facilities.</p>
              <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-none overflow-hidden">
                <table className="w-full text-left font-body">
                  <tbody>
                    <tr className="border-b border-outline-variant/20 hover:bg-surface-container-low/50 transition-colors">
                      <th className="py-5 px-6 font-semibold text-primary w-1/3 align-top flex items-center gap-3">
                        <Layers className="w-5 h-5 text-surface-tint" /> Species Type
                      </th>
                      <td className="py-5 px-6 text-on-surface-variant">100% Premium Arabica (Typica, Lini S, Caturra)</td>
                    </tr>
                    <tr className="border-b border-outline-variant/20 hover:bg-surface-container-low/50 transition-colors">
                      <th className="py-5 px-6 font-semibold text-primary w-1/3 align-top flex items-center gap-3">
                        <Droplets className="w-5 h-5 text-surface-tint" /> Processing
                      </th>
                      <td className="py-5 px-6 text-on-surface-variant">Fully Washed, Natural, Honey, Wet-Hulled (Giling Basah)</td>
                    </tr>
                    <tr className="border-b border-outline-variant/20 hover:bg-surface-container-low/50 transition-colors">
                      <th className="py-5 px-6 font-semibold text-primary w-1/3 align-top flex items-center gap-3">
                        <Maximize className="w-5 h-5 text-surface-tint" /> Screen Size
                      </th>
                      <td className="py-5 px-6 text-on-surface-variant">Consistent Grade 1, Screen 15-18 (European Prep)</td>
                    </tr>
                    <tr className="border-b border-outline-variant/20 hover:bg-surface-container-low/50 transition-colors">
                      <th className="py-5 px-6 font-semibold text-primary w-1/3 align-top flex items-center gap-3">
                        <Droplet className="w-5 h-5 text-surface-tint" /> Moisture
                      </th>
                      <td className="py-5 px-6 text-on-surface-variant">Strictly maintained at Maximum 11% - 12.5%</td>
                    </tr>
                    <tr className="hover:bg-surface-container-low/50 transition-colors">
                      <th className="py-5 px-6 font-semibold text-primary w-1/3 align-top flex items-center gap-3">
                        <Bug className="w-5 h-5 text-surface-tint" /> Defect Count
                      </th>
                      <td className="py-5 px-6 text-on-surface-variant">Max 11 defects per 300g (SCA Standards)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
              <img alt="Coffee grading" className="relative z-10 w-full h-[600px] object-cover rounded-none shadow-[0_20px_40px_rgba(0,30,64,0.1)] border border-outline-variant/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2qckIvA6qXNgrZIyVPIuG76AK0InsTgWB-euJjMKHrDgu8s0byr7kl1zlkhg2fZVfnz6YCl4Z3zwkXLL7_2EMmNO5Hqr9YqrFuPBb4uExmpiJxV14NnQ-yKCbO0EEWWCoQOKsVRUyiSKZ_IiXwTwie4ODTsfz69g-YlaDhlSPXDsPivrn9i9R4uPRoUaxh4JsBnDvjpw3cR2KXrshY8kdqtdfqOk3mbDMEaP4UPJ28MkOlDkDd8xro2aYZ-Rmj-9zsHKJtzq-_kE" />
            </div>
          </div>
        </div>
      </section>

      {/* Packaging Logistics */}
      <section className="py-[120px] bg-surface relative">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-surface-container-lowest z-0"></div>
        <div className="max-w-[1920px] mx-auto px-8 md:px-16 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-extrabold text-primary mb-4 tracking-tight">Export Packaging</h2>
            <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto">Industrial-grade solutions ensuring bean integrity from our facilities to your roastery.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            <div className="flex flex-col bg-surface-container-low border border-outline-variant/40 rounded-none p-12 hover:shadow-[0_20px_40px_rgba(0,30,64,0.08)] transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-outline-variant/20 group-hover:text-surface-tint/20 transition-colors">
                <Archive className="w-[120px] h-[120px] stroke-1" strokeWidth={1} />
              </div>
              <div className="relative z-10">
                <h3 className="font-headline text-3xl font-bold text-primary mb-6">Standard Jute Bag</h3>
                <p className="font-body text-on-surface-variant text-lg mb-10 leading-relaxed">
                  Traditional, breathable 60kg export packaging. Ideal for standard commodity shipping and short-term transit where natural airflow is preferred to maintain bean stabilization.
                </p>
                <div className="inline-flex items-center gap-3 bg-white px-5 py-3 border border-outline-variant/30 text-primary font-label text-sm uppercase tracking-[0.15em] font-bold">
                  60 KG Capacity
                </div>
              </div>
            </div>
            <div className="flex flex-col bg-primary border border-primary-container rounded-none p-12 hover:shadow-[0_20px_40px_rgba(0,30,64,0.15)] transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 text-primary-container/50 group-hover:text-primary-fixed-dim/20 transition-colors">
                <Layers className="w-[120px] h-[120px] stroke-1" strokeWidth={1} />
              </div>
              <div className="relative z-10">
                <h3 className="font-headline text-3xl font-bold text-white mb-6">GrainPro Hermetic</h3>
                <p className="font-body text-primary-fixed-dim text-lg mb-10 leading-relaxed">
                  Premium multi-layer hermetic lining inside standard jute. Protects against moisture fluctuation, insect infestation, and preserves delicate flavor compounds during extended sea freight.
                </p>
                <div className="inline-flex items-center gap-3 bg-primary-container px-5 py-3 border border-primary-container text-white font-label text-sm uppercase tracking-[0.15em] font-bold">
                  Maximum Preservation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[120px] bg-[#001e40] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#001e40] to-primary-container opacity-90 z-0"></div>
        <div className="max-w-4xl mx-auto px-12 relative z-10 text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Request Current Availability</h2>
          <p className="font-body text-lg text-slate-300 mb-12">Connect with our logistics team for updated harvest volumes, sample requests, and global shipping FOB/CIF terms.</p>
          <button className="bg-surface text-[#001e40] px-8 py-4 rounded font-label font-bold text-sm tracking-wide uppercase hover:bg-surface-container-lowest transition-colors shadow-[0_20px_40px_rgba(0,30,64,0.15)]">
            Contact Sales Division
          </button>
        </div>
      </section>
    </div>
  );
}
