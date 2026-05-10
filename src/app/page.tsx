import { TrendingUp, BarChart3, Globe, DollarSign, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper pb-32">
      {/* Navigation */}
      <nav className="py-6 border-b border-slate-800 bg-vault">
        <div className="container px-6 mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <TrendingUp size={24} className="text-wealth-light" />
            <span className="font-black tracking-tighter text-xl uppercase text-white">Monetize<span className="text-wealth-light">Pro</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
            <span className="hover:text-wealth cursor-pointer transition-colors">Yield Strategies</span>
            <span className="hover:text-wealth cursor-pointer transition-colors">Traffic Arbitrage</span>
            <span className="hover:text-wealth cursor-pointer transition-colors">Case Studies</span>
          </div>
          <button className="bg-vault text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-wealth transition-colors">Join Syndicate</button>
        </div>
      </nav>

      {/* Hero */}
      <header className="py-32 bg-vault relative overflow-hidden border-b border-slate-800">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-wealth/10 to-transparent pointer-events-none" />
        <div className="container px-6 mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="text-wealth font-black uppercase tracking-[0.3em] text-[10px] mb-6 block flex items-center gap-2">
              <ShieldCheck size={14} /> Google AdSense Certified Strategy
            </span>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.9] text-white">
              Scale Your <br />
              <span className="text-wealth-light italic">Digital Yield.</span>
            </h1>
            <p className="text-xl text-slate-500 mb-12 leading-relaxed font-medium">
              We teach institutional-grade strategies for generating passive income through Google AdSense. Learn how to build high-authority web assets that attract premium CPMs.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn-wealth flex items-center gap-3">Start the Masterclass <ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </header>

      {/* Core Methodology */}
      <section className="py-24">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-4">The Institutional Approach</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Most publishers fail because they build generic blogs. We build highly specific, deep-intelligence terminals that advertisers pay top dollar to appear on.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: "Asset Architecture", desc: "Build domain authority rapidly by structuring your site like an enterprise data terminal rather than a standard blog." },
              { icon: BarChart3, title: "Traffic Arbitrage", desc: "Leverage programmatic SEO and semantic clustering to capture high-intent, high-RPM search queries." },
              { icon: DollarSign, title: "Yield Optimization", desc: "Master AdSense placement algorithms. Use sticky sidebars, anchor ads, and strategic in-article nodes for maximum CTR." }
            ].map((item, i) => (
              <div key={i} className="glass-card bg-paper/50 border-slate-800 p-10 group hover:-translate-y-2 transition-transform cursor-pointer">
                <div className="w-14 h-14 bg-slate-800 rounded-full flex items-center justify-center text-white mb-8 group-hover:bg-wealth group-hover:text-white transition-colors shadow-inner">
                  <item.icon size={24} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight text-white mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense Guide Section */}
      <section className="py-32 bg-vault text-white">
        <div className="container px-6 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-wealth-light font-black uppercase tracking-[0.3em] text-[10px] mb-6 block">The Blueprint</span>
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-8 leading-tight">How to Make Money with Google AdSense in 2026</h2>
            <div className="space-y-8">
              {[
                { step: "01", title: "Niche Selection", desc: "Target B2B sectors. Finance, Tech, Legal, and Healthcare pay the highest RPMs (Revenue Per Mille)." },
                { step: "02", title: "Institutional Formatting", desc: "Design matters. If your site looks like a million-dollar company, Google algorithms and manual reviewers will approve it instantly." },
                { step: "03", title: "Compliance Hardening", desc: "Never skip the legal pages. Privacy Policy, Terms, and Contact forms are mandatory for AdSense approval." },
                { step: "04", title: "Smart Placement", desc: "Don't spam ads. Use 3-4 strategic placements (Leaderboard, Sidebar, In-Article) to keep CTR high and avoid algorithmic penalties." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="text-wealth font-black text-2xl">{item.step}</div>
                  <div>
                    <h4 className="text-lg font-black uppercase text-white mb-2 tracking-tight">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-800 p-12 border border-slate-700 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-wealth/20 blur-3xl rounded-full" />
             <h3 className="text-2xl font-black uppercase text-white mb-6">Estimated Yield Calculator</h3>
             <div className="space-y-6">
               <div>
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Monthly Traffic</label>
                 <div className="w-full bg-slate-900 h-16 border border-slate-600 flex items-center px-6 text-xl font-bold">100,000</div>
               </div>
               <div>
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Average RPM</label>
                 <div className="w-full bg-slate-900 h-16 border border-slate-600 flex items-center px-6 text-xl font-bold text-wealth-light">$35.00</div>
               </div>
               <div className="pt-6 border-t border-slate-700">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Projected Monthly Revenue</label>
                 <div className="text-5xl font-black text-wealth-light">$3,500.00</div>
               </div>
               <button className="w-full bg-wealth text-white py-4 font-black uppercase tracking-widest text-xs hover:bg-wealth-light transition-colors mt-8">Start Your First Site</button>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-vault py-12 border-t border-slate-800 mt-20">
        <div className="container px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-wealth-light" />
            <span className="font-black tracking-tighter uppercase text-white">Monetize<span className="text-wealth-light">Pro</span></span>
          </div>
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <Link href="/privacy" className="hover:text-wealth-light transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-wealth-light transition-colors">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-wealth-light transition-colors">Disclaimer</Link>
            <Link href="/contact" className="hover:text-wealth-light transition-colors">Contact</Link>
          </div>
          <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">© 2026 Monetize Pro Analytics</p>
        </div>
      </footer>
    </main>
  );
}
