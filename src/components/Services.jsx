const Services = () => {

  const services = [
    {
      title: "Custom ERP Development",
      description:
        "Enterprise-grade ERP solutions for businesses, organizations and industries."
    },
    {
      title: "CRM & Business Automation",
      description:
        "Customer relationship management, lead tracking and workflow automation systems."
    },
    {
      title: "POS & Billing Systems",
      description:
        "Modern POS software with billing, inventory, invoicing and sales management."
    },
    {
      title: "Business Websites",
      description:
        "Professional corporate websites, portfolios and company profiles with responsive design."
    },
    {
      title: "SaaS Development",
      description:
        "Scalable cloud-based SaaS applications built for startups and enterprises."
    },
    {
      title: "Dashboard Design",
      description:
        "Modern admin dashboards with analytics, reports and intuitive user experience."
    },
    {
      title: "Mobile App Development",
      description:
        "Android and cross-platform mobile applications with powerful backend integration."
    },
    {
      title: "API Integration",
      description:
        "REST APIs, third-party integrations, payment gateways and cloud services."
    },
    {
      title: "Database Development",
      description:
        "High-performance database architecture using PostgreSQL, MySQL, MongoDB and SQLite."
    },
    {
      title: "E-Commerce Solutions",
      description:
        "Complete online stores with secure payments, inventory and order management."
    },
    {
      title: "HR & Payroll Systems",
      description:
        "Employee management, attendance, payroll processing and HR automation."
    },
    {
      title: "AI & Custom Software",
      description:
        "AI-powered applications, automation tools and tailor-made software for every business."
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
            We design, develop and deploy powerful software solutions for startups, businesses and enterprises worldwide.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 hover:-translate-y-2"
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