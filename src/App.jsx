import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <h1 className="text-2xl font-black tracking-wide text-white">
          AP Webdesigns
        </h1>

        <div className="flex gap-6 text-gray-300 text-lg">
          <Link to="/" className="hover:text-cyan-400 transition">
            Home
          </Link>

          <Link to="/diensten" className="hover:text-cyan-400 transition">
            Diensten
          </Link>

          <Link to="/over-ons" className="hover:text-cyan-400 transition">
            Over Ons
          </Link>

          <Link to="/contact" className="hover:text-cyan-400 transition">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="bg-[#f5f3ee] text-black overflow-hidden">
      {/* HERO */}
      <section className="min-h-screen px-6 pt-40 pb-24 flex items-center">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="uppercase tracking-[4px] text-neutral-500 mb-6 text-sm font-semibold">
              AP Webdesigns
            </p>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.95] tracking-tight">
              Websites die écht professioneel voelen.
            </h1>

            <p className="text-neutral-600 text-xl leading-relaxed mt-10 max-w-2xl">
              Wij ontwerpen moderne websites voor bedrijven die online serieus
              genomen willen worden. Geen standaard templates, maar websites met
              uitstraling, snelheid en resultaat.
            </p>

            <div className="flex flex-wrap gap-5 mt-12">
              <Link
                to="/contact"
                className="bg-black text-white px-8 py-5 rounded-full text-lg font-semibold hover:scale-105 transition"
              >
                Project starten
              </Link>

              <Link
                to="/diensten"
                className="border border-black/10 bg-white px-8 py-5 rounded-full text-lg hover:bg-black hover:text-white transition"
              >
                Bekijk diensten
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[40px] shadow-2xl p-8 border border-black/5 rotate-2">
              <div className="bg-[#111111] rounded-[30px] overflow-hidden">
                <div className="flex gap-2 p-5 border-b border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>

                <div className="p-10 text-white">
                  <p className="text-neutral-400 text-sm uppercase tracking-[3px] mb-4">
                    Premium Agency Website
                  </p>

                  <h2 className="text-5xl font-black leading-tight mb-6">
                    Design dat vertrouwen opbouwt.
                  </h2>

                  <div className="grid grid-cols-2 gap-4 mt-10">
                    <div className="bg-white/5 rounded-2xl p-5">
                      <h3 className="text-3xl font-black">120+</h3>
                      <p className="text-neutral-400 mt-2">
                        Projecten afgerond
                      </p>
                    </div>

                    <div className="bg-white/5 rounded-2xl p-5">
                      <h3 className="text-3xl font-black">98%</h3>
                      <p className="text-neutral-400 mt-2">Tevreden klanten</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-10 -left-10 bg-black text-white rounded-[30px] p-8 shadow-2xl max-w-xs">
              <p className="text-neutral-400 text-sm uppercase tracking-[3px] mb-3">
                Waarom AP?
              </p>

              <h3 className="text-2xl font-black leading-tight">
                Gebouwd met aandacht voor detail.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="px-6 py-24 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <p className="text-neutral-500 text-sm uppercase tracking-[3px] mb-4">
              Snelheid
            </p>

            <h3 className="text-4xl font-black mb-5">Razendsnelle websites.</h3>

            <p className="text-neutral-600 text-lg leading-relaxed">
              Websites die soepel laden op mobiel, tablet en desktop.
            </p>
          </div>

          <div>
            <p className="text-neutral-500 text-sm uppercase tracking-[3px] mb-4">
              Design
            </p>

            <h3 className="text-4xl font-black mb-5">
              Modern & professioneel.
            </h3>

            <p className="text-neutral-600 text-lg leading-relaxed">
              Minimalistische designs met focus op uitstraling en
              gebruikservaring.
            </p>
          </div>

          <div>
            <p className="text-neutral-500 text-sm uppercase tracking-[3px] mb-4">
              Resultaat
            </p>

            <h3 className="text-4xl font-black mb-5">Gemaakt om te groeien.</h3>

            <p className="text-neutral-600 text-lg leading-relaxed">
              Websites die bezoekers omzetten in echte klanten.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-20">
            <div>
              <p className="uppercase tracking-[4px] text-neutral-500 mb-4 text-sm font-semibold">
                Uitgelichte projecten
              </p>

              <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tight">
                Werk waar we trots op zijn.
              </h2>
            </div>

            <p className="text-neutral-600 text-lg max-w-xl leading-relaxed">
              Elk project wordt ontworpen met een unieke uitstraling die past
              bij het merk.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="bg-[#111111] text-white rounded-[40px] p-10 min-h-[500px] flex flex-col justify-end">
              <p className="uppercase tracking-[3px] text-neutral-400 text-sm mb-4">
                Fitness Brand
              </p>

              <h3 className="text-5xl font-black mb-6">Nova Gym</h3>

              <p className="text-neutral-300 text-lg leading-relaxed max-w-lg">
                Luxe fitness website met memberships, coaching pagina’s en
                online intake.
              </p>
            </div>

            <div className="grid gap-10">
              <div className="bg-[#ded7cb] rounded-[40px] p-10 min-h-[240px] flex flex-col justify-end">
                <p className="uppercase tracking-[3px] text-neutral-500 text-sm mb-4">
                  Fashion Store
                </p>

                <h3 className="text-4xl font-black mb-4">Vision Wear</h3>

                <p className="text-neutral-700 text-lg">
                  Moderne webshop voor premium streetwear merken.
                </p>
              </div>

              <div className="bg-white border border-black/5 rounded-[40px] p-10 min-h-[240px] flex flex-col justify-end shadow-xl">
                <p className="uppercase tracking-[3px] text-neutral-500 text-sm mb-4">
                  Creative Agency
                </p>

                <h3 className="text-4xl font-black mb-4">Skyline Media</h3>

                <p className="text-neutral-700 text-lg">
                  Creatieve website met video content en animaties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto bg-black text-white rounded-[50px] p-16 md:p-24 text-center">
          <p className="uppercase tracking-[4px] text-neutral-400 mb-5 text-sm">
            Klaar om te starten?
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight max-w-4xl mx-auto">
            Laten we samen iets sterks bouwen.
          </h2>

          <p className="text-neutral-400 text-xl leading-relaxed mt-8 max-w-2xl mx-auto">
            Neem contact op en ontdek hoe AP Webdesigns jouw bedrijf online kan
            laten groeien.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-12 bg-white text-black px-10 py-5 rounded-full text-lg font-semibold hover:scale-105 transition"
          >
            Neem contact op
          </Link>
        </div>
      </section>
    </div>
  );
}

function Diensten() {
  return (
    <div className="min-h-screen bg-[#050505] text-white px-6 py-40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="uppercase tracking-[8px] text-cyan-400 mb-4 text-sm">
            Diensten
          </p>

          <h1 className="text-6xl font-black">Wat wij aanbieden</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-10 backdrop-blur-xl">
            <div className="text-5xl mb-6">🎨</div>
            <h2 className="text-3xl font-black mb-4">Webdesign</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Moderne websites met premium uitstraling en snelle prestaties.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-10 backdrop-blur-xl">
            <div className="text-5xl mb-6">🛒</div>
            <h2 className="text-3xl font-black mb-4">Webshops</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Luxe webshops met moderne layouts en snelle checkout.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[30px] p-10 backdrop-blur-xl">
            <div className="text-5xl mb-6">🤖</div>
            <h2 className="text-3xl font-black mb-4">AI Automatisering</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Slimme AI integraties zoals chatbots en automatische systemen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverOns() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-40">
      <div className="max-w-5xl mx-auto text-center">
        <p className="uppercase tracking-[8px] text-cyan-400 mb-4 text-sm">
          Over Ons
        </p>

        <h1 className="text-6xl font-black mb-10">
          Een agency gebouwd voor de moderne wereld
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed mb-8">
          AP Webdesigns helpt bedrijven groeien met premium websites, moderne
          branding en slimme technologie.
        </p>

        <p className="text-gray-400 text-lg leading-relaxed">
          Wij geloven dat een website meer moet zijn dan alleen een online
          visitekaartje. Daarom bouwen wij websites die snel, professioneel en
          gericht op conversie zijn.
        </p>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="min-h-screen bg-[#050505] text-white px-6 py-40">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[8px] text-cyan-400 mb-4 text-sm">
            Contact
          </p>

          <h1 className="text-6xl font-black">Start jouw project 🚀</h1>
        </div>

        <form
          action="https://formspree.io/f/xlgwnpaj"
          method="POST"
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[35px] p-10 space-y-8"
        >
          <div>
            <label className="block mb-3 text-lg text-gray-300">Naam</label>

            <input
              type="text"
              name="name"
              required
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-cyan-400"
              placeholder="Jouw naam"
            />
          </div>

          <div>
            <label className="block mb-3 text-lg text-gray-300">Email</label>

            <input
              type="email"
              name="email"
              required
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-cyan-400"
              placeholder="jij@email.com"
            />
          </div>

          <div>
            <label className="block mb-3 text-lg text-gray-300">Bericht</label>

            <textarea
              name="message"
              required
              rows="6"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-cyan-400"
              placeholder="Vertel iets over jouw project"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-400 text-black py-5 rounded-2xl text-xl font-black hover:scale-[1.02] transition"
          >
            Verstuur Bericht
          </button>
        </form>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-gray-500 bg-black">
      © 2026 AP Webdesigns — Premium Webdesign Studio
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <div className="font-sans">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diensten" element={<Diensten />} />
          <Route path="/over-ons" element={<OverOns />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
