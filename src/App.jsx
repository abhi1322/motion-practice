import Footer from "./practicies/footer";
import HeroSection from "./practicies/home";
import Navbar from "./practicies/navbar";

const App = () => {
  return (
    <div className="mx-auto  max-w-7xl">
      <Navbar />
      <HeroSection />
      <Footer />
    </div>
  );
};

export default App;
