

function DoctorDashboardBottom() {
  return (
    <div className="w-full bg-white rounded-2xl px-6 py-3 flex items-center justify-between shadow-sm border border-gray-100">
      {/* Left Section */}
      <p className="text-sm text-gray-500">
        Last saved: <span className="text-gray-600 font-medium">10:22</span>
      </p>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Save Button */}
        <button className="px-4 py-2 text-sm rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition">
          Save
        </button>

        {/* Sign & Close Button */}
        <button className="px-5 py-2 text-sm rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
          Sign & close
        </button>

        {/* Quick Billing Chip */}
        <div className="px-4 py-2 text-sm rounded-full bg-gray-100 text-gray-500">
          Quick send to Billing ·{" "}
          <span className="font-medium text-gray-600">On</span>
        </div>
      </div>
    </div>
  );
}
export default DoctorDashboardBottom;
