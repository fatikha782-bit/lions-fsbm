// Ce fichier est le point central du site : il affiche la Navbar,
// la page choisie selon l'adresse (les routes), puis le Footer.

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Accueil from './components/Accueil';
import Rejoindre from './components/Rejoindre';
import NotFound from './components/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/rejoindre" element={<Rejoindre />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;