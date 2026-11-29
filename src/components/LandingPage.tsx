
interface Props {
  onStart: () => void;
}

export default function LandingPage({ onStart }: Props) {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Replace src with your actual logo path */}
          <img src="/logo.png" alt="Gadhub" className="h-8 w-8 object-contain" />
          <span className="text-xl font-bold tracking-tight text-gray-900">Gadhub</span>
        </div>
        <button 
          onClick={onStart}
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Go to Builder →
        </button>
      </nav>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block px-3 py-1 mb-6 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide uppercase">
          Trusted by professionals
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-gray-900 mb-6">
          Build a CV that <span className="text-blue-600">gets you hired.</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10">
          Gadhub is the modern CV builder. Choose from 5 professional templates, 
          get real-time ATS scoring, and download a pixel-perfect PDF in seconds.
        </p>
        <button
          onClick={onStart}
          className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all"
        >
          Create Your CV — It's Free
        </button>
        <p className="text-sm text-gray-400 mt-4">No sign-up required. Your data stays on your device.</p>
      </section>

      {/* Feature Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-lg font-bold mb-2">5 Pro Templates</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              From Classic to Sidebar. Switch layouts instantly and preview your CV in real-time.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-lg font-bold mb-2">ATS Scoring</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Get a live score out of 100 as you type. Fix weak verbs and add missing metrics before you apply.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100">
            <div className="text-3xl mb-4">📄</div>
            <h3 className="text-lg font-bold mb-2">Perfect PDF Export</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Download crisp A4 PDFs. Real margins, real page breaks, no chopped text.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <img src="/logo.png" alt="Gadhub" className="h-5 w-5 object-contain opacity-50" />
            <span>© {new Date().getFullYear()} Gadhub. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-600">Privacy</a>
            <a href="#" className="hover:text-gray-600">Terms</a>
            <a href="#" className="hover:text-gray-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}