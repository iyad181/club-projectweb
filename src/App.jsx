import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Accueil from "./pages/Accueil";
import Membres from "./pages/Membres";
import Evenements from "./pages/Evenements";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/Membres" element={<Membres />} />
        <Route path="/Evenements" element={<Evenements />} />
        <Route path="/Contact" element={<Contact />} />
        
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;