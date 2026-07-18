const WhyChooseUs = () => {

  const reasons = [
    {
      title: "Fast Delivery",
      description:
        "We build and deliver modern software solutions with efficient development process."
    },
    {
      title: "Modern UI/UX",
      description:
        "Premium designs with clean interfaces and excellent user experience."
    },
    {
      title: "Secure Development",
      description:
        "Security focused architecture with reliable and scalable technology."
    },
    {
      title: "Long Term Support",
      description:
        "Continuous technical support and improvements for your software."
    }
  ];


  return (
    <section
      id="why-us"
      className="py-24 bg-white"
    >

      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-16">

          <span className="text-blue-600 font-semibold">
            Why Choose Us
          </span>


          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Building Software That Makes Difference
          </h2>


          <p className="mt-5 text-gray-600 text-lg">
            Quality, innovation and technology combined for your business growth.
          </p>

        </div>



        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


          {reasons.map((item, index) => (

            <div
              key={index}
              className="rounded-3xl bg-slate-50 p-8 hover:bg-blue-50 transition shadow-sm hover:shadow-xl"
            >


              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">

                ✓

              </div>



              <h3 className="mt-6 text-xl font-bold text-gray-900">

                {item.title}

              </h3>



              <p className="mt-3 text-gray-600 leading-7">

                {item.description}

              </p>


            </div>

          ))}


        </div>


      </div>


    </section>
  );
};


export default WhyChooseUs;