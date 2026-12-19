
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import CashewGrades from "./components/CashewGrades";
import WhyChooseUs from "./components/WhyChooseUs";
import Processing from "./components/Processing";
import BulkEnquiry from "./components/BulkEnquiry";
import About from "./components/About";
import Contact from "./components/contact";
import Footer from "./components/Footer";

import OwnerDashboard from "./OwnerDashboard";
import { supabase } from "./supabase";

function PublicWebsite() {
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

function OwnerRoute() {
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkAccess() {
      await supabase.auth.getSession();

      if (active) {
        setChecking(false);
      }
    }

    checkAccess();

    return () => {
      active = false;
    };
  }, []);

  if (checking) {
    return <p className="p-8 text-center">Checking login...</p>;
  }

  return <OwnerDashboard />;
}

function App() {
  return (
    <BrowserRouter basename="/helly-food-products">
      <Routes>
        <Route path="/" element={<PublicWebsite />} />
        <Route path="/owner" element={<OwnerRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
