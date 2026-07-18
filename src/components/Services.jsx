const Services = () => {

  const services = [
    {
      title: "Custom ERP Development",
      description:
        "Powerful ERP systems designed for schools, gyms and businesses."
    },
    {
      title: "School ERP Solutions",
      description:
        "Complete school management software with students, teachers, fees and reports."
    },
    {
      title: "Gym Management Software",
      description:
        "Modern gym ERP for members, trainers, attendance and payments."
    },
    {
      title: "Business Websites",
      description:
        "Professional responsive websites that represent your brand worldwide."
    },
    {
      title: "SaaS Development",
      description:
        "Cloud based scalable software platforms for growing businesses."
    },
    {
      title: "Dashboard Design",
      description:
        "Beautiful modern dashboards with excellent user experience."
    },
    {
      title: "API Integration",
      description:
        "Secure API connections between your applications and services."
    },
    {
      title: "Database Development",
      description:
        "Reliable database architecture for fast and secure applications."
    }
  ];


  return (
    <section
      id="services"
      className="py-24 bg-slate-50"
    >

      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-16">

          <span className="text-blue-600 font-semibold">
            Our Services
          </span>


          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Software Solutions We Build
          </h2>


          <p className="mt-5 text-gray-600 text-lg">
            Helping businesses transform ideas into powerful digital products.
          </p>

        </div>



        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition border border-gray-100"
            >

              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">

                {index + 1}

              </div>


              <h3 className="mt-5 text-xl font-bold text-gray-900">

                {service.title}

              </h3>


              <p className="mt-3 text-gray-600 leading-7">

                {service.description}

              </p>


            </div>

          ))}


        </div>


      </div>


    </section>
  );
};


export default Services;