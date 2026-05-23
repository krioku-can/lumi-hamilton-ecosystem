import Link from 'next/link';

export default function LumiLanding() {
  return (
    <div className="min-h-screen bg-[#FFF8F0] font-sans">
      <header className="bg-[#0F172A] text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-[#39FF14] rounded-full" />
            <span className="font-mono text-sm tracking-[3px] text-[#39FF14]">MADE BY LUMI LLC</span>
          </div>
          <h1 className="text-7xl font-black tracking-tighter leading-none mb-6">
            THE FUTURE WILL BE<br />FUN &amp; ABUNDANT
          </h1>
          <p className="text-2xl text-[#39FF14] max-w-2xl mb-10">
            If we start building it now.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="#pilot" className="inline-flex items-center justify-center px-8 py-4 bg-[#39FF14] text-[#0F172A] font-semibold rounded-full hover:bg-white transition">
              Start Your Free Pilot
            </Link>
            <Link href="#how" className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white rounded-full hover:bg-white/10 transition">
              See How It Works
            </Link>
          </div>
        </div>
      </header>
      <section className="max-w-6xl mx-auto px-6 py-20 border-b">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <div className="uppercase tracking-[2px] text-xs mb-4 text-[#14B8A6]">THE 2100 VISION</div>
            <h2 className="text-5xl font-semibold tracking-tight">Zero friction.<br />Maximum abundance.</h2>
          </div>
          <div className="text-xl leading-tight text-[#334155]">
            Replace corporate salary with automated monthly recurring revenue. 
            Give every Hamilton micro-business enterprise-grade digital tools for $44/month. 
            Capture Spooky Nook tourism dollars locally. Build the infrastructure for a thriving 2100.
          </div>
        </div>
      </section>
      <section id="how" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="text-[#14B8A6] text-sm tracking-[2px]">THE PLATFORM</div>
          <h3 className="text-4xl font-semibold mt-4">One stack. Every business.</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Instant Websites", desc: "4-field onboarding → AI content + professional design live in minutes." },
            { title: "Local SEO Network", desc: "Every tenant on subfolders of the central directory. Authority flows to all." },
            { title: "Abundance Pass App", desc: "Mobile marketplace for deals, DORA map, and unified local ordering." }
          ].map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border">
              <h4 className="font-semibold text-2xl mb-4">{f.title}</h4>
              <p className="text-[#475569]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="pilot" className="bg-white py-20 border-t">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="text-[#FF6B6B] text-sm tracking-[2px]">READY TO START?</div>
          <h3 className="text-5xl font-semibold mt-4 tracking-tight">Your two Hamilton LLCs<br />become the first tenants.</h3>
          <p className="mt-6 text-xl text-[#475569] max-w-md mx-auto">Zero cost. Full control. See the automated onboarding in action today.</p>
          <Link href="/onboard" className="mt-10 inline-block px-12 py-4 bg-[#0F172A] text-white rounded-full font-semibold text-lg hover:bg-black transition">
            Launch My Free Pilot
          </Link>
        </div>
      </section>
      <footer className="border-t py-16 text-xs text-[#64748B]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          Made by Lumi LLC • Hamilton, Ohio • Building abundance by 2100
        </div>
      </footer>
    </div>
  );
}
