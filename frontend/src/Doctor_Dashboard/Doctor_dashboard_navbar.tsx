

function DoctorDashboardNavbar() {
  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        {/* Circle Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white font-semibold">
          DD
        </div>

        {/* Hospital Name + Subtext */}
        <div>
          <h3 className="text-[18px] font-semibold text-gray-900">
            CityCare Multispeciality Hospital
          </h3>
          <p className="text-sm text-gray-500">
            Doctor Dashboard · Rounds & Claims
          </p>
        </div>
      </div>

      {/* Middle Time */}
      <div className="text-gray-700 font-medium text-sm">10:24 · Today</div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Status Badge */}
        <span className="px-3 py-1 rounded-full text-white text-xs font-medium bg-teal-500">
          In rounds
        </span>

        {/* Doctor Avatar */}
        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
          alt="doctor"
          className="w-10 h-10 rounded-full object-cover"
        />

        {/* Doctor Info */}
        <div>
          <h4 className="text-[16px] font-medium text-gray-900">
            Dr. Aisha Verma
          </h4>
          <p className="text-sm text-gray-500">Cardiology</p>
        </div>
      </div>
    </div>
  );
}
export default DoctorDashboardNavbar;
