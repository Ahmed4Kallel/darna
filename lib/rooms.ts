export type RoomId =
  | "home"
  | "salon"
  | "cuisine"
  | "salle-de-bain"
  | "chambre";

export interface Room {
  id: RoomId;
  index: string;
  path: string;
  label: string;
  title: string;
  tagline: string;
  description: string;
  context: string;
  meta: string[];
  video: string;
  videoWebm: string;
  poster: string;
  theme: "light" | "dark";
  next: RoomId;
  previous: RoomId;
}

export const ROOMS: Room[] = [
  {
    id: "home",
    index: "01",
    path: "/",
    label: "Accueil",
    title: "LA MAISON",
    tagline: "Une maison. Une expérience.",
    description: "Un lieu pensé pour vivre.",
    context:
      "DARNA est une résidence privée — cinq pièces, un parcours, une même lumière. Conçue en 2026 comme un film dont le défilement devient la caméra.",
    meta: ["Résidence privée", "Architecture", "Lumière"],
    video: "/videos/home.mp4",
    videoWebm: "/videos/home.webm",
    poster: "/posters/home.jpg",
    theme: "light",
    next: "salon",
    previous: "chambre",
  },
  {
    id: "salon",
    index: "02",
    path: "/salon",
    label: "Le Salon",
    title: "LE SALON",
    tagline: "L'espace où tout commence.",
    description: "Un espace pensé pour le confort.",
    context:
      "La lumière du matin traverse la baie et pose le décor : pierre, chêne et laiton. Le salon est la première scène de la maison.",
    meta: ["Pierre", "Chêne", "Laiton"],
    video: "/videos/salon.mp4",
    videoWebm: "/videos/salon.webm",
    poster: "/posters/salon.jpg",
    theme: "light",
    next: "cuisine",
    previous: "home",
  },
  {
    id: "cuisine",
    index: "03",
    path: "/cuisine",
    label: "La Cuisine",
    title: "LA CUISINE",
    tagline: "L'élégance du quotidien.",
    description: "Marbre. Bois. Laiton. La matière au service du geste.",
    context:
      "Le matin commence ici. Le marbre garde le frais, le chêne réchauffe le geste — la matière au service du quotidien.",
    meta: ["Marbre", "Chêne", "Acier"],
    video: "/videos/kitchen.mp4",
    videoWebm: "/videos/kitchen.webm",
    poster: "/posters/kitchen.jpg",
    theme: "light",
    next: "salle-de-bain",
    previous: "salon",
  },
  {
    id: "salle-de-bain",
    index: "04",
    path: "/salle-de-bain",
    label: "La Salle de Bain",
    title: "LA SALLE DE BAIN",
    tagline: "Chaque détail compte.",
    description: "La lumière, l'eau et la matière en dialogue.",
    context:
      "Le travertin, l'eau et la lumière se répondent. Une pièce où le temps se suspend — chaque détail compte.",
    meta: ["Travertin", "Eau", "Lumière"],
    video: "/videos/bathroom.mp4",
    videoWebm: "/videos/bathroom.webm",
    poster: "/posters/bathroom.jpg",
    theme: "light",
    next: "chambre",
    previous: "cuisine",
  },
  {
    id: "chambre",
    index: "05",
    path: "/chambre",
    label: "La Chambre",
    title: "LA CHAMBRE",
    tagline: "Le calme après la lumière.",
    description: "Un espace pensé pour se retrouver.",
    context:
      "Le calme après la lumière. Lin, noyer et silence — la dernière scène de la maison avant le retour à l'entrée.",
    meta: ["Lin", "Noyer", "Silence"],
    video: "/videos/bedroom.mp4",
    videoWebm: "/videos/bedroom.webm",
    poster: "/posters/bedroom.jpg",
    theme: "light",
    next: "home",
    previous: "salle-de-bain",
  },
];

export const roomById = (id: RoomId): Room =>
  ROOMS.find((room) => room.id === id) ?? ROOMS[0];

export const roomByPath = (path: string): Room =>
  ROOMS.find((room) => room.path === path) ?? ROOMS[0];
