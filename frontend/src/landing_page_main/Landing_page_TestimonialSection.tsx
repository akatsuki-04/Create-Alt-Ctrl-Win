

function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Discharge used to be the biggest bottleneck. With MedClaimAI our claims get pre-approved while the patient is still in the ward.",
      name: "Dr. Aisha Verma",
      title: "Head of Medicine, 200-bed hospital",
      img: "/images/aisha.png", // replace with your image path
    },
    {
      quote:
        "Our triage nurses have a safety net. High-risk cases are flagged early, and documentation is consistent across shifts.",
      name: "Nurse Supervisor",
      title: "Emergency department, metro hospital",
      img: "/images/nurse.png",
    },
    {
      quote:
        "Patients see faster responses from insurers and far fewer surprises in their bills. That alone has boosted satisfaction scores.",
      name: "Operations Lead",
      title: "Multi-location hospital group",
      img: "/images/operations.png",
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white to-slate-50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <p className="text-blue-600 font-medium">Testimonials</p>

        <h2 className="text-4xl font-semibold mt-2">
          Trusted by clinicians and operations teams
        </h2>

        <p className="text-gray-500 mt-4 max-w-3xl leading-relaxed">
          Designed with doctors, nurses, and billing leaders to fit the
          realities of busy hospitals.
        </p>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 mt-16">
          {testimonials.map((item, index) => (
            <div key={index} className="pr-6">
              <p className="text-gray-700 text-lg leading-relaxed">
                “{item.quote}”
              </p>

              <div className="flex items-center gap-3 mt-6">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-gray-500 text-sm">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default TestimonialsSection;