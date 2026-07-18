const DemoVideos = () => {

  const videos = [
    {
      title: "School ERP Pro",
      description:
        "Complete School Management System with Students, Teachers, Attendance, Fees, Reports and Multi School Support."
    },
    {
      title: "Gym ERP",
      description:
        "Complete Gym Management Software with Members, Trainers, Attendance, Payments and Reports."
    },
    {
      title: "Business Website & Custom Software",
      description:
        "Modern websites and custom software solutions according to client requirements."
    }
  ];


  return (
    <section
      id="projects"
      className="py-24 bg-slate-900"
    >

      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-16">

          <span className="text-blue-400 font-semibold">
            Project Demos
          </span>


          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Explore Our Software Projects
          </h2>


          <p className="mt-5 text-gray-300 text-lg">
            Real world software solutions built by iEye Agency.
          </p>

        </div>



        <div className="grid lg:grid-cols-3 gap-8">


          {videos.map((video, index) => (

            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden hover:scale-[1.02] transition"
            >


              {/* Video Placeholder */}

              <div className="h-52 bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">

                <div className="w-16 h-16 rounded-full bg-white text-blue-600 flex items-center justify-center text-2xl">

                  ▶

                </div>

              </div>



              <div className="p-7 text-white">


                <h3 className="text-2xl font-bold">

                  {video.title}

                </h3>



                <p className="mt-4 text-gray-300 leading-7">

                  {video.description}

                </p>



                <button className="mt-6 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition">

                  Watch Demo

                </button>


              </div>


            </div>

          ))}


        </div>


      </div>


    </section>
  );
};


export default DemoVideos;