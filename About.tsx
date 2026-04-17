import { Handshake, ClipboardCheck, Globe } from "lucide-react";

export function About() {
  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="relative bg-surface pb-32 pt-16 overflow-hidden">
        <div className="max-w-[1920px] mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 z-10">
            <h1 className="font-headline text-5xl md:text-7xl leading-[1.05] tracking-tight text-primary mb-8 font-light">
              The Global Estate of <br/><span className="font-bold">Indonesian Coffee.</span>
            </h1>
            <p className="font-body text-xl text-on-surface-variant mb-12 max-w-lg leading-relaxed font-light">
              We are a leading export institution dedicated to absolute transparency, deep-rooted farmer collaboration, and uncompromising quality control at scale.
            </p>
          </div>
          <div className="lg:col-span-7 relative h-[700px]">
            <div className="absolute inset-0 bg-surface-container-low overflow-hidden shadow-[0_20px_40px_rgba(0,30,64,0.06)] transform translate-x-8 translate-y-8">
              <img alt="Coffee plantation" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAQvgrEusmSxJfQDxA0-q-0FSnFfFMFeG1dabOJChmXe7GovF4Na9QOLmw9cBwtYOhun2Va5oJZLZtEcBJoYYLAau0ELZREBczmj9fU7M1VwSKg85Q1R4DhUjFX7Es4K7_ZD5uvvXNBEkJYnsTkT8DKVWhwJqm4moaV06Gaj636L1PKq84OATFrfiqhrX5mbXnX0lcBefMfNK0XGQs8TF2BCINOXMDsqUsM4r0H7jZE5q_kA4SWoIMySwKZXBZp8K6j5bWgKyzG9A" />
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="bg-white py-40 relative">
        <div className="max-w-[1920px] mx-auto px-8 md:px-16">
          <div className="mb-24 max-w-3xl border-l-2 border-primary pl-8">
            <h2 className="font-headline text-5xl text-primary tracking-tight mb-6 font-light">Pillars of <span className="font-bold">Trust</span></h2>
            <p className="font-body text-on-surface-variant text-xl leading-relaxed font-light">The foundation of our global export operations is built on three uncompromising principles. We view our network not merely as a supply chain, but as a deeply interconnected ecosystem of partners.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group relative pt-12 border-t border-outline-variant/20 hover:border-primary transition-colors duration-500">
              <Handshake className="w-12 h-12 text-primary/40 mb-8 group-hover:text-primary transition-colors duration-500 stroke-1" strokeWidth={1} />
              <h3 className="font-headline text-3xl text-primary mb-6 font-semibold">Empowered Collaboration</h3>
              <p className="font-body text-on-surface-variant leading-relaxed text-lg font-light">
                We systematically dismantle the conventional, opaque supply chain. By forging direct, multi-year alliances with local farmer cooperatives across the archipelago, we ensure equitable profit-sharing, advance sustainable agronomy education, and trace every bean back to its nurturing soil.
              </p>
            </div>
            <div className="group relative pt-12 border-t border-outline-variant/20 hover:border-primary transition-colors duration-500">
              <ClipboardCheck className="w-12 h-12 text-primary/40 mb-8 group-hover:text-primary transition-colors duration-500 stroke-1" strokeWidth={1} />
              <h3 className="font-headline text-3xl text-primary mb-6 font-semibold">Unrelenting Precision</h3>
              <p className="font-body text-on-surface-variant leading-relaxed text-lg font-light">
                Quality is not a promise; it is a meticulously engineered outcome. From the selective hand-picking of cherries to the hermetically sealed export container, our Q-Graders and agronomists implement draconian quality control protocols, guaranteeing an international specialty standard that never wavers.
              </p>
            </div>
            <div className="group relative pt-12 border-t border-outline-variant/20 hover:border-primary transition-colors duration-500">
              <Globe className="w-12 h-12 text-primary/40 mb-8 group-hover:text-primary transition-colors duration-500 stroke-1" strokeWidth={1} />
              <h3 className="font-headline text-3xl text-primary mb-6 font-semibold">Enduring Alliances</h3>
              <p className="font-body text-on-surface-variant leading-relaxed text-lg font-light">
                We do not just fulfill orders; we secure supply lines. We build deeply entrenched, long-term relationships with premier global roasters and institutional distributors, prioritizing absolute reliability, scalable volumes, and transparent, real-time communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-surface-container-low py-40">
        <div className="max-w-[1920px] mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-8 relative">
              <div className="space-y-8 mt-24">
                <div className="relative overflow-hidden group h-80">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgiR0NhE0OeCwRK2uZWkXABOF2i9cI7y1ri559SKde36r0rdqdLAbH4PYMZ4vGE5CC4Ur_dP0Xpg1ikPDJgBzRH2Obwy6uSyflJNYzZUAnkQQMSwk6_UGYfdxZNaGhKRTMn_BHfPOrjBFwJa1oUo1FJ9lKDV7dXGFtFjei7fNuT0XukBSswSP68wStaQ5TxkisRra6XQ4uAzcheUWg2YKlLKD-Mbi0XDu2yBSjF0j1ZKYY_YHPB6ZJGbmDTcj_2YBgx10OLT7GU7k" alt="Beans" />
                </div>
                <div className="relative overflow-hidden group h-64">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4hvTRNRleenKXrOovgMxhVGEV3rWGr7hLG_Ej9zf5MdZdA3Rylsv9HVhsOOJ7w0RWOnrz20n7dCFU3E5ctKLe6rR7Yw227uU7PG2g98zkL0jsWBKkHSgwD3apC9krQpw1BPWNghR5U6Oz6b0HrmQashR00tMETpmjvcPWtBQAdlifaqek3ErB9W4c1jAStYKG3Qbi4pEt27NlvHExIOtj8-V4o48L8pFaIojTMHA7HSO2bWHL1RnZ7LCQ7TtXaqHGkBhNLGP3yCw" alt="Machinery" />
                </div>
              </div>
              <div className="space-y-8">
                <div className="relative overflow-hidden group h-[600px]">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdPp3xRInr5oL1xd3W9UJDbhszvloKCoD3fmkTH8pRBk3xaApiy51xkWEu-PkM4HI6l1X3RU7QZNpoKHSzJ1USdp_UAu5JOno1nndKFynj_FYjGMZqvrPBMoE-fI4e7jCRkiBvZAFpv1BWQMw4Jixpahxe2sliMwnWxrbw0AwcbvzqoJ-5Dm-gWT70yhualz3PHJbMQMIq070m3Cr_5y0hSao6AIke2HcHdJ_MeIOvORoTzFZkczqPnunvDcy5vPRj6umK_6rc7Xk" alt="Farmer" />
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-6 lg:pl-12">
              <h2 className="font-headline text-5xl text-primary tracking-tight mb-16 font-light">The <span className="font-bold">Processing Standard</span></h2>
              <div className="space-y-16">
                <div className="flex gap-8 group">
                  <span className="font-headline text-5xl text-primary/20 font-light group-hover:text-primary/60 transition-colors duration-300">01</span>
                  <div className="border-b border-outline-variant/30 pb-12 w-full">
                    <h4 className="font-headline text-2xl text-primary mb-4 font-semibold">Selective Harvesting</h4>
                    <p className="font-body text-on-surface-variant text-lg font-light leading-relaxed">Only peak-ripeness cherries are hand-picked across our meticulously managed partner estates spanning the high altitudes of Sumatra, Java, and Sulawesi.</p>
                  </div>
                </div>
                <div className="flex gap-8 group">
                  <span className="font-headline text-5xl text-primary/20 font-light group-hover:text-primary/60 transition-colors duration-300">02</span>
                  <div className="border-b border-outline-variant/30 pb-12 w-full">
                    <h4 className="font-headline text-2xl text-primary mb-4 font-semibold">Precision Milling</h4>
                    <p className="font-body text-on-surface-variant text-lg font-light leading-relaxed">Utilizing an advanced array of state-of-the-art optical sorters, density tables, and multi-stage screening processes to ensure flawless, zero-defect export lots.</p>
                  </div>
                </div>
                <div className="flex gap-8 group">
                  <span className="font-headline text-5xl text-primary/20 font-light group-hover:text-primary/60 transition-colors duration-300">03</span>
                  <div className="w-full">
                    <h4 className="font-headline text-2xl text-primary mb-4 font-semibold">Climate-Controlled Logistics</h4>
                    <p className="font-body text-on-surface-variant text-lg font-light leading-relaxed">Green beans are meticulously curated and stored in specialized, climate-controlled warehousing facilities to maintain precise moisture content prior to strategic global shipping.</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
