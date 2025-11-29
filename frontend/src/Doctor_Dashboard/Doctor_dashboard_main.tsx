
function DoctorDashboardMain() {
  return (
    <div className="min-h-screen w-full bg-[#f5f9ff] p-6 flex gap-6">
      {/* LEFT PANEL – QUICK ACTIONS */}
      <div className="w-1/4 bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-6">
        <h2 className="text-lg font-semibold">Quick actions</h2>
        <p className="text-sm text-gray-500 -mt-3">
          For today's visit and claim
        </p>

        {/* Buttons */}
        <button className="flex items-center gap-3 w-full p-4 rounded-xl bg-blue-600 text-white font-medium">
          <span className="text-lg">📄</span> Insurance AI
        </button>

        <button className="flex items-center gap-3 w-full p-4 rounded-xl bg-gray-100 text-gray-800 font-medium">
          <span>⚙️</span> Request pre-auth
        </button>

        <button className="flex items-center gap-3 w-full p-4 rounded-xl bg-gray-100 text-gray-800 font-medium">
          <span>⚠️</span> Mark emergency
        </button>

        <button className="flex items-center gap-3 w-full p-4 rounded-xl bg-gray-100 text-gray-800 font-medium">
          <span>📞</span> Call billing
        </button>

        {/* Status Box */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="font-medium text-gray-800">Insurance AI claim</p>
            <span className="bg-yellow-200 text-yellow-700 px-3 py-1 rounded-full text-xs">
              Draft in progress
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Patient card and prescription are scanned. AI has filled policy,
            diagnosis, and estimated approval amount for review.
          </p>
        </div>
      </div>

      {/* CENTER CONTENT */}
      <div className="w-2/4 flex flex-col gap-6">
        {/* Patient Header */}
        <div>
          <h1 className="text-2xl font-semibold">John Doe</h1>
          <p className="text-gray-600 mt-1">48 years • Male</p>

          <div className="mt-4 bg-white rounded-xl p-4 shadow-sm">
            <p className="font-medium text-gray-700">
              Reason for visit: Chest discomfort & breathlessness
            </p>
            <p className="text-sm text-gray-500 mt-1">
              First-time visit · Preferred language: English · Mobile:
              +91-98765-43210
            </p>
          </div>
        </div>

        {/* Today's patients */}
        <div>
          <h2 className="text-lg font-semibold">Today's patients (3)</h2>

          {/* PATIENT CARD 1 */}
          <div className="mt-3 bg-blue-50 border border-blue-200 rounded-xl p-4 shadow-sm relative">
            <span className="absolute top-3 right-4 bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
              In room
            </span>
            <p className="text-gray-500 text-sm">10:15</p>
            <h3 className="font-semibold text-gray-800 mt-1">John Doe</h3>
            <p className="text-gray-500 text-sm">
              M / 48 · Cardiology follow-up
            </p>
            <p className="text-gray-600 text-sm mt-1">
              Chest discomfort on walking, mild breathlessness.
            </p>

            <div className="flex items-center gap-2 mt-3 text-xs">
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                Cashless ✓
              </span>
              <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                MediCare Health
              </span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">
                Bed 5B
              </span>
            </div>

            <p className="text-gray-500 text-xs mt-2">With doctor · 5 min</p>
          </div>

          {/* PATIENT CARD 2 */}
          <div className="mt-3 bg-white rounded-xl p-4 shadow-sm relative">
            <span className="absolute top-3 right-4 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
              Waiting
            </span>
            <p className="text-gray-500 text-sm">10:45</p>
            <h3 className="font-semibold text-gray-800">Maria Gonzales</h3>
            <p className="text-gray-500 text-sm">F / 36 · New OPD</p>
            <p className="text-gray-600 text-sm mt-1">
              Persistent headache and dizziness.
            </p>

            <div className="flex items-center gap-2 mt-3 text-xs">
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                Cashless ✓
              </span>
              <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                LifeSecure
              </span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">
                Bed 7A
              </span>
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                Routine
              </span>
            </div>

            <p className="text-gray-500 text-xs mt-2">Waiting · 12 min</p>
          </div>

          {/* PATIENT CARD 3 */}
          <div className="mt-3 bg-white rounded-xl p-4 shadow-sm relative">
            <span className="absolute top-3 right-4 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs">
              Emergency
            </span>
            <p className="text-gray-500 text-sm">11:00</p>
            <h3 className="font-semibold text-gray-800">Anonymous, M/54</h3>
            <p className="text-gray-500 text-sm">
              Brought by ER · Unknown history
            </p>
            <p className="text-gray-600 text-sm mt-1">
              Sudden left-sided weakness.
            </p>

            <div className="flex items-center gap-2 mt-3 text-xs">
              <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full">
                Cashless ✖ • Card not found
              </span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">
                ER Bay 2
              </span>
              <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                Stroke alert
              </span>
            </div>

            <p className="text-gray-500 text-xs mt-2">Door-to-visit · 7 min</p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL – CALENDAR & TIMER */}
      <div className="w-1/4 flex flex-col gap-6">
        {/* Schedule Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Schedule overview</h2>
          <p className="text-sm text-gray-500 mt-1">March 2025</p>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 text-center mt-4 gap-2 text-sm">
            {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
              <div key={d} className="font-medium text-gray-500">
                {d}
              </div>
            ))}

            {/* Dates */}
            {[...Array(31)].map((_, i) => {
              const day = i + 1;
              const isHighlighted = day === 5 || day === 12 || day === 17;

              return (
                <div
                  key={day}
                  className={`p-2 rounded-xl cursor-pointer ${
                    isHighlighted
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        {/* CONSULTATION TIMER */}
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <p className="text-sm text-gray-500">Current consultation timer</p>
          <h2 className="text-4xl font-bold mt-2">00:12:34</h2>
          <p className="text-sm text-gray-500 mt-2">
            Time since John Doe entered the room
          </p>
        </div>
      </div>
    </div>
  );
}
export default DoctorDashboardMain;
