import { addGourdProducts, GOURD_PRODUCTS } from "./gourd-products";
import { addNeutroHomeProducts, NEUTRO_HOME_DESIGNERS, WEARABLE_ART_CATEGORY } from "./neutro-home-products";
import { addSuperheroPlates, SUPERHERO_PORTRAITS } from "./superhero-plates";
import { updateRemainingOrraBags } from "./remaining-orra-bags";
import { updateSandraNecklaces } from "./sandra-necklaces";
import { HOLIDAY_PRODUCTS } from "./holiday-products";
import { separateMulticolorBear, positionMulticolorBear } from "./catalog-presentation-update";
import { DECORATIVE_TURTLE } from "./decorative-turtle";
import type { SiteContent, ManagedPiece } from "./cms-types";
import { CATALOG_ADDITIONS, CATALOG_NEW_PHOTOS } from "./catalog-additions";
import { applyProductUpdates } from "./catalog-variants";
import { artistOrigin, RANIA_DIAKOU } from "./artist-origins";
import { CYNTHIA_PADILLA, CYNTHIA_PRINT } from "./cynthia-padilla";

import { refineCatalog } from "./catalog-refinements";

export const CATALOG_VERSION = 29;

// A version marker lets subsequent CMS deletions and edits remain intentional.
function applyFirstRelease(document: SiteContent): SiteContent {
  if ((document.catalogVersion ?? 0) >= 1) return document;
  const next = structuredClone(document);
  const existingIds = new Set(next.pieces.map(piece => piece.id));
  for (const piece of CATALOG_ADDITIONS) {
    if (!existingIds.has(piece.id)) next.pieces.push({ ...structuredClone(piece),
      nameEn: piece.nameEn ?? piece.name, description: piece.description ?? ["", ""],
      images: piece.images ?? [], published: true, availability: "on-request",
    } as ManagedPiece);
  }
  for (const piece of next.pieces) {
    if (piece.id === "piece-23") piece.images = piece.images.filter(src => src !== "/images/catalog/piece-23-02.webp");
    const photos = CATALOG_NEW_PHOTOS[piece.id];
    if (!photos) continue;
    const wasMissingPhotographs = !piece.images.length;
    const onlyOriginalPhotos = piece.images.every(src => src.startsWith(`/images/catalog/${piece.id}-`));
    piece.images = [...new Set(onlyOriginalPhotos ? [...photos, ...piece.images] : [...piece.images, ...photos])];
    if (wasMissingPhotographs) piece.published = true;
  }
  for (const cat of [["acc", "Accesorios", "Accessories"], ["holiday", "The Holiday Edit", "The Holiday Edit"]] as [string, string, string][]) {
    if (!next.cats.some(current => current[0] === cat[0])) next.cats.push(cat);
  }
  next.images.acc ??= { src: "/images/catalog/accessory-01-01.webp", credit: "", href: "" };
  if (!next.designers.some(designer => designer.name === "Caroline Rovithi")) {
    next.designers.push({ id: "caroline-rovithi", name: "Caroline Rovithi", origin: "No especificado", disc: ["Arte y publicaciones", "Art and publications"] });
  }
  next.catalogVersion = 1;
  return next;
}

export function applyCatalogRelease(document: SiteContent): SiteContent {
  if ((document.catalogVersion ?? 0) >= CATALOG_VERSION) return document;
  const next = structuredClone(applyFirstRelease(document));
  if ((next.catalogVersion ?? 0) < 2) {
    next.pieces = applyProductUpdates(next.pieces);
    delete next.images["bear-multicolor"];
  }
  if ((next.catalogVersion ?? 0) < 3) {
    next.pieces = next.pieces.map(piece => ({ ...piece, origin: artistOrigin(piece.designer) ?? piece.origin }));
    next.designers = next.designers.map(designer => ({ ...designer, origin: artistOrigin(designer.name) ?? designer.origin }));
    if (!next.designers.some(designer => designer.name === "Sandra Roldán")) {
      next.designers.push({ id: "sandra-roldan", name: "Sandra Roldán", origin: "Colombia", disc: ["Artista", "Artist"] });
    }
  }
  if ((next.catalogVersion ?? 0) < 4 && !next.pieces.some(piece => piece.id === CYNTHIA_PRINT.id)) next.pieces.push(structuredClone(CYNTHIA_PRINT));
  if ((next.catalogVersion ?? 0) < 4 && !next.designers.some(designer => designer.id === CYNTHIA_PADILLA.id || designer.name === CYNTHIA_PADILLA.name)) next.designers.push(structuredClone(CYNTHIA_PADILLA));
  if ((next.catalogVersion ?? 0) < 5) next.pieces = refineCatalog(next.pieces);
  if ((next.catalogVersion ?? 0) < 6 && !next.designers.some(designer => designer.id === RANIA_DIAKOU.id || designer.name === RANIA_DIAKOU.name)) next.designers.push(structuredClone(RANIA_DIAKOU));
  if ((next.catalogVersion ?? 0) < 7 && !next.pieces.some(piece => piece.id === DECORATIVE_TURTLE.id)) next.pieces.push(structuredClone(DECORATIVE_TURTLE));
  if ((next.catalogVersion ?? 0) < 8) {
    const turtle = next.pieces.find(piece => piece.id === DECORATIVE_TURTLE.id);
    if (turtle) turtle.published = false;
  }
  if ((next.catalogVersion ?? 0) < 9) {
    // Preserve CMS photos, availability and publication state while updating confirmed bag data.
    const bags = new Map(CATALOG_ADDITIONS.filter(piece => piece.designer === "ORRA").map(piece => [piece.id, piece]));
    next.pieces = next.pieces.map(piece => {
      const bag = bags.get(piece.id);
      if (!bag) return piece;
      return { ...piece, name: bag.name, nameEn: bag.nameEn ?? bag.name,
        designer: bag.designer, origin: bag.origin, mat: bag.mat, dim: bag.dim,
        description: bag.description ?? ["", ""] };
    });
  }
  if ((next.catalogVersion ?? 0) < 10) next.pieces = separateMulticolorBear(next.pieces);
  if ((next.catalogVersion ?? 0) < 11) {
    for (const piece of HOLIDAY_PRODUCTS) {
      if (!next.pieces.some(existing => existing.id === piece.id)) next.pieces.push(structuredClone(piece));
    }
    next.pieces = updateSandraNecklaces(next.pieces);
    next.images.holiday ??= { src: HOLIDAY_PRODUCTS[0].images[0], credit: "", href: "" };
  }
  if ((next.catalogVersion ?? 0) < 12) next.pieces = updateRemainingOrraBags(next.pieces);
  if ((next.catalogVersion ?? 0) < 13) {
    next.pieces = next.pieces.map(piece => ["accessory-03", "accessory-06"].includes(piece.id) ? updateRemainingOrraBags([piece])[0] : piece);
    next.pieces = positionMulticolorBear(next.pieces);
  }
  if ((next.catalogVersion ?? 0) < 14) {
    const retired = new Set(["holiday-nutcracker-red", "holiday-nutcracker-ivory", "holiday-nutcracker-metallic-red"]);
    next.pieces = next.pieces.filter(piece => !retired.has(piece.id)).map(piece => {
      const updated = HOLIDAY_PRODUCTS.find(source => source.id === piece.id);
      if (!updated) return piece;
      return { ...piece, name: updated.name, nameEn: updated.nameEn,
        mat: updated.mat, origin: updated.origin, description: updated.description,
        images: [...new Set([...updated.images, ...piece.images])] };
    });
    for (const id of retired) delete next.images[id];
  }
  if ((next.catalogVersion ?? 0) < 15) {
    const whites = next.pieces.find(piece => piece.id === "holiday-white-nutcracker-trio");
    if (whites) {
      const source = HOLIDAY_PRODUCTS.find(piece => piece.id === whites.id)!;
      whites.dim = source.dim;
      whites.description = structuredClone(source.description);
    }
  }
  if ((next.catalogVersion ?? 0) < 16) next.pieces = next.pieces.map(piece => piece.id === "accessory-03" ? updateRemainingOrraBags([piece])[0] : piece);
  if ((next.catalogVersion ?? 0) < 17) {
    next.pieces = next.pieces.map(piece => {
      if (!["holiday-nutcracker-gold", "holiday-crowned-gold", "holiday-white-nutcracker-trio"].includes(piece.id)) return piece;
      const source = HOLIDAY_PRODUCTS.find(source => source.id === piece.id);
      if (!source) return piece;
      return { ...piece, dim: source.dim, origin: source.origin, description: structuredClone(source.description) };
    });
  }
  if ((next.catalogVersion ?? 0) < 18) {
    const tall = next.pieces.find(piece => piece.id === "holiday-nutcracker-antique-gold");
    if (tall) {
      const source = HOLIDAY_PRODUCTS.find(piece => piece.id === tall.id)!;
      tall.dim = source.dim; tall.origin = source.origin;
      tall.images = [...new Set([...tall.images, ...source.images])];
      tall.description = structuredClone(source.description);
    }
  }
  if ((next.catalogVersion ?? 0) < 19) {
    next.pieces = next.pieces.filter(piece => piece.id !== "holiday-crowned-gold");
    delete next.images["holiday-crowned-gold"];
    const trio = next.pieces.find(piece => piece.id === "holiday-white-nutcracker-trio");
    if (trio) {
      const source = HOLIDAY_PRODUCTS.find(piece => piece.id === trio.id)!;
      trio.images = [...new Set([...trio.images, ...source.images])];
      trio.description = structuredClone(source.description);
    }
  }
  if ((next.catalogVersion ?? 0) < 20) {
    next.pieces = addSuperheroPlates(next.pieces);
    next.designers = next.designers.map(designer => designer.id === "d8"
      ? { ...designer, name: "Carlos Gunter", origin: "San Miguel de Allende, México" }
      : designer);
  }
  if ((next.catalogVersion ?? 0) < 21) {
    const ids = new Set(["piece-18", "superhero-wonder-woman", "superhero-batman", "superhero-hulk"]);
    next.pieces = next.pieces.map(piece => ids.has(piece.id)
      ? { ...piece, name: "Super Hero Collection", nameEn: "Super Hero Collection" }
      : piece);
  }
  if ((next.catalogVersion ?? 0) < 22) {
    next.pieces = next.pieces.map(piece => {
      const portrait = SUPERHERO_PORTRAITS.find(source => source.id === piece.id);
      return portrait ? { ...piece, description: structuredClone(portrait.description) } : piece;
    });
  }
  if ((next.catalogVersion ?? 0) < 23) {
    const replacements = new Set(["superhero-wonder-woman", "superhero-batman"]);
    next.pieces = next.pieces.map(piece => {
      if (!replacements.has(piece.id)) return piece;
      const source = SUPERHERO_PORTRAITS.find(source => source.id === piece.id)!;
      return { ...piece, images: [...source.images] };
    });
  }
  if ((next.catalogVersion ?? 0) < 23 && !next.pieces.some(piece => piece.id === "superhero-classical-portrait")) {
    const source = SUPERHERO_PORTRAITS.find(piece => piece.id === "superhero-classical-portrait")!;
    const necklaces = next.pieces.findIndex(piece => piece.id === "accessory-14" || piece.id === "accessory-15");
    next.pieces.splice(necklaces < 0 ? next.pieces.length : necklaces, 0, structuredClone(source));
  }
  if ((next.catalogVersion ?? 0) < 24) {
    next.images.holiday = { src: "/images/catalog/holiday-white-nutcracker-trio-01.webp", credit: "", href: "" };
  }
  if ((next.catalogVersion ?? 0) < 25) {
    const colorPortraits = new Set(["superhero-wonder-woman", "superhero-batman", "superhero-classical-portrait"]);
    next.pieces = next.pieces.map(piece => {
      if (!colorPortraits.has(piece.id)) return piece;
      const source = SUPERHERO_PORTRAITS.find(source => source.id === piece.id)!;
      return { ...piece, images: [...source.images] };
    });
  }
  if ((next.catalogVersion ?? 0) < 26) {
    const golf = next.pieces.find(piece => piece.id === "piece-21");
    if (golf) {
      golf.images = [
        "/images/catalog/piece-21-03.webp",
        "/images/catalog/piece-21-04.webp",
        "/images/catalog/piece-21-05.webp",
        "/images/catalog/piece-21-06.webp",
      ];
    }
  }
  if ((next.catalogVersion ?? 0) < 27) next.pieces = addGourdProducts(next.pieces);
  if ((next.catalogVersion ?? 0) < 28) {
    next.pieces = next.pieces.map(piece => {
      const source = GOURD_PRODUCTS.find(source => source.id === piece.id);
      return source ? { ...piece, images: [...source.images] } : piece;
    });
  }
  if ((next.catalogVersion ?? 0) < 29) {
    next.cats = next.cats.map(cat => cat[0] === WEARABLE_ART_CATEGORY[0] ? [...WEARABLE_ART_CATEGORY] as [string, string, string] : cat);
    next.pieces = addNeutroHomeProducts(next.pieces);
    for (const designer of NEUTRO_HOME_DESIGNERS) {
      if (!next.designers.some(current => current.id === designer.id || current.name === designer.name)) next.designers.push(structuredClone(designer));
    }
  }
  next.catalogVersion = CATALOG_VERSION;
  return next;
}
