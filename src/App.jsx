import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CashewGrades from "./components/CashewGrades";
import WhyChooseUs from "./components/WhyChooseUs";
import Processing from "./components/Processing";
import BulkEnquiry from "./components/BulkEnquiry";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#f8f5ef]">
      <Navbar />
      <Hero />
      <CashewGrades />
      <WhyChooseUs />
      <Processing />
      <BulkEnquiry />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;