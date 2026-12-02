import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { destinations, regions, categories, matchesDestination } from "@/data/destinations";
import { DestinationCard } from "@/components/destination-card";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/destinacije/")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { q?: string; regija?: string; vrsta?: string } => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["regija"] === "string" ? { regija: search["regija"] } : {}),
    ...(typeof search["vrsta"] === "string" ? { vrsta: search["vrsta"] } : {}),
  }),
  head: () =>
    seo(
      "Destinacije",
      "Istražite hrvatske gradove, otoke i nacionalne parkove. Pronađite svoje sljedeće putovanje.",
    ),
  component: Destinations,
});
function Destinations() {
  const search = Route.useSearch();
  const [q, setQ] = useState(search.q ?? "");
  const [region, setRegion] = useState(search.regija ?? "");
  const [type, setType] = useState(search.vrsta ?? "");
  const list = destinations.filter((d) => matchesDestination(d, q, region, type));
  return (
    <main className="section page-top">
      <p className="eyebrow">
        <SlidersHorizontal size={14} /> VAŠA SLJEDEĆA PRIČA
      </p>
      <h1 className="page-title">Otkrijte svoje mjesto.</h1>
      <p className="section-intro">
        Od skrivenih uvala do gradova bogate povijesti — Hrvatska ima priču za svakoga.
      </p>
      <div className="filter-row">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-3.5 text-muted-foreground" size={18} />
          <input
            className="filter-input pl-10"
            aria-label="Pretraži destinacije"
            placeholder="Grad, otok, park ili znamenitost…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            list="destination-suggestions"
          />
          <datalist id="destination-suggestions">
            {destinations.map((d) => (
              <option key={d.slug} value={d.name} />
            ))}
          </datalist>
        </div>
        <select
          className="filter-input max-w-56"
          aria-label="Regija"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="">Sve regije</option>
          {regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <select
          className="filter-input max-w-56"
          aria-label="Vrsta destinacije"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Sve destinacije</option>
          {categories.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        {(q || region || type) && (
          <Button
            variant="outline"
            onClick={() => {
              setQ("");
              setRegion("");
              setType("");
            }}
          >
            Očisti filtre
          </Button>
        )}
      </div>
      <p className="text-xs text-muted-foreground mb-6">{list.length} destinacija</p>
      <div className="destination-grid">
        {list.map((d) => (
          <DestinationCard key={d.slug} destination={d} />
        ))}
      </div>
      {!list.length && (
        <div className="py-20 text-center">
          <h2>Nismo pronašli destinaciju.</h2>
          <p className="section-intro mx-auto">Pokušajte s drugim nazivom ili uklonite filtre.</p>
        </div>
      )}
    </main>
  );
}
