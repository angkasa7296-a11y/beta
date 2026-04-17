import { ArrowRight, Globe, Flame, Truck } from "lucide-react";

export function Home() {
  return (
    <div className="pt-24 mt-8 h-full bg-surface">
      {/* Hero Section */}
      <div className="@container">
        <div className="flex flex-col gap-12 px-10 py-16 lg:flex-row items-center max-w-[1920px] mx-auto">
          <div 
            className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-xl lg:h-[600px] lg:w-1/2 shadow-2xl" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDuvTr6ljx8W2iU1RINVVvcVhWjnlbP-_cG19eYvCQlF7FnC8ni8_i9xSH89eWo9k2lnEJgmlWXAFHiN2ytNQ-e6SqHjY-fFKXbjth3kb4lgs9Xu_lu8IFbjy6MiG8voVKpuKI6JJ_EUqdBeeHIzjy8sx8REDnXfcc6C9Ks-CPNXzPr0bzBkVH7rm3ecr_GhyxKJu_9HEQ5Q00A1AothyIR6Y_hiobngziD0SNfjHOGl-UZrIceNZZXCm_HuZVRZ5tJB6JrPXkeGBk")'}}
          />
          <div className="flex flex-col gap-10 lg:w-1/2 lg:pl-16">
            <div className="flex flex-col gap-4 text-left">
              <h1 className="text-primary text-5xl font-extrabold leading-[1.1] tracking-tight lg:text-7xl font-headline text-editorial">
                The Pinnacle of Global Coffee Commerce
              </h1>
              <p className="text-secondary text-lg font-normal leading-relaxed lg:text-xl max-w-lg">
                Cultivating excellence through institutional precision and sustainable global sourcing for the world's most discerning palates.
              </p>
            </div>
            <div className="flex gap-4 flex-wrap">
              <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 nexa-gradient text-white text-sm font-bold uppercase tracking-[0.15em] transition-all hover:shadow-lg">
                <span className="truncate">Explore Collections</span>
              </button>
              <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 border border-primary text-primary text-sm font-bold uppercase tracking-[0.15em] transition-all hover:bg-primary hover:text-white">
                <span className="truncate">Our Impact</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Excellence */}
      <section className="bg-surface-container-low py-24 px-10">
        <div className="max-w-[1920px] mx-auto border-t border-outline-variant/20 pt-16">
          <div className="max-w-4xl mb-16">
            <span className="text-primary-container font-bold text-xs uppercase tracking-[0.2em] block mb-4">Core Competencies</span>
            <h2 className="text-primary text-4xl font-bold leading-tight tracking-tight font-headline">Institutional Standards, Heritage Craft</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-1 gap-6 rounded-xl bg-surface-container-lowest p-8 flex-col transition-all hover:shadow-[0_20px_40px_rgba(0,30,64,0.06)] group">
              <div className="text-primary group-hover:scale-110 transition-transform duration-500">
                <Globe className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-primary text-xl font-bold leading-tight font-headline">Ethical Sourcing</h3>
                <p className="text-secondary text-base font-normal leading-relaxed">Securing direct-trade relationships with micro-estates, ensuring full traceability from origin to regional hubs.</p>
              </div>
            </div>
            <div className="flex flex-1 gap-6 rounded-xl bg-surface-container-lowest p-8 flex-col transition-all hover:shadow-[0_20px_40px_rgba(0,30,64,0.06)] group">
              <div className="text-primary group-hover:scale-110 transition-transform duration-500">
                <Flame className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-primary text-xl font-bold leading-tight font-headline">Precision Roasting</h3>
                <p className="text-secondary text-base font-normal leading-relaxed">Utilizing advanced thermal profiling and AI-driven batch consistency for complex flavor development.</p>
              </div>
            </div>
            <div className="flex flex-1 gap-6 rounded-xl bg-surface-container-lowest p-8 flex-col transition-all hover:shadow-[0_20px_40px_rgba(0,30,64,0.06)] group">
              <div className="text-primary group-hover:scale-110 transition-transform duration-500">
                <Truck className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-primary text-xl font-bold leading-tight font-headline">Global Distribution</h3>
                <p className="text-secondary text-base font-normal leading-relaxed">Integrated logistics networks that maintain strict temperature controls from warehouse to final delivery.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Header */}
      <div className="flex flex-wrap justify-between items-end gap-6 px-10 py-24 bg-surface max-w-[1920px] mx-auto">
        <div className="flex min-w-72 flex-col gap-4 max-w-2xl">
          <span className="text-primary-container font-bold text-xs uppercase tracking-[0.2em] block">Our Global Reach</span>
          <p className="text-primary text-5xl font-extrabold leading-tight tracking-tight font-headline text-editorial">Our Global Portfolio</p>
          <p className="text-secondary text-lg font-normal leading-relaxed">An exclusive curation of the world’s most prestigious growing regions, processed through Indonesian heritage techniques and modern quality standards.</p>
        </div>
        <div className="pb-2">
          <a className="text-primary font-bold text-sm uppercase tracking-[0.1em] border-b-2 border-primary pb-1 hover:text-on-primary-container transition-colors" href="/products">View All Origins</a>
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-10 pb-32 max-w-[1920px] mx-auto">
        <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-primary">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700 z-10"></div>
          <img className="w-full h-[500px] object-cover transition-transform duration-[2000ms] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcOtNJ7YT_rm31pbXW-3OpuNm6t3HtNaf1uzvrmoj_qCp2muh1kTWZkxtz8bYmgBlv_utsvXvjVYBwN1EFhpS4xgOafO9WMcjbxB_hHxLahgTArtANLKRK5lq14JjX-0B3pl4of4EAL9yjluTGwhB6fiH5bktaCFziyKdclOWjpdQw3MhR45g1-mAiJ0ruf3Os_DKzbnbd_5DixZbv4yHMO7pZ0Tt2k8H0oKGxIk0Xgn_Mwxw2ODd04jF6gK1LNJWdDGybt97j6iE" alt="Sumatra" />
          <div className="absolute bottom-10 left-10 z-20 text-white pr-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Origin Spotlight</span>
            <h3 className="text-4xl font-headline font-bold mt-2">Sumatran Mandheling Reserve</h3>
            <p className="max-w-md mt-4 text-white/80">A deep, earthy profile with low acidity, cultivated in the volcanic soils of the Gayo Highlands.</p>
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-8">
          <div className="group relative overflow-hidden rounded-xl bg-secondary h-full min-h-[300px]">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700 z-10"></div>
            <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFM_RYYQt_uK4xYlZUwtnvFDwEFaGBaH6t9UYhwjihqa25uJWbUC5sTv8OOQKcrKrG3-ToIyIAVvOImATgsW-1BYat1Itoo7qEzKnbdTamKa2VmuVppfoEZHtslDEJiioFfVuhYAT9exfsAweJVn-o1QuBdfGzbCOaeOVlVem0fpYxjuZcAKVbXhqu1rgCRHrzqlRhZbh7rbTYcsxkxcmOfttPaPQz_A8cTvj2BJrEsteh8d3zLeq0Go6Jfwi-KjvHGGsMcHyPwoQ" alt="Ethiopia" />
            <div className="absolute bottom-8 left-8 z-20 text-white">
              <h4 className="text-2xl font-headline font-bold">Ethiopian Yirgacheffe</h4>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl bg-tertiary h-full min-h-[300px]">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700 z-10"></div>
            <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiqR0AzoUEAYCydp-zrLlr9Kn8CpBSR_keWlzJE3l0p71CAJbNwdzGZCaSh-5nBM7wMmJQ0_7Mw4pDPlp4Yp6GXgM566hzx8ihDiPoRrrJ1wKUePLecly00u_9Gpb-mG3JfuJNYqWQz1z3DcuXfEThBaJOqVoUL5MSjYe5jdZPGezWqwy3oPu_DiDkfgRu0fyN6pdYLTCt7YXC7UmawIPKNhTl2rlhyOTBAqM9rI4UWyIEctTmshzRJBCVlit05MRkaOhyvJCwKbw" alt="Brazil" />
            <div className="absolute bottom-8 left-8 z-20 text-white">
              <h4 className="text-2xl font-headline font-bold">Brazilian Santos Estate</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Quote Section */}
      <section className="nexa-gradient py-32 px-10 text-white text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
          <div className="w-12 h-12 border-t-4 border-l-4 border-surface-tint opacity-50"></div>
          <blockquote className="text-3xl md:text-5xl font-headline font-light italic leading-tight text-editorial">
            "Our mission is to architect the future of coffee commerce by balancing the heritage of Indonesian production with the rigorous standards of global logistics."
          </blockquote>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-1 bg-surface-tint mb-4"></div>
            <cite className="not-italic font-bold uppercase tracking-[0.2em] text-sm">Pratama Nexa</cite>
            <span className="text-sm font-medium opacity-70">Chief Operations Officer, Nexa Global Group</span>
          </div>
        </div>
      </section>
    </div>
  );
}
