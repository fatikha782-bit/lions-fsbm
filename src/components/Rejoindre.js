// Cette page affiche le formulaire pour rejoindre le club.
// Les valeurs saisies sont gardées avec useState (comme dans le cours).

import React, { useState } from 'react';

function Rejoindre() {
  // Une variable d'état pour chaque champ du formulaire
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [filiere, setFiliere] = useState("");

  // envoye vaut true une fois le formulaire validé
  const [envoye, setEnvoye] = useState(false);

  // Cette fonction est appelée quand on clique sur "Envoyer"
  function envoyerFormulaire(e) {
    e.preventDefault(); // empêche le rechargement de la page
    console.log(nom + " " + email + " " + filiere);
    setEnvoye(true);
  }

  return (
    <div className="container py-5" style={{ maxWidth: "600px" }}>
      <h1>Rejoindre le club</h1>

      {envoye ? (
        <div className="alert alert-success mt-4">
          Merci {nom} ! Ta demande a bien été envoyée.
        </div>
      ) : (
        <form onSubmit={envoyerFormulaire} className="mt-4">
          <div className="mb-3">
            <label htmlFor="nom" className="form-label">Nom complet</label>
            <input
              type="text"
              id="nom"
              className="form-control"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="filiere" className="form-label">Filière</label>
            <input
              type="text"
              id="filiere"
              className="form-control"
              value={filiere}
              onChange={(e) => setFiliere(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-warning">Envoyer</button>
        </form>
      )}
    </div>
  );
}

export default Rejoindre;