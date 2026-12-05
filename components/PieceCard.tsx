"use client";

import Image from "next/image";
import Link from "next/link";
import type { Piece } from "@/lib/site-data";
import { useSiteData } from "@/lib/site-content-context";
import { useLanguage } from "@/lib/language-context";
import { catalogText, catalogAttribution } from "@/lib/catalog-language";

export default function PieceCard({ piece, showCat = true }: { piece: Piece; showCat?: boolean }) {
  const { lang, t } = useLanguage();
  const { IMG, catName } = useSiteData();
  const img = IMG[piece.id];
  const name = catalogText(lang === "en" && piece.nameEn ? piece.nameEn : piece.name, lang);

  return (
    <Link
      href={`/piezas/${piece.id}`}
      className="ck-piece-card"
      style={{ display: "flex", flexDirection: "column", gap: 14, cursor: "pointer" }}
    >
      <div style={{ position: "relative", aspectRatio: "4/5", background: "var(--ck-sand)", overflow: "hidden" }}>
        {img && (
          <Image
            src={img.src}
            alt={name}
            fill
            sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
            style={{ objectFit: ["piece-21", "decorative-turtle", "whale-gourd", "hummingbird-gourds"].includes(piece.id) ? "contain" : "cover" }}
          />
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "var(--font-serif)", fontSize: 28, lineHeight: 1.1 }}>{name}</span>
        {showCat && (
          <span
            className="font-[family-name:var(--font-label)]"
            style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ck-muted)", maxWidth: "100%", overflowWrap: "anywhere" }}
          >
            {catName(lang, piece.cat, t.all)}
          </span>
        )}
      </div>
      <span
        className="font-[family-name:var(--font-label)]"
        style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ck-muted)" }}
      >
        {catalogAttribution(piece.designer, piece.origin, lang)}
      </span>
    </Link>
  );
}
