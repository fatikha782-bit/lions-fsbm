// Ce fichier affiche la barre de navigation en haut du site.
// Sur mobile, un bouton (le menu hamburger) ouvre et ferme les liens.

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  // menuOuvert vaut true quand le menu mobile est ouvert, false sinon
  const [menuOuvert, setMenuOuvert] = useState(false);

  // Cette fonction ouvre le menu s'il est fermé, et le ferme s'il est ouvert
  function changerMenu() {
    setMenuOuvert(!menuOuvert);
  }

  // Cette fonction ferme le menu (utile après un clic sur un lien)
  function fermerMenu() {
    setMenuOuvert(false);
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-lions">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center" onClick={fermerMenu}>
          <img
            src="/images/logo.jpg"
            alt="Logo Lions FSBM"
            width="40"
            height="40"
            className="rounded-circle me-2"
          />
          Lions FSBM
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={changerMenu}
          aria-label="Ouvrir le menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={"collapse navbar-collapse" + (menuOuvert ? " show" : "")}>
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={fermerMenu}>Accueil</Link>
            </li>
            <li className="nav-item">
              <a href="/#galerie" className="nav-link" onClick={fermerMenu}>Galerie</a>
            </li>
            <li className="nav-item">
              <a href="/#evenements" className="nav-link" onClick={fermerMenu}>Événements</a>
            </li>
            <li className="nav-item">
              <Link to="/rejoindre" className="btn btn-warning ms-lg-3" onClick={fermerMenu}>
                Rejoindre le club
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;