import dashboardImage from "../assets/images/school-erp-dashboard.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 overflow-hidden bg-gradient-to-br from-black via-slate-900 to-blue-950"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div
          className="text-white space-y-6"
          style={{
            paddingLeft: "90px",
          }}
        >
          {/* Badge */}
          <span className="inline-flex bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full text-sm text-blue-300">
            🚀 Premium Software Development Agency
          </span>

          {/* Main Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            We Build{" "}
            <span className="text-blue-400">Powerful Software</span>{" "}
            Solutions For Modern Businesses
          </h1>

          {/* Paragraph */}
          <p className="text-base text-gray-300 leading-8 max-w-lg">
            iEye Agency creates ERP Systems, SaaS Applications,
            Business Websites and Custom Software that help companies
            grow faster worldwide.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 pt-6">
            <button className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-full font-semibold shadow-xl transition-all hover:scale-105">
              🚀 Book Free Demo
            </button>

            <button className="border border-white/40 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-all hover:scale-105">
              ▶ Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-10 text-sm text-gray-300 pt-8">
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
        <div className="flex justify-center lg:justify-end relative">
          <div className="w-full max-w-lg lg:max-w-xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-4 shadow-2xl">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>

            <img
              src={dashboardImage}
              alt="School ERP Dashboard"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold text-white mb-3">
            Technologies We Use
          </h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {[
            "Next.js",
            "NestJS",
            "React",
            "Node.js",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "Docker",
            "Nginx",
            "PostgreSQL",
            "SQLite",
            "Redis",
            "JWT",
            "REST API",
            "Git",
            "GitHub",
            "Vercel",
            "Linux",
            "AWS",
          ].map((tech) => (
            <div
              key={tech}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 hover:border-blue-400 rounded-2xl py-4 text-center text-sm text-white transition hover:scale-105"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;