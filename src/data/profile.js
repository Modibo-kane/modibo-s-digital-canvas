export const contact = {
    emplacement: "Dakar, Sénégal",
    telephone: "+221 70 642 54 77",
    email: "modibokanebis@gmail.com",
    linkedIn: "https://sn.linkedin.com/in/modibo-kane",
    portfolio: "https://modibokaneporfolio.vercel.app/", 
    github: "https://github.com/Modibo-kane",
};

export const identite = {
    nom: "Modibo Kane",
    titre: "Développeur Web & Mobile Full Stack",
    accroche: "Front-end & back-end · React / Node · Passionné par la conception de produits digitaux",
    apropo:
        "Développeur Full Stack en formation, j'ai conçu et développé plusieurs applications web de bout en bout (front-end, back-end, base de données, déploiement) — dont ma propre plateforme SaaS. Curieux, autonome et à l'aise pour apprendre vite en équipe, je cherche un stage pour renforcer mes compétences techniques sur des projets concrets.",
};

export const competencesGroups = [
  { title: "Backend", color: "bg-violet-light text-violet-dark", skills: ["PHP / Laravel", "Architecture API REST", "Authentification (Sanctum, sessions)", "Génération de PDF (DomPDF, Blade)", "Sécurisation d'API (tokens, secrets)"] },
  { title: "Frontend", color: "bg-violet-light text-violet-dark", skills: ["React", "Blade", "JavaScript vanilla", "CSS (Flexbox, design system)"] },
  { title: "Architecture & intégration", color: "bg-yellow-light text-accent-foreground", skills: ["Multi-services (Laravel + Node.js/Puppeteer)", "Communication inter-services (HTTP, secret partagé)", "Schémas de données flexibles"] },
  { title: "Bases de données", color: "bg-violet-light text-violet-dark", skills: ["PostgreSQL", "MongoDB", "MySQL", "Modélisation relationnelle"] },
  { title: "DevOps / Déploiement", color: "bg-violet-light text-violet-dark", skills: ["Render (Docker)", "Vercel (serverless)", "Reverse proxy / HTTPS", "Variables d'environnement & secrets"] },
  { title: "Documentation & produit", color: "bg-yellow-light text-accent-foreground", skills: ["Documentation API publique", "Workflows d'intégration (pattern proxy)"] },
];

export const notions = ["Flutter", "Java", "C", "Swift", "Insomnia", "Figma", "Canva"];

const CV_GROUPS = ["Backend", "Frontend", "Architecture & intégration", "Bases de données"];
const OUTILS_GROUPS = ["DevOps / Déploiement", "Documentation & produit"];
export const competences = competencesGroups.filter((g) => CV_GROUPS.includes(g.title)).flatMap((g) => g.skills);
export const outils = competencesGroups.filter((g) => OUTILS_GROUPS.includes(g.title)).flatMap((g) => g.skills);

export const qualitePro = [
    "Autonomie et sens des responsabilités",
    "Esprit d'initiative et force de proposition",
    "Rigueur et organisation",
    "Aisance relationnelle et communication claire",
];

export const langues = [
  { lang: "Bambara", level: "Bilingue", pct: 100 },
  { lang: "Français", level: "Bilingue", pct: 100 },
  { lang: "Anglais", level: "Intermédiaire", pct: 55 },
];

export const experiences = [
  {
    titre: "Ripoll Darcia — Plateforme éditoriale (freelance)",
    entreprise: "Projet client",
    periode: "2025",
    description: "Développement et maintenance full-stack d'un site CMS-driven (JavaScript ES Modules, Strapi v5, PostgreSQL) : architecture headless, automatisation email (Brevo), SEO technique, hébergement Netlify/Render.",
    blurb: "Optimisation, CMS, déploiement d'un portfolio personnel professionnel.",
    tags: ["CMS", "Optimisation", "Déploiement"],
    accent: "border-primary",
    link: "https://ripolldarcia.com",
  },
];

// Champ "formation" (diplome, periode, etablissement, description)
export const formation = [
    {
        diplome: "Licence 2 Développement d'application web et mobile",
        etablissement: "Université Numérique Cheikh Hamidou Kane (ex UVS)",
        periode: "2026",
        description: "Formation en cours, orientée développement web et mobile full stack.",
    },
    {
        diplome: "Formation accélérée en développement web",
        etablissement: "Telly Tech",
        periode: "2025",
        description: "Formation intensive couvrant le développement front-end et back-end.",
    },
    {
        diplome: "Baccalauréat scientifique (spécialité Biologie)",
        etablissement: "Lycée Privé Askia Douso",
        periode: "2023",
        description: "Bac obtenu avec spécialité Biologie.",
    },
];

// Champ "autresExperiences" (titre, periode, description)
export const autresExperiences = [
  {
    titre: "Vente e-commerce",
    periode: "Activité personnelle via WhatsApp",
    description: "Gestion autonome d'une activité de vente en ligne, prospection et relation client (clientèle malienne, gérée depuis le Sénégal, logistique de livraison 2 à 7 jours).",
  },
  {
    titre: "Coach formateur",
    periode: "Cours de renforcement",
    description: "Dispense de cours de renforcement en HTML, CSS, JavaScript et PHP à des étudiants. Accompagnement continu de nouveaux étudiants pendant le temps libre.",
  },
];

export const projets = [
  {
    titre: "Wakanect",
    periode: "2025 - 2026",
    description: "Plateforme SaaS de vente via WhatsApp pour commerçants en Afrique. Front-end React/Vite/TailwindCSS (Cloudflare Workers), back-end Node.js (Render), MongoDB Atlas. Gating par abonnement, checkout et intégration paiement (PayDunya SoftPay). Revue de code et correction de failles de sécurité avant mise en production.",
    blurb: "Plateforme SaaS de vente via WhatsApp pour commerçants au Sénégal et au Mali. Conception produit et développement de l'architecture (front-end, back-end, paiement).",
    tags: ["React", "Node.js", "MongoDB"],
    accent: "border-secondary",
    link: "https://wakanect.com",
  },
  {
    titre: "Sɛbɛn (ex api-pdf)",
    periode: "2026 — en cours",
    description: "Service de génération de factures, reçus et CV en PDF, depuis un formulaire ou une API REST publique. Front-end React/Vite sur Cloudflare Workers, API Laravel (Sanctum) sur Render, PostgreSQL (Neon). Deux moteurs de rendu : DomPDF pour les documents rapides, microservice Node.js/Puppeteer pour les CV. CV lisibles par les ATS et CV publics pour portfolio.",
    blurb: "Factures, reçus et CV en PDF, depuis un formulaire ou une API. Front React sur Cloudflare Workers, API Laravel, microservice Node.js/Puppeteer pour le rendu des CV.",
    tags: ["Laravel", "React", "Node.js/Puppeteer"],
    accent: "border-secondary",
    link: "https://api-pdf.modibokanebis.workers.dev",
  },
];


export const siteProjects = [projets[0], experiences[0], projets[1]];