const Contact = () => {

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-blue-950 via-slate-900 to-black"
    >

      <div className="max-w-7xl mx-auto px-6">


        <div className="grid lg:grid-cols-2 gap-12 items-center">


          {/* Left */}

          <div className="text-white">


            <span className="text-blue-400 font-semibold">
              Contact iEye Agency
            </span>


            <h2 className="mt-5 text-4xl md:text-5xl font-bold leading-tight">

              Let's Build Your Next
              Software Project Together

            </h2>


            <p className="mt-6 text-gray-300 text-lg leading-8">

              Have an idea? Our team can transform your vision
              into a powerful digital solution.

            </p>



            <div className="mt-8 space-y-4">


              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 hover:bg-white/20 transition"
              >

                📱 WhatsApp
                <br />

                <span className="text-gray-300">
                  Contact us for free consultation
                </span>

              </a>



              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5">

                ✉ Email
                <br />

                <span className="text-gray-300">
                  Business inquiries welcome
                </span>

              </div>


            </div>


          </div>




          {/* Form */}


          <div className="bg-white rounded-3xl p-8 shadow-2xl">


            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Get Free Demo
            </h3>


            <div className="space-y-5">


              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-5 py-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
              />


              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-5 py-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
              />


              <input
                type="text"
                placeholder="Phone Number"
                className="w-full px-5 py-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
              />


              <textarea
                placeholder="Tell us about your project"
                rows="4"
                className="w-full px-5 py-4 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>



              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition">

                Send Message

              </button>


            </div>


          </div>


        </div>


      </div>


    </section>
  );
};


export default Contact;