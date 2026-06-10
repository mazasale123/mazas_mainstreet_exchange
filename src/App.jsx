import { SurveyProvider } from "./context/SurveyContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Amenities from "./components/sections/Amenities";
import Overview from "./components/sections/Overview";
import Philosophy from "./components/sections/Philosophy";
import Phase1 from "./components/sections/Phase1";
import Phase2 from "./components/sections/Phase2";
import Timelines from "./components/sections/Timelines";
import Faq from "./components/sections/Faq";
import Contact from "./components/sections/Contact";
import SurveyModal from "./components/survey/SurveyModal";

export default function App() {
  return (
    <SurveyProvider>
      <Navbar />
      <main>
        <Hero />
        <Amenities />
        <Overview />
        <Philosophy />
        <Phase1 />
        <Phase2 />
        <Timelines />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <SurveyModal />
    </SurveyProvider>
  );
}
