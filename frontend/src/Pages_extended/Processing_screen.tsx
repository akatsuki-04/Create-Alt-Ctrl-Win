import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ProcessingScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/"); // Redirect page
    }, 10000); // 10 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

        <h2 className="mt-4 text-xl font-semibold">Processing…</h2>

        <p className="text-gray-500 text-sm">
          Please wait while we process your request.
        </p>
      </div>
    </div>
  );
}
export default ProcessingScreen;
