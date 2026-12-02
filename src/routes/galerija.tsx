import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Camera } from "lucide-react";
import { PhotoGallery, galleryPhotos } from "@/components/photo-gallery";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/galerija")({
  head: () =>
    seo(
      "Galerija Hrvatske",
      "Fotografsko putovanje kroz hrvatske obale, povijesne gradove, otoke i nacionalne parkove.",
    ),
  component: Gallery,
});
function Gallery() {
  const [category, setCategory] = useState("");
  return (
    <main className="section page-top">
      <p className="eyebrow">
        <Camera size={14} /> TISUĆU POGLEDA. JEDNA HRVATSKA.
      </p>
      <h1 className="page-title">Ljepota u svakom kadru.</h1>
      <p className="section-intro">
        Od boje mora do tišine šuma — prizori koji pričaju sami za sebe.
      </p>
      <div className="filter-row">
        <Button variant={!category ? "default" : "outline"} onClick={() => setCategory("")}>
          Sve fotografije
        </Button>
        {[...new Set(galleryPhotos.map((p) => p.category))].map((c) => (
          <Button
            key={c}
            variant={category === c ? "default" : "outline"}
            onClick={() => setCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>
      <PhotoGallery photos={galleryPhotos.filter((p) => !category || p.category === category)} />
      <p className="text-xs text-muted-foreground mt-8">
        Fotografski izvori: Unsplash (Dubrovnik), Visit Croatia (ostale destinacije).
      </p>
    </main>
  );
}
