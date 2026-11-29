import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function LandingPage() {
  useEffect(() => {
    document.title = 'Smart CV | Build a CV that gets you hired';
  }, []);

  return (
    // ADDED: overflow-x-hidden fixes the white gap on the right
    <div className="min-h-screen bg-[#0B1120] text-white font-sans overflow-x-hidden selection:bg-orange-500 selection:text-white relative">
      
      {/* Decorative Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] md:w-[1000px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-40 right-0 w-[300px] md:w-[500px] h-[500px] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-5 md:py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="p-1.5 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10">
            <img src="/assets/gad-logo.png" alt="Smart CV" className="h-6 w-6 sm:h-7 sm:w-7 object-contain" />
          </div>
          <span className="text-lg sm:text-xl font-bold tracking-tight text-white">
            Smart<span className="text-orange-500">CV</span>
          </span>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block">
            Features
          </a>
          <Link
            to="/builder"
            className="px-4 py-2 sm:px-5 sm:py-2.5 bg-white text-gray-900 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors"
          >
            Open Builder
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-16 md:pt-24 pb-20 md:pb-32 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 md:mb-8 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-wide">
          <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
          <span className="text-gray-300">Now with real-time ATS scoring</span>
        </div>

        {/* Headline - Made responsive */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] md:leading-[1.05] mb-6">
          Build a CV that <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-orange-500 bg-clip-text text-transparent">
            gets you hired.
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed px-2">
          Smart CV is the modern resume builder. Choose from 5 professional templates, 
          get real-time feedback, and download a pixel-perfect PDF in seconds.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
          <Link
            to="/builder"
            className="w-full sm:w-auto px-6 py-3.5 md:px-8 md:py-4 bg-orange-500 text-white rounded-xl font-bold text-base md:text-lg shadow-[0_0_40px_-10px_rgba(249,115,22,0.5)] hover:bg-orange-600 hover:shadow-[0_0_60px_-15px_rgba(249,115,22,0.7)] hover:-translate-y-0.5 transition-all duration-300"
          >
            Create Your CV — It's Free
          </Link>
          <Link
            to="/builder"
            className="w-full sm:w-auto px-6 py-3.5 md:px-8 md:py-4 bg-white/5 text-white border border-white/10 rounded-xl font-semibold text-base md:text-lg hover:bg-white/10 transition-colors"
          >
            View Templates
          </Link>
        </div>

        <p className="text-xs sm:text-sm text-gray-500 mt-6 flex flex-wrap items-center justify-center gap-2 px-4">
          <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
          No sign-up required. Your data progress is saved on your device till you're ready to export.
        </p>
      </section>

      {/* Mockup / Preview Image Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-20 md:pb-24">
        <div className="relative rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent z-10 pointer-events-none h-full w-full rounded-2xl"></div>
          
          {/* Fake Window Header */}
          <div className="flex items-center gap-2 px-3 md:px-4 py-2 md:py-3 border-b border-white/10">
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500/80"></div>
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500/80"></div>
          </div>

          <div className="bg-gray-100 rounded-b-xl overflow-hidden flex items-center justify-center min-h-[250px] md:min-h-[400px]">
             <div className="text-center p-6 md:p-8">
                <img src="/assets/gad-logo.png" alt="Logo" className="h-10 w-10 md:h-16 md:w-16 mx-auto mb-4 opacity-20 grayscale" />
                <p className="text-gray-400 font-medium text-sm md:text-base">Your CV preview goes here</p>
                <p className="text-gray-300 text-xs md:text-sm mt-1">Start building to see it live</p>
             </div>
          </div>
        </div>
      </section>

      {/* Features Section (Light Mode) */}
      <section id="features" className="relative z-10 bg-white text-gray-900 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Everything you need to stand out</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base px-2">
              We stripped away the complexity and built the tools that actually matter for landing interviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            
            {/* Feature 1 */}
            <div className="group p-6 md:p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                🎨
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">5 Pro Templates</h3>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                From Classic to Sidebar. Switch layouts instantly and preview your CV in real-time without losing data.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-6 md:p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-2xl mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                🎯
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">ATS Scoring</h3>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                Get a live score out of 100 as you type. Fix weak verbs, add missing metrics, and pass the bots.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-6 md:p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                📄
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Perfect PDF Export</h3>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                Download crisp A4 PDFs with real margins and smart page breaks. No chopped text, ever.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="relative z-10 bg-[#0B1120] py-16 md:py-24 text-center border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Ready to build your future?</h2>
          <p className="text-gray-400 mb-8 md:mb-10 text-base md:text-lg">Join thousands of professionals using Smart CV to land their next role.</p>
          <Link
            to="/builder"
            className="inline-block px-8 py-3.5 md:px-10 md:py-4 bg-orange-500 text-white rounded-xl font-bold text-base md:text-lg shadow-[0_0_40px_-10px_rgba(249,115,22,0.5)] hover:bg-orange-600 hover:-translate-y-0.5 transition-all"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-[#0B1120] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-8 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-500 gap-4">
          <div className="flex items-center gap-2">
            <img src="/assets/gad-logo.png" alt="Smart CV" className="h-5 w-5 object-contain opacity-50" />
            <span>© {new Date().getFullYear()} Gadhub. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
            <Link to="https://danielgad.netlify.app" className="hover:text-gray-300 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
}