import Landing_page_navbar from "../landing_page_main/Landing_page_navbar"
import Landing_hero_page from "../landing_page_main/Landing_hero_page";
import Landing_page_InsuranceAutomation from "../landing_page_main/Landing_page_InsuranceAutomation"
import Landing_page_WorkflowSection from "../landing_page_main/Landing_page_WorkflowSection"
import Landing_page_AITechnologySection from "../landing_page_main/Landing_page_AITechnologySection"
import Landing_page_ImpactSection from "../landing_page_main/Landing_page_ImpactSection"
import Landing_page_UseCasesSection from "../landing_page_main/Landing_page_UseCasesSection"
import Landing_page_Testimonial from "../landing_page_main/Landing_page_TestimonialSection"
import Landing_page_ContactSection from "../landing_page_main/Landing_page_ContactSection"

function Landing_page() {
    return (
        <>
            <Landing_page_navbar />
            <Landing_hero_page />
            <Landing_page_InsuranceAutomation />
            <Landing_page_WorkflowSection />
            <Landing_page_ImpactSection/>
            <Landing_page_AITechnologySection />
            <Landing_page_UseCasesSection />
            <Landing_page_Testimonial />
            <Landing_page_ContactSection />
        </>
    )
}

export default Landing_page;
