import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <main className="min-h-screen bg-paper py-32">
      <div className="container px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black uppercase text-vault tracking-tighter mb-4">Contact Consultancy</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Direct Line to the AdSense Optimization Team</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-12">
            {[
              { title: "Client Support", info: "support@monetize-pro.io", icon: Mail },
              { title: "Direct Dial", info: "+1 (800) YIELD-MAX", icon: Phone },
              { title: "Global Headquarters", info: "100 Financial District, New York, NY", icon: MapPin }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-white shadow-lg border border-slate-100 flex items-center justify-center text-wealth">
                  <item.icon size={24} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{item.title}</h4>
                  <p className="text-xl font-bold text-vault">{item.info}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-12 border border-slate-200 shadow-2xl">
            <h3 className="text-2xl font-black uppercase text-vault mb-8 tracking-tight">Audit Request</h3>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                <input type="text" className="w-full bg-paper border border-slate-200 px-6 py-4 text-sm outline-none focus:border-wealth transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Business Email</label>
                <input type="email" className="w-full bg-paper border border-slate-200 px-6 py-4 text-sm outline-none focus:border-wealth transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Current Monthly Traffic</label>
                <select className="w-full bg-paper border border-slate-200 px-6 py-4 text-sm outline-none focus:border-wealth transition-all">
                  <option>0 - 10,000</option>
                  <option>10,000 - 50,000</option>
                  <option>50,000 - 250,000</option>
                  <option>250,000+</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Inquiry Details</label>
                <textarea rows={4} className="w-full bg-paper border border-slate-200 px-6 py-4 text-sm outline-none focus:border-wealth transition-all" />
              </div>
              <button className="w-full bg-vault text-white py-5 font-black uppercase tracking-widest text-xs hover:bg-wealth transition-colors">Submit for Review</button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
