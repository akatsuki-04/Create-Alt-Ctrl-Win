import { Mail, Phone, Linkedin } from "lucide-react";

function ContactSection() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-white to-slate-50 px-6">
      <div className="max-w-7xl mx-auto bg-white/70 rounded-3xl shadow-xl shadow-slate-200/50 p-10 md:p-16 border border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* LEFT SIDE */}
          <div>
            <p className="text-blue-600 font-medium">Contact</p>

            <h2 className="text-4xl font-semibold mt-2">
              See MedClaimAI × TriageOne in your hospital
            </h2>

            <p className="text-gray-500 mt-4 leading-relaxed max-w-xl">
              Share a few details and our team will prepare a workflow-mapped
              demo for your environment.
            </p>

            {/* CONTACT INFO */}
            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="w-5 h-5 text-blue-500" />
                <span>hello@medclaimai-triageone.com</span>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="w-5 h-5 text-blue-500" />
                <span>+91-00000-00000</span>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <Linkedin className="w-5 h-5 text-blue-500" />
                <span>LinkedIn · MedClaimAI × TriageOne</span>
              </div>
            </div>
          </div>

          {/* RIGHT FORM SIDE */}
          <div>
            <div className="bg-white/60 backdrop-blur-md border border-slate-100 rounded-3xl p-10 shadow-lg shadow-slate-200/40">
              <form className="space-y-6">
                <input
                  type="text"
                  placeholder="Hospital name"
                  className="w-full px-5 py-4 rounded-xl bg-slate-100/50 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                  type="text"
                  placeholder="City & bed strength"
                  className="w-full px-5 py-4 rounded-xl bg-slate-100/50 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                  type="email"
                  placeholder="Primary contact email"
                  className="w-full px-5 py-4 rounded-xl bg-slate-100/50 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                  type="text"
                  placeholder="What are you solving for? (ER triage, claims, or both)"
                  className="w-full px-5 py-4 rounded-xl bg-slate-100/50 placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition"
                >
                  Registration
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center py-6">
        <p className="text-center text-sm md:text-base text-slate-400 tracking-wide">
          MedClaimAI × TriageOne · AI-powered triage & claims automation for
          modern hospitals.
        </p>
      </div>
    </section>
  );
}
export default ContactSection;
