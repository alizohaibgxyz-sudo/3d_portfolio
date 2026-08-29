import Hero from './section/Hero.jsx'
import ShowcaseSection from "./section/ShowcaseSection.jsx";
import NavBar from "./components/NavBar.jsx";
import LogoShowcase from "./components/LogoShowcase.jsx";
import FeatureCards from "./section/FeatureCards.jsx";
import ExperienceSection from "./section/ExperienceSection.jsx";
import TechStack from "./section/TechStack.jsx";
import Testimonials from "./section/Testimonials.jsx";
import Contact from "./section/Contact.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
    return (
   <>
       <NavBar/>
       <Hero/>
       <ShowcaseSection/>
       <LogoShowcase/>
       <FeatureCards/>
       <ExperienceSection/>
       <TechStack/>
       <Testimonials/>
       <Contact/>
       <Footer/>
   </>
    )
}
export default App
