import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Destination } from "@/data/destinations";
export function DestinationCard({ destination: d }: { destination: Destination }) {
  return (
    <Link to="/destinacije/$slug" params={{ slug: d.slug }} className="destination-card">
      <img src={d.image} alt={d.imageCaption} loading="lazy" />
      <span className="card-badge">
        {d.type === "Nacionalni parkovi" ? "NACIONALNI PARK" : d.region.toUpperCase()}
      </span>
      <div className="card-label">
        <p className="flex items-center gap-1">
          <MapPin size={10} />
          {d.region}
        </p>
        <div className="flex items-center justify-between">
          <h3>{d.name}</h3>
          <ArrowUpRight size={20} />
        </div>
        <p>
          {d.sights.slice(0, 2).join(" · ")}
        </p>
      </div>
    </Link>
  );
}
