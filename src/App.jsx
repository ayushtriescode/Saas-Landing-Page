import {
  Play,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  Music,
} from "lucide-react";
function App() {
  return (
    <div className="min-h-screen bg-[#121212] text-white font-sans selection:bg-[#1db594]">
      <nav className="flex items-center justify-between px-6 py-4 sticky top-0 bg-black/40 backdrop-blur-lg z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#1db594] rounded-full flex items-center justify-center">
            <span className="text-black font-extrabold">S</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Saxophone</h1>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-bold text-[#b3b3b3]">
          <a href="#" className="hover:text-white transition">
            Premium
          </a>
          <a href="#" className="hover:text-white transition">
            Support
          </a>
          <a href="#" className="hover:text-white transition">
            Download
          </a>
        </div>

        <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
          Log In
        </button>
      </nav>

      <main className="p-8">
        <section className="flex flex-col lg:flex-row items-center justify-between gap-12 py-16 max-w-6xl mx-auto">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-6xl lg:text-8xl font-black mb-6 tracking-tighter">
              Listening is <br />
              <span className="text-[#1db594]">everything.</span>
            </h2>
            <p className="text-lg text-[#b3b3b3] mb-10 max-w-md mx-auto lg:mx-0">
              Millions of songs and podcasts. No credit card needed. Just jump
              right in.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-[#1db594] text-black font-bold px-10 py-4 rounded-full hover:scale-105 transition-all">
                GET SPOTIFY FREE
              </button>
              <button className="border border-white/40 font-bold px-10 py-4 rounded-full hover:border-white transition-all">
                VIEW PLANS
              </button>
            </div>
          </div>

          <div className="flex-1 relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-[#1db594] to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
            <div className="relative bg-[#181818] p-6 rounded-2xl border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=500&auto=format&fit=crop"
                alt="Album Art"
                className="rounded-lg mb-4 w-full aspect-square object-cover shadow-lg"
              />
              <h3 className="text-2xl font-bold mb-1">Modern Mastery</h3>
              <p className="text-[#B3B3B3] text-sm mb-4">By Gemini Artist</p>
              <div className="flex items-center gap-4">
                <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1DB594] w-1/3"></div>
                </div>
                <span className="text-xs text-[#B3B3B3]">1:04 / 3:30</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-10">Why go Premium?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#181818] p-8 rounded-xl border border-white/5 hover:bg-[#282828] transition-colors group">
              <input type="checkbox" id="feature1" className="peer hidden" />
              <div className="w-12 h-12 bg-[#1db594]/10 text-[#1db594] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                  />
                </svg>
              </div>

              <h4 className="text-xl font-bold mb-2">Ad-free music</h4>
              <p className="text-[#b3b3b3] mb-6">
                Enjoy uniterrupted music without the annoying commercials.
              </p>
              <label
                htmlFor="feature1"
                className="cursor-pointer text-xs font-bold text-[#1db594] uppercase tracking-widest peer-checked:text-white"
              >
                Click to "Lock" Selection
              </label>
              <div className="mt-4 w-4 h-4 rounded-full border-2 border-[#1db594] peer-checked:bg-[#1db594] transition-all"></div>
            </div>
            <div className="bg-[#181818] p-8 rounded-xl border border-white/5 hover:bg-[#282828] transition-colors">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-2">Download Songs</h4>
              <p className="text-[#b3b3b3]">
                Take your music anywhere, even without the internet.
              </p>
            </div>

            <div className="bg-[#181818] p-8 rounded-xl border border-white/5 hover:bg-[#282828] transition-colors">
              <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-2">High Quality Audio</h4>
              <p className="text-[#B3B3B3]">
                Hear every detail in your music with lossless streaming.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 w-full bg-[#121212] border-t border-white/10 px-4 py-3 z-50">
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
          
          <div className="flex items-center gap-4 w-[30%]">
            <img
              src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=100&auto=format&fit=crop"
              className="w-14 h-14 rounded-md shadow-lg"
              alt="Playing Now"
            />
            <div className="hidden sm:block">
              <h4 className="text-sm font-semibold hover:underline cursor-pointer">
                SaaS Mastery Anthem
              </h4>
              <p className="text-xs text-[#B3B3B3] hover:underline cursor-pointer">
                The Coding Artist
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center max-w-[40%] w-full gap-2">
            <div className="flex items-center gap-6">
              <button className="text-[#B3B3B3] hover:text-white transition">
                <Shuffle size={16} />
              </button>
              <button className="text-[#B3B3B3] hover:text-white transition">
                <SkipBack size={20} fill="currentColor" />
              </button>
              <button className="bg-white text-black p-2 rounded-full hover:scale-105 transition active:scale-95">
                <Play size={20} fill="black" />
              </button>
              <button className="text-[#B3B3B3] hover:text-white transition">
                <SkipForward size={20} fill="currentColor" />
              </button>
              <button className="text-[#B3B3B3] hover:text-white transition">
                <Repeat size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 w-full text-[10px] text-[#B3B3B3]">
              <span>1:23</span>
              <div className="group h-1 flex-1 bg-white/20 rounded-full relative cursor-pointer">
                <div className="absolute h-full bg-[#1db594] w-[40%] group-hover:bg-[#1ed760] rounded-full"></div>
                <div className="absolute h-3 w-3 bg-white rounded-full -top-1 left-[40%] hidden group-hover:block shadow-md"></div>
              </div>
              <span>3:45</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 w-[30%] text-[#B3B3B3]">
            <Volume2 size={20} />
            <div className="w-24 h-1 bg-white/20 rounded-full">
              <div className="h-full bg-white w-2/3 rounded-full hover:bg-[#1db594]"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
