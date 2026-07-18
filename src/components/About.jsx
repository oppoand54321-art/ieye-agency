const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-white"
    >

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">


        {/* Left */}

        <div>

          <span className="text-blue-600 font-semibold">
            About iEye Agency
          </span>


          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">

            We Create Digital Solutions
            That Help Businesses Grow

          </h2>


          <p className="mt-6 text-lg text-gray-600 leading-8">

            iEye Agency is a premium software development company
            focused on building modern ERP systems, SaaS applications,
            business websites and custom software solutions for
            companies worldwide.

          </p>


          <p className="mt-5 text-lg text-gray-600 leading-8">

            Our mission is to transform ideas into powerful,
            secure and scalable digital products with modern
            technology and beautiful user experiences.

          </p>


        </div>



        {/* Right Cards */}


        <div className="grid grid-cols-2 gap-5">


          <div className="bg-blue-50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

            <h3 className="text-3xl font-bold text-blue-600">
              ERP
            </h3>

            <p className="mt-3 text-gray-600">
              School, Gym and Business Management Systems
            </p>

          </div>



          <div className="bg-slate-50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

            <h3 className="text-3xl font-bold text-gray-900">
              SaaS
            </h3>

            <p className="mt-3 text-gray-600">
              Cloud based software solutions
            </p>

          </div>



          <div className="bg-cyan-50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

            <h3 className="text-3xl font-bold text-cyan-600">
              UI/UX
            </h3>

            <p className="mt-3 text-gray-600">
              Modern premium interface designs
            </p>

          </div>



          <div className="bg-purple-50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition">

            <h3 className="text-3xl font-bold text-purple-600">
              Support
            </h3>

            <p className="mt-3 text-gray-600">
              Long term technical partnership
            </p>

          </div>


        </div>


      </div>


    </section>
  );
};


export default About;