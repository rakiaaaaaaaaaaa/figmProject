import Header from "../components/header";
import HeroSection from "../components/hero-section";
import AreaContainer from "../AreaContainer";
import FeatureContainer from "../FeatureContainer";
import PropertiesGridContainer from "../components/properties-grid-container";
import RentPropertiesForm from "../RentPropertiesForm";
import ContactUs from "../components/contact-us";
import Footer from "../components/footer";

const LandingPage = () => {
  return (
    <main className="w-full relative bg-gray-white h-[5096px] flex flex-col items-center justify-start">
      <Header
        houseLine="/houseline.svg"
        showHamburger
        hamburgerMenuIcon={false}
      />
      <HeroSection />
      <AreaContainer />
      <FeatureContainer />
      <PropertiesGridContainer />
      <RentPropertiesForm />
      <ContactUs />
      <Footer
        socialMediaLogo="/social-media-logo.svg"
        socialMediaLogo1="/social-media-logo1.svg"
      />
    </main>
  );
};

export default LandingPage;
