import {
  contact, identite, competences, outils, qualitePro, langues,
  experiences, formation, autresExperiences, projets,
} from "./profile.js";

/** Contenu du CV envoyé à Sɛbɛn, construit uniquement à partir de profile.js. */
export const buildCvData = () => ({
  nom: identite.nom,
  titre: identite.titre,
  accroche: identite.accroche,
  emplacement: contact.emplacement,
  telephone: contact.telephone,
  email: contact.email,
  linkedIn: contact.linkedIn,
  portfolio: contact.portfolio,
  apropo: identite.apropo,
  competences,
  outils,
  qualitePro,
  langues: langues.map((l) => `${l.lang} : ${l.level}`),
  experiences: experiences.map(({ titre, periode, entreprise, description }) => ({ titre, periode, entreprise, description })),
  formation,
  autresExperiences,
  projets: projets.map(({ titre, periode, description }) => ({ titre, periode, description })),
});
