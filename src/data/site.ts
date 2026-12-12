export type Locale = "pt-BR" | "en";

export const SITE_URL = "https://csmpsicologia.com";

export const CONTACT = {
  name: "Carla Suzana Marinho",
  handle: "carlasuzanamarinhopsi",
  phoneDisplay: "+55\u00A0(67)\u00A099688\u20112030",
  phoneHref: "tel:+5567996882030",
  phoneSchema: "+55-67-99688-2030",
  email: "carlasuzanamarinho@gmail.com",
  emailHref: "mailto:carlasuzanamarinho@gmail.com",
  address: {
    street: "Rua Oliveira Marques, 1430, Centro",
    city: "Dourados",
    region: "MS",
    country: "BR",
    display: "Rua Oliveira Marques, 1430, Centro - Dourados/MS",
    latitude: -22.2231,
    longitude: -54.812
  },
  whatsappPt:
    "https://wa.me/5567996882030?text=Ol%C3%A1%20Carla%20Suzana%2C%20eu%20vim%20pelo%20seu%20site%2C%20podemos%20conversar%3F",
  whatsappEn:
    "https://wa.me/5567996882030?text=Hi%20Carla%20Suzana%2C%20I%20came%20from%20your%20website%2C%20can%20we%20talk%3F",
  social: {
    instagram: "https://www.instagram.com/carlasuzanamarinhopsi/",
    facebook: "https://www.facebook.com/csmpsicologia/",
    linkedin: "https://www.linkedin.com/in/carla-suzana-oliveira-e-silva-marinho-64092364/"
  }
} as const;

export const OG_IMAGES = {
  "pt-BR": {
    url: `${SITE_URL}/assets/img/og-card-pt-v2.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Carla Suzana Marinho — Psicóloga clínica e Neuropsicóloga, atendimento online em português e inglês"
  },
  en: {
    url: `${SITE_URL}/assets/img/og-card-en-v2.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Carla Suzana Marinho — Clinical Psychologist and Neuropsychologist, online therapy in English and Portuguese"
  }
} as const;

export const SCHEMA_SAME_AS = [
  CONTACT.social.instagram,
  CONTACT.social.facebook,
  CONTACT.social.linkedin
];

export const SCHEMA_ALUMNI = [
  { "@type": "CollegeOrUniversity", name: "Universidade Federal da Grande Dourados (UFGD)" },
  { "@type": "CollegeOrUniversity", name: "PUC-PR" },
  { "@type": "EducationalOrganization", name: "IBNeuro" },
  { "@type": "CollegeOrUniversity", name: "Unesp - Bauru" }
];
