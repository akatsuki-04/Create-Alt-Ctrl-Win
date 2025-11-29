function Landing_hero_page() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center px-6 py-16">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* LEFT SECTION */}
        <div className="space-y-6">
          <span className="px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium">
            Unified AI for emergency triage & insurance automation
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            AI-Powered Medical Triage & <br /> Insurance Automation
          </h1>

          <p className="text-lg text-gray-500 max-w-xl">
            Fast, transparent, and automated care—from emergency triage at the
            door to cashless claim approval at discharge.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition flex items-center gap-2">
              ▶️ Try demo
            </button>
            <button className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition flex items-center gap-2">
              🏥 Request hospital integration
            </button>
          </div>

          {/* Icons Row */}
          <div className="flex items-center gap-8 pt-4">
            <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
              <span>🛡</span> HIPAA-ready architecture
            </div>
            <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
              <span>⚙️</span> Built for OPD, IPD & ER workflows
            </div>
          </div>
        </div>

        {/* RIGHT SECTION — LIVE CONSOLE */}
        <div className="bg-[#0F1B2D] text-gray-200 rounded-3xl p-6 shadow-xl w-full max-w-lg mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center text-sm text-gray-400">
            <span>CityCare Hospital · Live console</span>
            <span className="text-gray-500">Updated 2 sec ago</span>
          </div>

          {/* Tabs */}
          <div className="flex gap-3 mt-4">
            <button className="px-4 py-1.5 rounded-full bg-white/10 text-white text-sm">
              Doctor dashboard
            </button>
            <button className="px-4 py-1.5 rounded-full bg-white/5 text-gray-400 text-sm hover:text-white">
              Claim builder
            </button>
            <button className="px-4 py-1.5 rounded-full bg-white/5 text-gray-400 text-sm hover:text-white">
              Triage prediction
            </button>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 gap-4 mt-6">
            {/* LEFT CARD — VITALS */}
            <div className="bg-white/5 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <span>📈</span> Real-time vitals · ER Bay 3
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-gray-400 text-xs">Heart rate</p>
                  <p className="text-lg font-semibold">128 bpm</p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs">SpO₂</p>
                  <p className="text-lg font-semibold">89%</p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs">BP</p>
                  <p className="text-lg font-semibold">92/60</p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs">Resp. rate</p>
                  <p className="text-lg font-semibold">26/min</p>
                </div>
              </div>

              {/* Alert */}
              <div className="mt-4 w-full px-4 py-2 bg-red-900/60 border border-red-700 rounded-xl text-red-200 text-sm">
                ⚠ High-risk: suspected cardiac event
              </div>

              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                AI suggests immediate cardiology consult and ECG · sends alerts
                to on-duty team.
              </p>
            </div>

            {/* RIGHT CARD — CLAIM PREVIEW */}
            <div className="bg-white/5 rounded-2xl p-5">
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <span>🔄</span> Queue & claim preview
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">ER Priority</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-red-800/40 text-red-300">
                    High · 3 patients
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">OPD Priority</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-yellow-700/40 text-yellow-300">
                    Medium · 8 patients
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Insurance status</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-green-700/40 text-green-300">
                    Pre-approved · 2 cases
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                MedClaimAI pre-fills claim forms from ID cards & notes while
                TriageOne keeps risk scores live.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing_hero_page;
