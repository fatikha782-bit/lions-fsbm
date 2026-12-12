// Ce fichier affiche le pied de page (footer) avec les informations de contact.

import React from 'react';

function Footer() {
  return (
    <footer className="footer-lions">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h3 className="h5">Lions FSBM</h3>
            <p>One family. One mission. Endless impact.</p>
          </div>

          <div className="col-md-4 mb-4">
            <h3 className="h5">Navigation</h3>
            <ul className="list-unstyled">
              <li><a href="/">Accueil</a></li>
              <li><a href="/#galerie">Galerie</a></li>
              <li><a href="/#evenements">Événements</a></li>
              <li><a href="/rejoindre">Rejoindre le club</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h3 className="h5">Contact</h3>
            <p>
              lionsclubfsbm@gmail.com<br />
              Instagram : @lions_fsbm<br />
              Faculté des Sciences Ben M'Sik, Casablanca
            </p>
          </div>
        </div>

        <p className="text-center mb-0 pt-3 footer-copyright">
          © 2026 Lions Club FSBM. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

export default Footer;