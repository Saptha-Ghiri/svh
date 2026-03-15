import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import WhyMicrogreens from './pages/WhyMicrogreens';
import Research from './pages/Research';
import AcademicPrograms from './pages/AcademicPrograms';
import Workshops from './pages/Workshops';
import Services from './pages/Services';
import Collaborations from './pages/Collaborations';
import Impact from './pages/Impact';
import Contact from './pages/Contact';
import './styles/index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/why-microgreens" element={<WhyMicrogreens />} />
            <Route path="/research" element={<Research />} />
            <Route path="/academic-programs" element={<AcademicPrograms />} />
            <Route path="/workshops" element={<Workshops />} />
            <Route path="/services" element={<Services />} />
            <Route path="/collaborations" element={<Collaborations />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
