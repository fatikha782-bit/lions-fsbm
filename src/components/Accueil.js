// Cette page est la page d'accueil du site.
// Elle est construite section par section :
// 1) le hero  2) la présentation  3) la galerie  4) les événements  5) l'appel final

import React from 'react';
import { Link } from 'react-router-dom';
import galerie from '../data/galerie';
import evenements from '../data/evenements';

function Accueil() {
  return (
    <div>
      {/* Section hero : titre, slogan, boutons et photo */}
      <section className="hero-lions">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <p className="hero-sur-titre">CASABLANCA FSBM UNITÉ CAMPUS</p>
              <h1>Bienvenue chez <span className="texte-jaune">Lions FSBM</span></h1>
              <p className="hero-slogan">
                One family. One mission. Endless impact. Le club de service de
                la Faculté des Sciences Ben M'Sik, au service de l'humanité.
              </p>
              <Link to="/rejoindre" className="btn btn-warning btn-lg me-2">
                Rejoindre le club
              </Link>
              <a href="#evenements" className="btn btn-outline-warning btn-lg">
                Voir les événements
              </a>
            </div>

            <div className="col-lg-6">
              <img
                src="/images/banner.jpg"
                alt="Équipe du club Lions FSBM"
                className="img-fluid hero-photo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section présentation : description et objectif du club */}
      <section className="presentation-lions">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4 mb-md-0">
              <h2>Qui sommes-nous ?</h2>
              <p>
                Lions FSBM est le club de service des étudiants de la Faculté
                des Sciences Ben M'Sik. C'est une organisation à but non
                lucratif qui rassemble des étudiants engagés autour des mêmes
                valeurs de solidarité et d'entraide.
              </p>
            </div>

            <div className="col-md-6">
              <h2>Notre objectif</h2>
              <p>
                Servir l'humanité à travers des actions concrètes : dons du
                sang, caravanes solidaires, visites dans les écoles et
                activités d'intégration pour les nouveaux étudiants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section galerie : une carte par photo de data/galerie.js */}
      <section id="galerie" className="galerie-lions">
        <div className="container">
          <h2 className="text-center">Galerie</h2>
          <p className="text-center sous-titre-section">Les moments forts du club</p>

          <div className="row">
            {galerie.map((photo) => (
              <div key={photo.id} className="col-12 col-md-6 col-lg-4 mb-4">
                <div className="carte-photo">
                  <img src={photo.image} alt={photo.titre} className="img-fluid" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section événements : une carte par événement de data/evenements.js */}
      <section id="evenements" className="evenements-lions">
        <div className="container">
          <h2 className="text-center">Activités et événements</h2>
          <p className="text-center sous-titre-section">Ce que le club organise</p>

          <div className="liste-evenements">
            {evenements.map((evenement) => (
              <div key={evenement.id} className="carte-evenement">
                <div className="date-evenement">{evenement.date}</div>
                <div>
                  <h3 className="h5">{evenement.titre}</h3>
                  <p className="mb-0">{evenement.lieu} · {evenement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bandeau final : deuxième appel à rejoindre le club */}
      <section className="appel-lions">
        <div className="container text-center">
          <h2>Prêt à servir l'humanité avec nous ?</h2>
          <p>Rejoins la famille Lions FSBM et participe à nos actions.</p>
          <Link to="/rejoindre" className="btn btn-dark btn-lg">
            Rejoindre le club
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Accueil;