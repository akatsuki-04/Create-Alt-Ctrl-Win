import { useEffect } from "react";
import {
  ScanText,
  FileText,
  BrainCircuit,
  Radio,
  ShieldCheck,
  Monitor,
} from "lucide-react";
import { getDefaultClassNames } from "react-day-picker";

function AITechnologySection() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("opacity-100", "translate-y-0");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((it) => obs.observe(it));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="w-full bg-gradient-to-b from-white to-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <p className="text-blue-600 font-medium reveal opacity-0 translate-y-10 transition-all duration-700">
          AI Technology
        </p>

        <h2 className="text-4xl font-semibold mt-2 reveal opacity-0 translate-y-10 transition-all duration-700">
          Built with advanced AI & automation
        </h2>

        <p className="text-gray-500 mt-4 max-w-3xl leading-relaxed reveal opacity-0 translate-y-10 transition-all duration-700">
          A secure AI engine that connects OCR, NLP, predictive models and
          healthcare standards like FHIR/HL7.
        </p>

        {/* CARD CONTAINER */}
        <div className="mt-10 bg-white/60 rounded-3xl shadow-[0_8px_40px_rgba(100,116,139,0.15)] p-6 lg:p-10 reveal opacity-0 translate-y-10 transition-all duration-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* LEFT DARK CARD */}
            <div className="bg-[#0F1B26] rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between reveal opacity-0 translate-y-10 transition-all duration-700">
              {/* Subheading */}
              <p className="text-slate-200 text-sm mb-6">
                MedClaimAI × TriageOne · AI engine
              </p>

              {/* Gradient orb */}
              <div className="absolute top-28 left-16 w-64 h-64 bg-green-400/30 rounded-full blur-3xl"></div>
              <div className="absolute top-40 left-32 w-44 h-44 bg-green-500/40 rounded-full blur-2xl"></div>

              {/* Pill */}
              <div className="flex gap-2 flex-wrap mb-8">
                {["OCR", "NLP", "Predictive", "FHIR/HL7"].map((pill) => (
                  <span
                    key={pill}
                    className="bg-[#1A2732] border border-[#243545] text-slate-200 text-xs px-4 py-1 rounded-full"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* Text */}
              <div className="relative z-10 mt-6">
                <h3 className="text-white text-xl font-semibold">
                  Real-time clinical reasoning layer
                </h3>
                <p className="text-slate-300 mt-3 leading-relaxed text-sm">
                  Continuously ingests vitals, notes, documents and insurance
                  data to drive triage, coding and approvals in a single engine.
                </p>
              </div>

              {/* Bottom Pills */}
              <div className="flex gap-4 flex-wrap mt-10 relative z-10">
                {[
                  { label: "Vitals & triage scores", dot: "bg-green-500" },
                  { label: "Clinical text & notes", dot: "bg-blue-500" },
                  { label: "Insurance & TPA rules", dot: "bg-yellow-400" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 bg-[#16232E] border border-[#22323E] px-4 py-2 rounded-full"
                  >
                    <span className={`w-3 h-3 rounded-full ${item.dot}`}></span>
                    <p className="text-slate-200 text-sm">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Bottom text */}
              <p className="text-slate-400 text-xs mt-6">
                All signals normalized to FHIR/HL7 and mapped to ICD / CPT in
                milliseconds.
              </p>

              {/* Latency tag */}
              <div className="mt-4">
                <span className="bg-green-900/30 text-green-400 px-4 py-1 rounded-full text-xs">
                  Latency &lt; 800 ms
                </span>
              </div>
            </div>

            {/* RIGHT FEATURES SIDE */}
            <div className="flex flex-col justify-between gap-8">
              {/* GRID OF FEATURE CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: <ScanText className="w-6 h-6 text-teal-600" />,
                    title: "OCR for documents & cards",
                    text: "High-accuracy extraction from IDs, insurance cards, lab reports and discharge summaries.",
                    delayClass: "delay-150",
                  },
                  {
                    icon: <FileText className="w-6 h-6 text-teal-600" />,
                    title: "NLP / LLM for clinical text",
                    text: "Understands free-text notes, diagnoses and procedures to structure data automatically.",
                    delayClass: "delay-300",
                  },
                  {
                    icon: <BrainCircuit className="w-6 h-6 text-teal-600" />,
                    title: "Predictive models",
                    text: "Trained on historical cases to predict risk, rejection odds and resource needs.",
                    delayClass: "delay-450",
                  },
                  {
                    icon: <Radio className="w-6 h-6 text-teal-600" />,
                    title: "FHIR / HL7 integration",
                    text: "Connects with HIS, EMR and PACS using healthcare-native standards.",
                    delayClass: "delay-600",
                  },
                  {
                    icon: <Monitor className="w-6 h-6 text-teal-600" />,
                    title: "Real-time monitoring",
                    text: "Continuous monitoring engine with audit trails and observability.",
                    delayClass: "delay-750",
                  },
                  {
                    icon: <ShieldCheck className="w-6 h-6 text-teal-600" />,
                    title: "Security by design",
                    text: "Role-based access, encryption and region-aware deployment options.",
                    delayClass: "delay-900",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`bg-white rounded-xl p-5 shadow-sm border border-slate-100 reveal opacity-0 translate-y-10 transition-all duration-700 ${item.delayClass}`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <h4 className="text-gray-800 font-semibold">{item.title}</h4>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mt-2">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom Grid Info */}
              <div className="grid grid-cols-2 gap-6 mt-4">
                <div>
                  <p className="text-slate-400 text-sm">Deployment</p>
                  <p className="text-blue-600 font-medium text-sm mt-1">
                    Cloud or on-prem
                  </p>

                  <p className="text-slate-400 text-sm mt-4">Monitoring</p>
                  <p className="text-blue-600 font-medium text-sm mt-1">
                    24/7 observability
                  </p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Compliance</p>
                  <p className="text-blue-600 font-medium text-sm mt-1">
                    HIPAA-ready
                  </p>

                  <p className="text-slate-400 text-sm mt-4">Extensibility</p>
                  <p className="text-blue-600 font-medium text-sm mt-1">
                    API-first
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </section>
  );
}

export default AITechnologySection;
