function ImpactSection() {
  const metrics = [
    {
      stat: "60%",
      title: "Faster claim approvals",
      desc: "Average reduction in time from submission to decision.",
    },
    {
      stat: "40%",
      title: "Fewer rejections",
      desc: "Better documentation and coding at first pass.",
    },
    {
      stat: "24/7",
      title: "Automated triage coverage",
      desc: "AI never sleeps—consistent risk scoring all day.",
    },
    {
      stat: "50%",
      title: "Reduced staff workload",
      desc: "Less typing, chasing TPAs, and manual status checks.",
    },
  ];

  return (
    <section className="w-full py-20 px-6 md:px-12 bg-gradient-to-br from-white to-slate-50">
      {/* Header */}
      <h3 className="text-blue-600 font-medium mb-2">Impact</h3>

      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
        Measurable outcomes from day one
      </h1>

      <p className="text-slate-500 max-w-3xl mb-12">
        Hospitals using MedClaimAI × TriageOne see faster claims, safer triage,
        and less operational friction.
      </p>

      {/* Card container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((item, idx) => {
          const percent =
            item.stat !== "24/7" ? parseInt(item.stat.replace("%", "")) : 0;

          return (
            <div
              key={idx}
              className="bg-blue-50/50 p-8 rounded-3xl border border-blue-100 shadow-sm"
            >
              <h2 className="text-4xl font-bold text-blue-600 mb-3">{item.stat}</h2>

              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>

              <p className="text-slate-500 text-sm leading-relaxed mb-4">{item.desc}</p>

              {/* Percentage bar */}
              {item.stat !== "24/7" && (
                <div className="w-full bg-blue-100 rounded-full h-3">
                  <div
                    className={`bg-blue-600 h-3 rounded-full transition-all duration-1500 ease-out`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ImpactSection;
