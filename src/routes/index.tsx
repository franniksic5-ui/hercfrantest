import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Mountain,
  Waves,
  Landmark,
  Route as RouteIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { DestinationCard } from "@/components/destination-card";
import { destinations, featured, photo, regions, categories } from "@/data/destinations";
import { seo } from "@/lib/seo";
import { withBase } from "@/lib/site-base";
import dubrovnikVideo from "@/assets/dubrovnik_video_silent.mp4.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Otkrij Hrvatsku. Doživi njezinu ljepotu.",
      "FRAN&HERC — hrvatski gradovi, prirodne ljepote, interaktivna karta i putovanje Hrvatskom kroz kviz.",
    ),
  component: Home,
});
function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("");
  const [type, setType] = useState("");
  return (
    <main>
      <section className="hero">
        <img
          className="hero-photo"
          src={photo("dubrovnik")}
          alt="Dubrovačke zidine i stara luka uz Jadransko more"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">
            <span className="h-px w-8 bg-hero-foreground/60" /> JEDNA ZEMLJA. BEZBROJ DOŽIVLJAJA.{" "}
            <span className="h-px w-8 bg-hero-foreground/60" />
          </p>
          <h1 aria-label="FRAN&HERC">
            {"FRAN&HERC".split("").map((c, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={c === "&" ? "hero-letter amp" : "hero-letter"}
                style={{ animationDelay: `${0.3 + i * 0.08}s` }}
              >
                {c}
              </span>
            ))}
          </h1>
          <p className="hero-slogan">Otkrij Hrvatsku. Doživi njezinu ljepotu.</p>
          <p className="hero-copy">
            Od kristalno čistog Jadranskog mora do veličanstvenih planina
            <br className="hidden sm:block" /> i povijesnih gradova — istraži Hrvatsku na potpuno
            nov način.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Button asChild variant="travel" size="lg" className="cta-shine h-12 text-[10px] px-7">
              <Link to="/destinacije">
                <Compass /> ISTRAŽI HRVATSKU <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg" className="h-12 text-[10px] px-7">
              <Link to="/kviz">
                <RouteIcon /> KRENI NA PUTOVANJE
              </Link>
            </Button>
          </div>
        </motion.div>
        <div className="hero-bottom">
          <div className="location">
            <MapPin size={16} />
            <span>
              Dubrovnik, Dalmacija
              <br />
              <span className="opacity-60 text-[9px]">Biser Jadrana · Hrvatska</span>
            </span>
          </div>
          <a
            href="#inspiracija"
            aria-label="Pomakni do inspiracije"
            className="flex items-center gap-3"
          >
            OTKRIJ VIŠE <ArrowDown size={16} />
          </a>
          <span className="hidden sm:block opacity-70">
            01 <span className="mx-3">──────</span> 04
          </span>
        </div>
      </section>
      <form
        className="search-dock"
        onSubmit={(e) => {
          e.preventDefault();
          void navigate({ to: "/destinacije", search: { q, regija: region, vrsta: type } });
        }}
      >
        <div className="search-field">
          <label htmlFor="home-search" className="flex gap-2">
            <MapPin size={12} /> KAMO ŽELITE PUTOVATI?
          </label>
          <input
            id="home-search"
            placeholder="Pronađite svoju savršenu destinaciju"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            list="home-suggestions"
          />
          <datalist id="home-suggestions">
            {destinations.map((d) => (
              <option key={d.slug} value={d.name} />
            ))}
          </datalist>
        </div>
        <div className="search-field">
          <label htmlFor="home-region">REGIJA</label>
          <select id="home-region" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">Sve regije</option>
            {regions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="search-field">
          <label htmlFor="home-type">VAŠ DOŽIVLJAJ</label>
          <select id="home-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Sve vrste destinacija</option>
            {categories.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <Button type="submit" className="h-11 text-xs">
          <Search size={15} />
          <span className="hidden sm:block">Pronađi destinaciju</span>
        </Button>
      </form>
      <section className="section" id="inspiracija">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Sparkles size={13} /> INSPIRACIJA ZA VAŠE PUTOVANJE
            </p>
            <h2>Mjesta koja ostaju u srcu.</h2>
            <p className="section-intro">
              Upoznajte destinacije zbog kojih ćete se uvijek poželjeti vratiti.
            </p>
          </div>
          <Button asChild variant="link" className="text-xs p-0">
            <Link to="/destinacije">
              Sve destinacije <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="destination-grid">
          {featured.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>
      <section className="band">
        <div className="section">
          <div className="grid md:grid-cols-[minmax(0,1fr)_auto] gap-12 items-center">
            <div className="min-w-0">
              <p className="eyebrow">
                <MapPin size={14} /> DUBROVNIK U POKRETU
              </p>
              <h2>Prošetajte starom jezgrom.</h2>
              <p className="section-intro mb-6">
                Kratka videopriča o Dubrovniku — crveni krovovi, kamene ulice i pogled na otvoreno
                more.
              </p>
              <Button asChild>
                <Link to="/destinacije/$slug" params={{ slug: "dubrovnik" }}>
                  Otkrij Dubrovnik <ArrowRight />
                </Link>
              </Button>
            </div>
            <video
              className="w-full max-w-[340px] mx-auto aspect-[9/16] rounded-lg object-cover bg-foreground shadow-lg"
              src={withBase(dubrovnikVideo.url)}
              poster={photo("dubrovnik")}
              controls
              muted
              playsInline
              preload="metadata"
              aria-label="Video o Dubrovniku"
            />
          </div>
        </div>
      </section>
      <section className="band">
        <div className="section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <Compass size={14} /> HRVATSKA NA VAŠ NAČIN
              </p>
              <h2>Pronađite svoj doživljaj.</h2>
              <p className="section-intro">
                More, priroda, kultura ili nova avantura — kamo vas vodi znatiželja?
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Waves, name: "More i otoci", type: "Otoci" },
              { icon: Mountain, name: "U zagrljaju prirode", type: "Nacionalni parkovi" },
              { icon: Landmark, name: "Tragovima povijesti", type: "Povijesne znamenitosti" },
              { icon: RouteIcon, name: "Vrijeme za avanturu", type: "Avanture" },
            ].map((x) => (
              <Link
                key={x.type}
                to="/destinacije"
                search={{ vrsta: x.type }}
                className="py-6 border-b border-primary/25 group"
              >
                <x.icon size={28} className="text-primary mb-5" />
                <h3 className="text-xl">{x.name}</h3>
                <span className="text-xs text-muted-foreground mt-3 flex justify-between">
                  Istraži doživljaj <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow">
              <MapPin size={14} /> VAŠA KARTA OTKRIĆA
            </p>
            <h2>
              Cijela Hrvatska.
              <br />
              Na dohvat ruke.
            </h2>
            <p className="section-intro mb-6">
              Od istarskih brežuljaka do dalmatinskih otoka, od velebitskih vrhova do slavonskih
              ravnica. Pronađite mjesta koja vas zovu.
            </p>
            <Button asChild>
              <Link to="/karta">
                Istraži interaktivnu kartu <ArrowRight />
              </Link>
            </Button>
          </div>
          <Link to="/karta" className="relative overflow-hidden rounded-lg">
            <img
              src={photo("kornati")}
              alt="Kornatsko otočje"
              className="w-full aspect-[1.5] object-cover"
              loading="lazy"
            />
            <span className="absolute bottom-6 left-6 text-hero-foreground flex gap-2 items-center text-sm">
              <MapPin size={16} /> Kornati · Dalmacija
            </span>
          </Link>
        </div>
      </section>
      <section className="band">
        <div className="section text-center">
          <p className="eyebrow justify-center">
            <RouteIcon size={14} /> FRAN&HERC CHALLENGE
          </p>
          <h2>Spremni za putovanje Hrvatskom?</h2>
          <p className="section-intro mx-auto mb-6">
            20 destinacija. Zanimljive priče. Jedno nezaboravno putovanje.
          </p>
          <Button asChild size="lg">
            <Link to="/kviz">
              Započni avanturu <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
