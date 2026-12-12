import type { ManagedPiece } from "./cms-types";
import type { Piece } from "./site-data";

const photo = (name: string) => `/images/catalog/${name}.webp`;

export const WEARABLE_ART_CATEGORY: [string, string, string] = ["acc", "Wearable Art", "Wearable Art"];

export const NEUTRO_HOME_DESIGNERS = [
  { id: "neutro-home", name: "Neutro Home", origin: "Yucatán, México", disc: ["Objetos tejidos a mano", "Handwoven objects"] as [string, string] },
  { id: "jambo-collections", name: "JAMBO Collections", origin: "Bélgica", disc: ["Colecciones de iluminación", "Lighting collections"] as [string, string] },
];

export const NEUTRO_HOME_PRODUCTS: ManagedPiece[] = [
  {
    id: "neutro-home-tassel-lamp", name: "Lámpara de mesa tejida con borlas", nameEn: "Handwoven Tassel Table Lamp",
    cat: "esc", designer: "Neutro Home", origin: "Yucatán, México",
    mat: ["Nailon tejido a mano; pantalla redonda", "Handwoven nylon; round shade"],
    dim: "H 27.6 in (70 cm); Ø 11.8 in (30 cm)",
    description: [
      "Lámpara de mesa tejida a mano en Yucatán por Neutro Home. Su pantalla redonda y su nudo trenzado rematan en una borla de hilos. Altura de 27 pulgadas (70 cm) y diámetro de 11.8 pulgadas (30 cm). Disponible en una amplia carta de 44 colores; las fotografías muestran coral, camel, crema y rojo, y la carta de colores se incluye como referencia.",
      "Hand woven in Yucatán by Neutro Home. A round shade and a braided knot finish in a tassel of woven threads. Height 27 in (70 cm); diameter 11.8 in (30 cm). Available in a 44-color range; photographs show coral, camel, cream and red, and the color chart is included for reference.",
    ],
    images: ["neutro-home-lamp-coral", "neutro-home-lamp-tan", "neutro-home-lamp-cream", "neutro-home-lamp-red", "neutro-home-lamp-colors"].map(photo),
    published: true, availability: "on-request",
  },
  {
    id: "wearable-art-heart", name: "Corazón de cerámica con chaquira", nameEn: "Beaded Ceramic Heart",
    cat: "acc", designer: "", origin: "No especificado",
    mat: ["Cerámica negra bruñida con chaquira", "Burnished black ceramic with beadwork"],
    dim: "6 × 4 in (15.24 × 10.16 cm)",
    description: [
      "Corazón escultórico en cerámica negra bruñida, con superficie calada y un panel de chaquira que cubre la parte inferior. Pieza de Wearable Art de 6 × 4 pulgadas.",
      "A sculptural heart in burnished black ceramic with an openwork surface and a panel of beadwork across the lower half. A Wearable Art piece measuring 6 × 4 inches.",
    ],
    images: ["wearable-art-heart-01", "wearable-art-heart-02"].map(photo),
    published: true, availability: "on-request",
  },
];

export function addNeutroHomeProducts(pieces: ManagedPiece[]): ManagedPiece[];
export function addNeutroHomeProducts(pieces: Piece[]): Piece[];
export function addNeutroHomeProducts(pieces: Piece[]): Piece[] {
  const next = pieces.map(piece => structuredClone(piece));
  for (const source of NEUTRO_HOME_PRODUCTS) {
    if (next.some(piece => piece.id === source.id)) continue;
    const necklaces = next.findIndex(piece => piece.id === "accessory-14" || piece.id === "accessory-15");
    next.splice(necklaces < 0 ? next.length : necklaces, 0, structuredClone(source));
  }
  return next;
}
