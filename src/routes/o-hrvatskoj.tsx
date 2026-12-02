import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Sparkles, ArrowUpRight } from "lucide-react";
import { destinations, regions, photo } from "@/data/destinations";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/o-hrvatskoj")({
  head: () =>
    seo(
      "O Hrvatskoj — regije i zanimljivosti",
      "Upoznajte osam hrvatskih regija, kulturnu baštinu i zanimljive priče o Hrvatskoj.",
    ),
  component: AboutCroatia,
});
const regionCopy: Record<string, string> = {
  Dalmacija: "Kameni gradovi, mediteranski otoci i planine koje se susreću s morem.",
  Istra: "Rimska baština, slikovite obale i brežuljci s vinogradima i maslinicima.",
  Kvarner: "Elegantna rivijera, otočni svijet i susret mora s planinama.",
  Lika: "Sedrena jezera, otvorena polja i prostranstva Velebita.",
  "Gorski kotar": "Šume, planinska jezera i mir goranskih naselja.",
  "Središnja Hrvatska": "Glavni grad, barokna središta i rijeke koje povezuju povijest i prirodu.",
  Slavonija: "Riječne obale, barokni gradovi, konjička tradicija i snažni domaći okusi.",
  Baranja: "Poplavne šume, vinske ceste i raznolikost prirode između Drave i Dunava.",
};
const regionPhoto: Record<string, string> = {
  Dalmacija: "dubrovnik",
  Istra: "rovinj",
  Kvarner: "opatija",
  Lika: "plitvice",
  "Gorski kotar": "gorski-kotar",
  "Središnja Hrvatska": "zagreb",
  Slavonija: "vukovar",
  Baranja: "baranja",
};
function AboutCroatia() {
  return (
    <main className="section page-top">
      <p className="eyebrow">
        <Compass size={14} /> MALA ZEMLJA. VELIKE PRIČE.
      </p>
      <h1 className="page-title">Hrvatska, regiju po regiju.</h1>
      <p className="section-intro mb-8">
        Između srednje Europe i Mediterana, Hrvatska povezuje različite krajolike, običaje i okuse.
      </p>
      <div className="grid md:grid-cols-2 gap-8">
        {regions.map((r) => (
          <Link
            to="/destinacije"
            search={{ regija: r }}
            key={r}
            className="grid grid-cols-[130px_1fr] sm:grid-cols-[180px_1fr] gap-6 border-b border-border pb-6"
          >
            <img
              src={photo(regionPhoto[r] ?? "dubrovnik")}
              alt={`Inspiracija za ${r}`}
              className="w-full h-40 object-cover rounded-md"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">
                {destinations.filter((d) => d.region === r).length} DESTINACIJA
              </p>
              <h2 className="text-2xl">{r}</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">{regionCopy[r]}</p>
              <ArrowUpRight size={17} className="text-primary mt-3" />
            </div>
          </Link>
        ))}
      </div>
      <div className="section-heading mt-16">
        <div>
          <p className="eyebrow">
            <Sparkles size={14} /> HRVATSKA IZA RAZGLEDNICA
          </p>
          <h2>Jeste li znali?</h2>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {["brac", "vis", "rovinj", "hvar", "plitvice", "vukovar"].map((s) => {
          const d = destinations.find((x) => x.slug === s);
          return d ? (
            <Link
              to="/destinacije/$slug"
              params={{ slug: s }}
              key={s}
              className="border-b border-border pb-6"
            >
              <img
                src={d.image}
                alt={d.imageCaption}
                className="w-full aspect-[1.6] object-cover rounded-md"
                loading="lazy"
              />
              <h3 className="text-2xl my-4">{d.name}</h3>
              <p className="section-intro">{d.fact}</p>
            </Link>
          ) : null;
        })}
      </div>
    </main>
  );
}
