import {
  FiArrowRight,
  FiUsers,
  FiActivity,
  FiGrid,
  FiFileText,
  FiCheckCircle,
  FiLogOut,
} from "react-icons/fi";

function WorkflowSection() {
  const steps = [
    {
      title: "Patient",
      icon: <FiUsers size={40} />,
      desc: "Arrives at ER / OPD with ID and complaints.",
    },
    {
      title: "AI triage",
      icon: <FiActivity size={40} />,
      desc: "Vitals + symptoms scored\nand prioritized.",
    },
    {
      title: "Doctor dashboard",
      icon: <FiGrid size={40} />,
      desc: "Risk, notes & suggested\norders in one view.",
    },
    {
      title: "AI claim builder",
      icon: <FiFileText size={40} />,
      desc: "Auto-coded, pre-filled\nclaim drafts.",
    },
    {
      title: "TPA approval",
      icon: <FiCheckCircle size={40} />,
      desc: "Status tracked &\nescalations managed.",
    },
    {
      title: "Discharge",
      icon: <FiLogOut size={40} />,
      desc: "Transparent bills ·\nfaster discharge.",
    },
  ];

  return (
    <section className="w-full py-20 px-6 md:px-12 bg-gradient-to-br from-white to-slate-50">
      {/* HEADER */}
      <h3 className="text-indigo-600 font-medium mb-2">Workflow</h3>

      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
        How the system works
      </h1>

      <p className="text-slate-500 max-w-3xl mb-12">
        A single, continuous flow from patient arrival to discharge—no
        disjointed systems or duplicate data entry.
      </p>

{/* MAIN CARD */}
<div className="bg-white border border-slate-100 rounded-3xl shadow-sm p-5 bg-clip-content">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 items-start">
    {steps.map((step, idx) => (
      <div key={idx} className="flex flex-col items-start min-w-0 relative">
        {/* ICON */}
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-teal-500 text-white flex-shrink-0">
          {step.icon}
        </div>

        {/* TEXT */}
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900">{step.title}</h3>

          <p className="text-slate-500 text-sm whitespace-pre-line leading-relaxed">
            {step.desc}
          </p>
        </div>

        {/* ARROW (except last) */}
        {idx !== steps.length - 1 && (
          <div className="hidden lg:block absolute top-1/2 -right-6 -translate-y-1/2">
            <FiArrowRight className="text-slate-300" size={22} />
          </div>
        )}
      </div>
    ))}

        </div>
      </div>
    </section>
  );
}
export default WorkflowSection;
