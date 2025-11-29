import DoctorDashboardNavbar from "@/Doctor_Dashboard/Doctor_dashboard_navbar";
import DoctorDashboardMain from "../Doctor_Dashboard/Doctor_dashboard_main"
import DoctorDashboardBottom from "@/Doctor_Dashboard/Doctor_dashboard_footer";

function Doctor_Dashboard() {
    return (
        <>
            <DoctorDashboardNavbar/>
            <DoctorDashboardMain/>
            <DoctorDashboardBottom/>
            
        </>
    )
}
export default Doctor_Dashboard;