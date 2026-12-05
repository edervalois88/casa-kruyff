import type { ManagedPiece } from "./cms-types";
import type { Piece } from "./site-data";

const photo = (name: string) => `/images/catalog/${name}.webp`;

export const GOURD_PRODUCTS: ManagedPiece[] = [
  {
    id: "decorative-turtle", name: "Tortuga de calabaza con flores", nameEn: "Turtle Gourd with Florals",
    cat: "pop", designer: "", origin: "Yucatán, México",
    mat: ["Calabaza tallada y bordada a punto de cruz", "Carved gourd with cross-stitch embroidery"],
    dim: "17 × 13 in (43.18 × 33.02 cm)",
    description: [
      "Tortuga esculpida y elaborada a mano en Yucatán, México. Su cuerpo de calabaza está adornado con motivos florales en bordado a punto de cruz y detalles de libélulas en relieve.",
      "Hand-sculpted and handcrafted in Yucatán, Mexico, this gourd turtle is adorned with colorful floral motifs in cross-stitch embroidery and raised dragonfly details.",
    ],
    images: ["turtle-gourd-studio", "turtle-gourd-front-edited", "turtle-gourd-reverse-edited", "turtle-gourd-detail-edited"].map(photo),
    published: true, availability: "on-request",
  },
  {
    id: "whale-gourd", name: "Ballena de calabaza con flores", nameEn: "Whale Gourd with Florals",
    cat: "pop", designer: "", origin: "No especificado",
    mat: ["Calabaza tallada y bordada a punto de cruz; base de exhibición", "Carved gourd with cross-stitch embroidery and display base"],
    dim: "23 in long (58.42 cm)",
    description: [
      "Ballena de calabaza elaborada a mano y adornada con motivos florales azules en bordado a punto de cruz. Sus detalles calados, aletas y cola curvada acompañan la forma escultórica, presentada sobre una base de exhibición.",
      "A striking handcrafted gourd whale adorned with blue floral motifs in cross-stitch embroidery. Openwork details, fins, and a curved tail complement its sculptural form, presented on a display base.",
    ],
    images: ["whale-gourd-studio", "whale-gourd-front-edited", "whale-gourd-reverse-edited", "whale-gourd-detail-edited"].map(photo),
    published: true, availability: "on-request",
  },
  {
    id: "hummingbird-gourds", name: "Calabazas bordadas con colibríes", nameEn: "Hummingbird Gourds",
    cat: "pop", designer: "", origin: "Yucatán, México",
    mat: ["Calabaza tallada y bordada a punto de cruz", "Carved gourd with cross-stitch embroidery"],
    dim: "Large: 17 in (43.18 cm); small: 11 in (27.94 cm)",
    description: [
      "Calabazas talladas a mano y bordadas en Yucatán, México. Flores de colores y colibríes realizados a punto de cruz recorren su superficie, sobre bases decoradas. Disponibles en tamaño grande de 17 pulgadas y pequeño de 11 pulgadas; la fotografía muestra ambos tamaños como referencia.",
      "Hand-carved and embroidered in Yucatán, Mexico, these gourd pieces feature colorful floral and hummingbird motifs in cross-stitch embroidery, with decorated bases. Available in large, 17-inch, and small, 11-inch, sizes; both are pictured for reference.",
    ],
    images: ["hummingbird-gourds-studio", "hummingbird-gourds-pair-edited", "hummingbird-gourds-detail-edited", "hummingbird-gourds-closeup-edited"].map(photo),
    published: true, availability: "on-request",
  },
];

export const GOLF_GALLERY = [1, 2, 3, 4, 5, 6].map(number => photo(`piece-21-0${number}`));

export function addGourdProducts(pieces: ManagedPiece[]): ManagedPiece[];
export function addGourdProducts(pieces: Piece[]): Piece[];
export function addGourdProducts(pieces: Piece[]): Piece[] {
  const next = pieces.map(piece => piece.id === "piece-21"
    ? { ...piece, images: [...new Set([...GOLF_GALLERY, ...(piece.images ?? [])])] }
    : structuredClone(piece));
  for (const source of GOURD_PRODUCTS) {
    const index = next.findIndex(piece => piece.id === source.id);
    if (index >= 0) {
      const updated = { ...next[index], ...structuredClone(source), availability: next[index].availability ?? source.availability };
      delete updated.model;
      next[index] = updated;
    } else {
      const necklaces = next.findIndex(piece => piece.id === "accessory-14" || piece.id === "accessory-15");
      next.splice(necklaces < 0 ? next.length : necklaces, 0, structuredClone(source));
    }
  }
  return next;
}
