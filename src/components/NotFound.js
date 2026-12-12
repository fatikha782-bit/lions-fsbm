// Cette page s'affiche quand l'adresse tapée n'existe pas (erreur 404).

import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container text-center py-5">
      <h1>Erreur 404</h1>
      <p>Désolé, la page que vous recherchez n'existe pas.</p>
      <Link to="/" className="btn btn-warning">Retourner à l'accueil</Link>
    </div>
  );
}

export default NotFound;