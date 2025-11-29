function Landing_page_navbar() {
  return (
    <div className="w-full flex justify-center mt-4">
      <div className="w-[92%] max-w-6xl bg-white/70 backdrop-blur-md shadow-sm rounded-full px-8 py-4 flex items-center justify-between border border-gray-100">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-semibold text-lg">
            M×T
          </div>

          {/* Brand Title */}
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-gray-800 text-lg">
              MedClaimAI × TriageOne
            </span>
            <span className="text-sm text-gray-400 -mt-1">
              AI for hospitals, triage & claims
            </span>
          </div>
        </div>

        {/* Center Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-500 text-sm">
          <a href="#product" className="hover:text-gray-800 transition">
            Product
          </a>
          <a href="#workflow" className="hover:text-gray-800 transition">
            Workflow
          </a>
          <a href="#pricing" className="hover:text-gray-800 transition">
            Pricing
          </a>
          <a href="#hospitals" className="hover:text-gray-800 transition">
            For Hospitals
          </a>
        </div>

        {/* Right Side: Registration */}
        <div>
          <a
            href="/doctor_reg"
            className="text-sm text-gray-600 hover:text-gray-900 transition p-3"
          >
            Registration
          </a>
          <a
            href="/Meetly"
            className="text-sm text-gray-600 hover:text-gray-900 transition p-3 "
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
}

export default Landing_page_navbar;
