// Ce fichier est le point central du site : il affiche la Navbar,
// le contenu de la page, puis le Footer.

import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <h1>Lions FSBM</h1>
      <Footer />
    </BrowserRouter>
  );
}

export default App;