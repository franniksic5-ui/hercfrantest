import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { MapView } from "@/components/map-view";
import { Button } from "@/components/ui/button";
import { categories, type Destination } from "@/data/destinations";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/karta")({
  head: () =>
    seo(
      "Interaktivna karta Hrvatske",
      "Istražite Hrvatsku na interaktivnoj karti s 3D terenom, gradovima, otocima i parkovima.",
    ),
  component: MapPage,
});
function MapPage() {
  const [type, setType] = useState("");
  const [selected, setSelected] = useState<Destination>();
  return (
    <main className="section page-top">
      <p className="eyebrow">
        <MapPin size={14} /> KARTA OTKRIĆA
      </p>
      <h1 className="page-title">Hrvatska iz nove perspektive.</h1>
      <p className="section-intro">Odaberite svoju sljedeću destinaciju.</p>
      <div className="filter-row">
        <Button variant={!type ? "default" : "outline"} onClick={() => setType("")}>
          Sve lokacije
        </Button>
        {categories.map((c) => (
          <Button key={c} variant={type === c ? "default" : "outline"} onClick={() => setType(c)}>
            {c}
          </Button>
        ))}
      </div>
      <MapView type={type} onSelect={setSelected} />
      {selected && (
        <div className="mt-6 flex flex-wrap justify-between gap-6 items-center border-b border-border pb-6">
          <div>
            <p className="eyebrow">{selected.region}</p>
            <h2>{selected.name}</h2>
            <p className="section-intro">{selected.sights.join(" · ")}</p>
          </div>
          <div className="flex gap-3">
            <Button asChild>
              <Link to="/destinacije/$slug" params={{ slug: selected.slug }}>
                Saznaj više <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a
                href={`https://www.openstreetmap.org/?mlat=${selected.lat}&mlon=${selected.lng}#map=13/${selected.lat}/${selected.lng}`}
                target="_blank"
                rel="noreferrer"
              >
                Istraži lokaciju <MapPin />
              </a>
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
