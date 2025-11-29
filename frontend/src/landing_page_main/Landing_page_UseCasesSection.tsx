import { useEffect } from "react";

function UseCasesSection() {
  useEffect(() => {
    const elems = document.querySelectorAll(".animate-on-scroll");

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const delay = parseInt(entry.target.getAttribute("data-delay") || "0", 10);


          setTimeout(() => {
            entry.target.classList.add("opacity-100", "translate-x-0");

            entry.target.classList.remove("-translate-x-6");
            observer.unobserve(entry.target);
          }, delay);
        });
      },
      { threshold: 0.2 }
    );

    elems.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="w-full bg-gradient-to-b from-white to-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Container Card */}
        <div
          data-delay="0"
          className="
            bg-white/60 rounded-3xl shadow-[0_8px_40px_rgba(100,116,139,0.12)]
            p-10 lg:p-14
            animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000
          "
        >
          {/* Top Text */}
          <p
            data-delay="100"
            className="text-blue-600 font-medium animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000"
          >
            Use Cases
          </p>

          <h2
            data-delay="200"
            className="text-4xl font-semibold mt-2 animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000"
          >
            Built for every stakeholder in the hospital ecosystem
          </h2>

          <p
            data-delay="300"
            className="text-gray-500 mt-4 max-w-3xl leading-relaxed animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000"
          >
            From emergency physicians to TPAs, everyone works on the same
            real-time source of truth.
          </p>

          {/* Use Case Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-14">
            {/* Item 1 */}
            <div
              data-delay="350"
              className="animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000"
            >
              <h3 className="font-semibold text-lg text-gray-900">Hospitals</h3>
              <p className="text-gray-500 mt-2 leading-relaxed">
                Deploy across ER, OPD, IPD and billing to unify triage,
                documentation and claims.
              </p>
            </div>

            {/* Item 2 */}
            <div
              data-delay="450"
              className="animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000"
            >
              <h3 className="font-semibold text-lg text-gray-900">
                TPAs & insurers
              </h3>
              <p className="text-gray-500 mt-2 leading-relaxed">
                Receive structured clinical data and standardized claims for
                faster, cleaner decisions.
              </p>
            </div>

            {/* Item 3 */}
            <div
              data-delay="550"
              className="animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000"
            >
              <h3 className="font-semibold text-lg text-gray-900">
                Emergency departments
              </h3>
              <p className="text-gray-500 mt-2 leading-relaxed">
                Prioritize high-risk patients, reduce crowding and standardize
                triage documentation.
              </p>
            </div>

            {/* Item 4 */}
            <div
              data-delay="650"
              className="animate-on-scroll opacity-0 -translate-x-6 transition-all duration-1000"
            >
              <h3 className="font-semibold text-lg text-gray-900">
                Admin & billing staff
              </h3>
              <p className="text-gray-500 mt-2 leading-relaxed">
                Cut repetitive data entry, reduce follow-up calls and keep every
                claim tracked in one place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UseCasesSection;
