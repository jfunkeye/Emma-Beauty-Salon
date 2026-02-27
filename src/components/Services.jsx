export default function Services() {
  const services = [
    {
      title: "Hair Styling",
      description: "Cuts, styling, revamping, closures, weavon installations.",
    },
    {
      title: "Nails & Beauty",
      description: "Manicure, pedicure, gel polish, acrylic & premium nail art.",
    },
    {
      title: "Tinting & Treatments",
      description: "Relaxers, keratin therapy, deep conditioning & custom colors.",
    },
    {
      title: "Apprenticeship",
      description: "Join our professional training program and learn luxury beauty skills from experts.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h3 className="font-display text-5xl md:text-6xl mb-4 text-brand">
            Our Services
          </h3>
          <p className="text-gray-500 text-lg md:text-xl">
            Luxury treatments & training programs tailored to perfection
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-10">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white p-10 rounded-3xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-2 duration-300 flex flex-col justify-between"
            >
              <h4 className="text-2xl font-semibold mb-4 text-dark">
                {service.title}
              </h4>
              <p className="text-gray-600 flex-1">{service.description}</p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}