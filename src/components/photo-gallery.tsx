import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { photo } from "@/data/destinations";
export interface GalleryPhoto {
  key: string;
  name: string;
  category: string;
  url?: string;
}
export const galleryPhotos: GalleryPhoto[] = [
  { key: "dubrovnik", name: "Dubrovnik — kamene zidine uz more", category: "Povijesni gradovi" },
  { key: "plitvice", name: "Plitvička jezera — sedreni slapovi", category: "Jezera i rijeke" },
  { key: "rovinj", name: "Rovinj — stara jezgra", category: "Povijesni gradovi" },
  { key: "split", name: "Split — grad i Dioklecijanova palača", category: "Kulturna baština" },
  { key: "brac", name: "Brač — otočna obala", category: "More i plaže" },
  { key: "kornati", name: "Kornati — kameni otočni krajolik", category: "Otoci" },
  { key: "krka", name: "Krka — slapovi i rijeka", category: "Nacionalni parkovi" },
  { key: "paklenica", name: "Paklenica — krajolik južnog Velebita", category: "Planine" },
  { key: "baranja", name: "Baranja — priroda kontinentalne Hrvatske", category: "Hrvatska sela" },
  { key: "hvar", name: "Hvar — otočna luka", category: "Otoci" },
  { key: "pula", name: "Pula — rimska Arena", category: "Kulturna baština" },
  { key: "mljet", name: "Mljet — jezera i otočić", category: "Nacionalni parkovi" },
  { key: "opatija", name: "Opatija — kvarnerska rivijera", category: "More i plaže" },
  { key: "vis", name: "Vis — pogled na otok", category: "Otoci" },
  { key: "zadar", name: "Zadar — povijesni poluotok", category: "Povijesni gradovi" },
  { key: "brijuni", name: "Brijuni — otočni park", category: "Nacionalni parkovi" },
];
export function PhotoGallery({ photos = galleryPhotos }: { photos?: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? undefined : photos[index];
  useEffect(() => {
    if (index === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", key);
    };
  }, [index, photos.length]);
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((p, i) => (
          <Button
            key={p.key}
            variant="ghost"
            className="photo-tile p-0 h-auto block relative overflow-hidden rounded-lg"
            onClick={() => setIndex(i)}
            aria-label={`Otvori fotografiju: ${p.name}`}
          >
            <img
              src={p.url ?? photo(p.key)}
              alt={p.name}
              loading="lazy"
              className="w-full aspect-[1.4] object-cover"
            />
            <span className="absolute bottom-0 inset-x-0 bg-foreground/65 text-hero-foreground p-4 text-left text-xs whitespace-normal">
              {p.name}
            </span>
            <Expand size={18} className="absolute top-3 right-3 text-hero-foreground" />
          </Button>
        ))}
      </div>
      {selected && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          onClick={() => setIndex(null)}
        >
          <Button
            variant="hero"
            size="icon"
            autoFocus
            className="absolute top-5 right-5"
            aria-label="Zatvori fotografiju"
            onClick={() => setIndex(null)}
          >
            <X />
          </Button>
          <Button
            variant="hero"
            size="icon"
            className="absolute left-3"
            aria-label="Prethodna fotografija"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
            }}
          >
            <ChevronLeft />
          </Button>
          <img
            src={selected.url ?? photo(selected.key)}
            alt={selected.name}
            onClick={(e) => e.stopPropagation()}
          />
          <Button
            variant="hero"
            size="icon"
            className="absolute right-3"
            aria-label="Sljedeća fotografija"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((i) => (i === null ? null : (i + 1) % photos.length));
            }}
          >
            <ChevronRight />
          </Button>
          <p className="absolute bottom-6 text-sm text-center px-4">
            {selected.name} · {(index ?? 0) + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
