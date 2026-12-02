import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MapPin, Calendar, ArrowRight, Utensils, Info } from "lucide-react";
import { getDestination, destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/destination-card";
import { PhotoGallery } from "@/components/photo-gallery";
import { MapView } from "@/components/map-view";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/destinacije/$slug")({
  loader: ({ params }) => {
    const d = getDestination(params.slug);
    if (!d) throw notFound();
    return d;
  },
  head: ({ loaderData }) =>
    seo(
      loaderData?.name ?? "Destinacija nije pronađena",
      loaderData?.intro ?? "Istražite hrvatske destinacije uz FRAN&HERC.",
    ),
  component: Detail,
});
function Detail() {
  const d = Route.useLoaderData();
  const related = destinations
    .filter((x) => x.region === d.region && x.slug !== d.slug)
    .slice(0, 4);
  return (
    <main className="pt-[88px] max-sm:pt-[72px]">
      <section className="detail-cover">
        <img src={d.image} alt={d.imageCaption} />
        <div className="hero-shade" />
        <h1>{d.name}</h1>
        <p className="absolute bottom-5 left-[7%] text-xs z-10">{d.imageCaption}</p>
      </section>
      <div className="section">
        <p className="eyebrow">
          <MapPin size={13} />
          {d.region} · {d.type}
        </p>
        <div className="prose-grid">
          <article>
            <h2>Dobro došli u {d.name}.</h2>
            <p>{d.intro}</p>
            <h2>Povijest koja živi.</h2>
            <p>{d.history}</p>
            <h2>Što posjetiti</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {d.sights.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <MapPin size={15} className="text-primary" />
                  {s}
                </li>
              ))}
            </ul>
            <h2>Prirodne ljepote</h2>
            <p>{d.nature}</p>
            <h2>Kulturna baština</h2>
            <p>{d.culture}</p>
            <h2>Što raditi</h2>
            <p>{d.activity}</p>
            <h2>Okusi koji se pamte</h2>
            <p>{d.food}</p>
            <p className="mt-8 text-xs">
              Prije posjeta provjerite dostupnost, raspored i uvjete obilaska na službenim
              stranicama pojedinog lokaliteta.
            </p>
            <a
              href={d.source}
              target="_blank"
              rel="noreferrer"
              className="text-primary text-xs underline mt-4 inline-block"
            >
              Dodatni turistički vodiči: Visit Croatia ↗
            </a>
          </article>
          <aside className="md:pt-7">
            <div className="border-y border-border py-6">
              <p className="eyebrow">
                <Calendar size={15} /> KADA POSJETITI
              </p>
              <p className="mt-3">{d.season}</p>
            </div>
            <div className="border-b border-border py-6">
              <p className="eyebrow">
                <Info size={15} /> JESTE LI ZNALI?
              </p>
              <p className="mt-3">{d.fact}</p>
            </div>
            <div className="py-6">
              <p className="eyebrow">
                <Utensils size={15} /> LOKALNI OKUSI
              </p>
              <p className="mt-3">{d.food}</p>
            </div>
            <Button asChild className="w-full">
              <Link to="/karta">
                Pronađi na karti <ArrowRight />
              </Link>
            </Button>
          </aside>
        </div>
        <h2 className="mt-16">Galerija destinacije i okolice</h2>
        <PhotoGallery
          photos={
            d.slug === "plitvice"
              ? [
                  { key: "plitvice", name: "Plitvički slapovi", category: "Priroda" },
                  { key: "plitvice-lake", name: "Plitvičko jezero", category: "Priroda" },
                  { key: "plitvice-winter", name: "Plitvička jezera zimi", category: "Priroda" },
                ]
              : [d, ...related.slice(0, 2)].map((x) => ({
                  key: x.slug,
                  name: x.imageCaption,
                  category: x.type,
                  url: x.image,
                }))
          }
        />
        <h2 className="mt-16">Lokacija</h2>
        <MapView selected={d} />
        <div className="section-heading mt-16">
          <div>
            <p className="eyebrow">JOŠ PRIČA IZ REGIJE</p>
            <h2>Blizu vašeg srca.</h2>
          </div>
        </div>
        <div className="destination-grid">
          {related.map((x) => (
            <DestinationCard key={x.slug} destination={x} />
          ))}
        </div>
      </div>
    </main>
  );
}
