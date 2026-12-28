import { EventItem } from '../models/event.model';

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2026-11-15',
    place: 'Salle B204, Campus Sciences',
    price: 0,
    imageUrl: 'assets/atelier-ts.svg',
    description:
      'Initiation pratique à TypeScript : typage statique, interfaces, génériques et bonnes pratiques pour structurer un projet front-end.'
  },
  {
    id: 2,
    title: 'Conférence IA et éthique',
    category: 'Conférence',
    date: '2026-11-22',
    place: 'Amphithéâtre Turing',
    price: 5,
    imageUrl: 'assets/conference-ia.svg',
    description:
      'Table ronde avec deux chercheurs et une juriste sur les usages de l’intelligence artificielle générative et la protection des données.'
  },
  {
    id: 3,
    title: 'Café rencontre des nouveaux',
    category: 'Rencontre',
    date: '2026-11-28',
    place: 'Foyer étudiant',
    price: 0,
    imageUrl: 'assets/rencontre-cafe.svg',
    description:
      'Moment d’échange informel entre les étudiants de première année et les membres du bureau pour présenter les clubs et projets de l’année.'
  },
  {
    id: 4,
    title: 'Tournoi de badminton inter-filières',
    category: 'Compétition',
    date: '2026-12-05',
    place: 'Gymnase universitaire',
    price: 4,
    imageUrl: 'assets/sport-badminton.svg',
    description:
      'Compétition amicale en double ouverte à tous les niveaux. Raquettes disponibles sur place en prêt, petite buvette tenue par l’association.'
  },
  {
    id: 5,
    title: 'Atelier Git et travail en équipe',
    category: 'Atelier',
    date: '2026-12-12',
    place: 'Salle informatique C102',
    price: 0,
    imageUrl: 'assets/atelier-git.svg',
    description:
      'Apprendre à gérer les branches, résoudre les conflits de fusion et collaborer proprement sur GitHub ou GitLab.'
  },
  {
    id: 6,
    title: 'Conférence cybersécurité web',
    category: 'Conférence',
    date: '2026-12-18',
    place: 'Amphithéâtre B',
    price: 8,
    imageUrl: 'assets/conference-secu.svg',
    description:
      'Présentation des failles courantes sur les applications web (XSS, CSRF, injections) et démonstrations en direct.'
  },
  {
    id: 7,
    title: 'Soirée jeux de société',
    category: 'Rencontre',
    date: '2027-01-09',
    place: 'Salle associative',
    price: 3,
    imageUrl: 'assets/rencontre-jeux.svg',
    description:
      'Soirée détente autour d’une sélection de jeux de plateau et de stratégie. Inscription libre sur place.'
  }
];
