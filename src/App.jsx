import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SeoJsonLd from "./components/SeoJsonLd";
import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import ServiceArchitecturalGlass from "./pages/ServiceArchitecturalGlass";
import ServiceOfficeRelocation from "./pages/ServiceOfficeRelocation";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Shop from './pages/Shop';

export default function App() {
  return (
    <Router>
      <SeoJsonLd />
      <Header />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/architectural-glass" element={<ServiceArchitecturalGlass />} />
          <Route path="/services/office-relocation" element={<ServiceOfficeRelocation />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

