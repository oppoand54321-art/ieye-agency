const Footer = () => {

  return (
    <footer className="bg-black text-white py-12">


      <div className="max-w-7xl mx-auto px-6">


        <div className="grid md:grid-cols-3 gap-10">


          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold">
              iEye Agency
            </h2>


            <p className="mt-4 text-gray-400 leading-7">

              Premium software development agency building
              ERP systems, SaaS applications and modern
              digital solutions worldwide.

            </p>


          </div>



          {/* Links */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>


            <ul className="space-y-3 text-gray-400">

              <li>
                Home
              </li>

              <li>
                About
              </li>

              <li>
                Services
              </li>

              <li>
                Projects
              </li>

              <li>
                Contact
              </li>

            </ul>


          </div>




          {/* Services */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Our Solutions
            </h3>


            <ul className="space-y-3 text-gray-400">

              <li>
                ERP Solutions
              </li>

              <li>
                CRM & Buisness Automation
              </li>

              <li>
                Custom Software
              </li>

              <li>
                SaaS Development
              </li>

              <li>
                Business Websites
              </li>


            </ul>


          </div>



        </div>



        <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-400">


          © {new Date().getFullYear()} iEye Agency. All Rights Reserved.


        </div>



      </div>


    </footer>
  );
};


export default Footer;