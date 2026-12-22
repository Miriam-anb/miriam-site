// Coordonnées et liens — à modifier ici, ils sont utilisés partout sur le site.
// La photo de profil se gère depuis l'espace admin (/espace-miriam, onglet « CV, photo & outils ») :
// elle est enregistrée dans src/content/profil.json.
import profil from '../content/profil.json';

export const site = {
  name: 'Miriam ANIBABA',
  url: 'https://miriam-site-mocha.vercel.app', // à remplacer par l'adresse définitive du site
  email: 'anibabamiriam@gmail.com',
  phoneDisplay: '+229 01 57 96 00 97',
  whatsapp: '2290157960097', // numéro WhatsApp au format international, sans + ni espaces
  linkedin: 'https://www.linkedin.com/in/miriam-anibaba-a3965132a/',
  cv: '/cv/Miriam-ANIBABA-CV.pdf',
  city: 'Cotonou, Bénin',
  photo: profil.photo || '', // vide = pas de photo affichée
};

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
