import dashboardImage from "../assets/images/school-erp-dashboard.png";

const Hero = () => {
  return (
    <section
  id="home"
  className="relative min-h-screen pt-24 overflow-hidden bg-gradient-to-br from-black via-slate-900 to-blue-950 flex items-center"
>

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/30 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-10 right-20 w-80 h-80 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}

        <div className="text-white">

          <span className="inline-flex bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full text-sm text-blue-300 mb-6">
            🚀 Premium Software Development Agency
          </span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">

            We Build
            <span className="text-blue-400"> Powerful Software </span>
            Solutions For Modern Businesses

          </h1>

          <p className="mt-8 ml-4 md:ml-6 text-lg md:text-xl text-gray-300 leading-8 max-w-xl">

            iEye Agency creates ERP Systems, SaaS Applications,
            Business Websites and Custom Software that help companies
            grow faster worldwide.

          </p>

          <div className="flex gap-5 mt-10 flex-wrap">

            <button className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-full font-semibold shadow-xl transition">
              🚀 Book Free Demo
            </button>

            <button className="border border-white/40 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition">
              ▶ Watch Demo
            </button>

          </div>

          <div className="flex gap-8 mt-12 text-sm text-gray-300">

            <div>
              <h3 className="text-2xl font-bold text-white">50+</h3>
              Projects
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">10+</h3>
              Software Solutions
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">24/7</h3>
              Support
            </div>

          </div>

        </div>

        {/* Dashboard Mockup */}

        <div className="flex justify-center relative">

          <div className="absolute -top-8 -right-5 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl px-5 py-3 text-white shadow-xl">
            <p className="text-sm">🚀 SaaS Ready</p>
            <p className="font-bold">Modern ERP System</p>
          </div>

          <div className="w-full max-w-2xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-4 shadow-2xl hover:scale-[1.02] transition duration-500">

            <div className="flex gap-2 mb-4">

              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>

            </div>

            <img
              src={dashboardImage}
              alt="School ERP Dashboard"
              className="rounded-2xl shadow-2xl w-full object-cover scale-110"
            />

          </div>

          <div className="absolute -bottom-6 -left-5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 text-white shadow-xl">

            <p className="text-sm text-gray-300">
              Trusted Solution
            </p>

            <p className="font-bold">
              ERP • SaaS • Websites
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;