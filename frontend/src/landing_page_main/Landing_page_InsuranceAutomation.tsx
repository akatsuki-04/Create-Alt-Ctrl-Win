import { useEffect } from "react";
import FeatureCard from "./Landing_page_InsuranceAutomation_FeatureCard";

function Landing_page_InsuranceAutomation() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);

          setTimeout(() => {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
            observer.unobserve(entry.target);
          }, delay);
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((it) => obs.observe(it));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section className="w-full bg-gradient-to-br from-white to-slate-50 py-20 px-6 md:px-12">
        {/* Heading */}
        <div className="max-w-4xl mb-10 reveal opacity-0 translate-y-10 transition-all duration-700" data-delay="0">
          <h3 className="text-indigo-600 font-semibold">MedClaimAI Insurance Automation</h3>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
            Insurance claim processing that takes minutes, not hours
          </h1>

          <p className="text-slate-600 max-w-2xl">
            Convert manual claim paperwork into a unified AI-driven pipeline—
            from card scan to approval, with far fewer rejections.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
          {/* LEFT SIDE — PIPELINE CARD */}
          <div
            className="bg-white shadow-lg rounded-2xl p-6 md:p-8 border border-slate-100 reveal opacity-0 translate-y-10 transition-all duration-700"
            data-delay="150"
          >
            <h2 className="font-semibold text-slate-800 mb-4">End-to-end AI claim pipeline</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* STEP 1 */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 reveal opacity-0 translate-y-10 transition-all duration-700" data-delay="200">
                <p className="text-slate-400 text-sm mb-1">1 · Upload insurance card</p>
                <p className="font-semibold mb-1">Binary → OCR → LLM</p>
                <p className="text-slate-500 text-sm">Smart extraction of policy, TPA, coverage.</p>
              </div>

              {/* STEP 2 */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 reveal opacity-0 translate-y-10 transition-all duration-700" data-delay="250">
                <p className="text-slate-400 text-sm mb-1">2 · Auto-filled claim form</p>
                <p className="font-semibold mb-1">ICD/CPT mapped</p>
                <p className="text-slate-500 text-sm">Codes aligned to clinical notes & triage.</p>
              </div>

              {/* STEP 3 */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 reveal opacity-0 translate-y-10 transition-all duration-700" data-delay="300">
                <p className="text-slate-400 text-sm mb-1">3 · Approval status</p>
                <p className="font-semibold mb-1">Real-time eligibility</p>
                <p className="text-slate-500 text-sm">TPA portal updates in one place.</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="text-center text-slate-400 my-4 text-xl">→</div>

            {/* Approval Block */}
            <div className="bg-emerald-600 text-white rounded-xl px-6 py-3 flex justify-between items-center reveal opacity-0 translate-y-10 transition-all duration-700" data-delay="350">
              <span className="font-medium">Unified TPA integration</span>
              <span className="text-sm opacity-90">Pre-approved · 11 mins</span>
            </div>

            <p className="text-slate-500 mt-2 text-sm reveal opacity-0 translate-y-10 transition-all duration-700" data-delay="400">
              Multiple TPAs — single workflow for your billing team.
            </p>
          </div>

          {/* RIGHT SIDE — FEATURES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "AI medical coding (ICD / CPT)", text: "Model-assisted coding mapped to complaints, diagnosis & procedures from triage and EMR.", delay: 450 },
              { title: "Real-time eligibility check", text: "Instant policy validation with coverage, co-pay and exclusions summarized for front desk.", delay: 500 },
              { title: "Auto-generated claim documents", text: "Pre-populated forms, discharge summaries and cost estimates ready for review, not rework.", delay: 550 },
              { title: "Fraud & rejection prediction", text: "Flags documentation gaps and likely rejection reasons before submission.", delay: 600 },
              { title: "Unified TPA pipeline", text: "Central console across insurers & TPAs with status, SLAs and escalation paths.", delay: 650 },
              { title: "Audit-ready logs", text: "Every change tracked with timestamps and user actions for compliance.", delay: 700 },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="reveal opacity-0 translate-y-10 transition-all duration-700"
                  data-delay={item.delay}
                >
                  <FeatureCard title={item.title} text={item.text} />
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Landing_page_InsuranceAutomation;
