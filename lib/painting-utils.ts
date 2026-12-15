// Small helpers shared by server and client components.
// Kept free of data imports so client bundles stay small.

type Named = { src: string; title: string; medium?: string | null };

/** Anchor id for a painting on its series page, from its image file name. */
export function paintingId(p: Pick<Named, "src">) {
  return p.src.split("/").pop()!.replace(/\.[^.]+$/, "");
}

export function paintingAlt(p: Named) {
  return [p.title, p.medium?.toLowerCase(), "painting by Michelle R. Wilson"]
    .filter(Boolean)
    .join(", ");
}
