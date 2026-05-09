import { ShieldCheck } from "lucide-react";

export default function Privacy() {
  return (
    <main className="min-h-screen bg-paper py-32">
      <div className="container px-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <ShieldCheck size={32} className="text-wealth" />
          <h1 className="text-4xl font-black uppercase text-vault tracking-tighter">Privacy Policy</h1>
        </div>
        <div className="bg-white p-12 border border-slate-200 shadow-xl space-y-8 text-slate-600 leading-relaxed">
          <p className="font-bold text-vault">Last Updated: October 2026</p>
          <p>At Monetize Pro, accessible from our digital properties, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Monetize Pro and how we use it.</p>
          
          <h2 className="text-2xl font-black text-vault uppercase tracking-tight mt-12 mb-4">Log Files & Analytics</h2>
          <p>Monetize Pro follows a standard procedure of using log files. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic information.</p>

          <h2 className="text-2xl font-black text-vault uppercase tracking-tight mt-12 mb-4">Google DoubleClick DART Cookie</h2>
          <p>Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL: https://policies.google.com/technologies/ads</p>

          <h2 className="text-2xl font-black text-vault uppercase tracking-tight mt-12 mb-4">Advertising Partners Privacy Policies</h2>
          <p>You may consult this list to find the Privacy Policy for each of the advertising partners of Monetize Pro. Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on Monetize Pro, which are sent directly to users' browser. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.</p>

          <h2 className="text-2xl font-black text-vault uppercase tracking-tight mt-12 mb-4">Consent</h2>
          <p>By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.</p>
        </div>
      </div>
    </main>
  );
}
