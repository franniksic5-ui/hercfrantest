import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { photo } from "@/data/destinations";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/o-nama")({
  head: () =>
    seo(
      "Upoznajte FRAN&HERC",
      "Naša je misija približiti hrvatske prirodne ljepote, gradove i kulturnu baštinu svakome tko želi istraživati.",
    ),
  component: About,
});
function About() {
  return (
    <main className="section page-top">
      <p className="eyebrow">
        <Compass size={14} /> LJUBAV PREMA HRVATSKOJ
      </p>
      <h1 className="page-title">Upoznajte FRAN&HERC.</h1>
      <p className="section-intro max-w-3xl text-base">
        FRAN&HERC je turistički projekt posvećen istraživanju, predstavljanju i promoviranju
        prirodnih ljepota, gradova i kulturne baštine Hrvatske. Naša je misija približiti turističke
        destinacije svima koji žele upoznati Hrvatsku na zanimljiv, moderan i interaktivan način.
      </p>
      <img
        className="w-full h-96 object-cover rounded-lg my-12"
        src={photo("dubrovnik")}
        alt="Dubrovačka povijesna jezgra uz Jadransko more"
      />
      <div className="grid md:grid-cols-3 gap-10 mb-12">
        {[
          [
            "Naša inspiracija",
            "Mjesta koja nas iznenade, priče koje nas povežu i putovanja kojih se sjećamo.",
          ],
          [
            "Naša Hrvatska",
            "Od istarskih obala do slavonskih ravnica, svaka regija ima svoj glas i svoj karakter.",
          ],
          [
            "Naša misija",
            "Približiti prirodu i baštinu kroz stvarne informacije, fotografije i znatiželju.",
          ],
        ].map(([title, copy]) => (
          <div key={title} className="border-t border-border pt-6">
            <h2 className="text-2xl">{title}</h2>
            <p className="section-intro">{copy}</p>
          </div>
        ))}
      </div>
      <Button asChild>
        <Link to="/kontakt">
          Javite nam se <ArrowRight />
        </Link>
      </Button>
    </main>
  );
}
