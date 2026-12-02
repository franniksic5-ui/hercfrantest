import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import { destinations, type Destination } from "@/data/destinations";
import { Button } from "@/components/ui/button";
import { Mountain, RefreshCw } from "lucide-react";
interface Props {
  type?: string;
  selected?: Destination;
  onSelect?: (d: Destination) => void;
  journey?: string[];
}
export default function CroatiaMap({ type = "", selected, onSelect, journey }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [terrain, setTerrain] = useState(true);
  const selectedCallback = useRef(onSelect);
  selectedCallback.current = onSelect;
  useEffect(() => {
    if (!ref.current) return;
    maplibregl.setWorkerUrl(workerUrl);
    const map = new maplibregl.Map({
      container: ref.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: selected ? [selected.lng, selected.lat] : [16.4, 44.7],
      zoom: selected ? 9 : 6,
      pitch: 48,
      bearing: -8,
      attributionControl: { compact: true },
    });
    mapRef.current = map;
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
    map.addControl(new maplibregl.FullscreenControl(), "top-right");
    map.on("load", () => {
      map.addSource("terrain", {
        type: "raster-dem",
        tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
        encoding: "terrarium",
        tileSize: 256,
        maxzoom: 15,
      });
      map.setTerrain({ source: "terrain", exaggeration: 1.4 });
      setReady(true);
    });
    map.on("error", (e) => {
      if (e.error?.message.includes("WebGL"))
        setError("Karta se nije mogla otvoriti. Uključite grafičko ubrzanje preglednika.");
    });
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const shown = destinations.filter(
      (d) => (!type || d.type === type) && (!journey || journey.includes(d.slug)),
    );
    const markers = shown.map((d) => {
      const el = document.createElement("button");
      el.className = "map-marker";
      el.type = "button";
      el.setAttribute("aria-label", d.name);
      const wrap = document.createElement("div");
      wrap.className = "map-popup";
      const img = document.createElement("img");
      img.src = d.image;
      img.alt = d.imageCaption;
      const h = document.createElement("h3");
      h.textContent = d.name;
      const region = document.createElement("p");
      region.textContent = d.region;
      const desc = document.createElement("p");
      desc.textContent = d.intro.split('. ')[0] + '.';
      const sights = document.createElement("p");
      sights.textContent = d.sights.slice(0, 3).join(" · ");
      const link = document.createElement("a");
      link.href = "/destinacije/" + d.slug;
      link.textContent = "Saznaj više →";
      wrap.append(img, h, region, desc, sights, link);
      const popup = new maplibregl.Popup({
        offset: 18,
        maxWidth: "300px",
        anchor: "top",
      }).setDOMContent(wrap);
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([d.lng, d.lat])
        .setPopup(popup)
        .addTo(map);
      el.addEventListener("click", () => {
        selectedCallback.current?.(d);
        map.flyTo({ center: [d.lng, d.lat], zoom: 9, pitch: 55, offset: [0, -125] });
      });
      return marker;
    });
    return () => markers.forEach((m) => m.remove());
  }, [type, journey, ready]);
  useEffect(() => {
    if (selected && ready)
      mapRef.current?.flyTo({ center: [selected.lng, selected.lat], zoom: 9, pitch: 55 });
  }, [selected, ready]);
  return (
    <div className="map-surface" data-map-ready={ready}>
      <div ref={ref} className="map-container" />
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary p-8">
          {error}
        </div>
      )}
      <div className="absolute bottom-9 left-3 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!ready}
          onClick={() => {
            const next = !terrain;
            setTerrain(next);
            mapRef.current?.setTerrain(next ? { source: "terrain", exaggeration: 1.4 } : null);
            mapRef.current?.easeTo({ pitch: next ? 48 : 0 });
          }}
        >
          <Mountain />
          {terrain ? "3D teren" : "2D prikaz"}
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Vrati prikaz Hrvatske"
          title="Vrati prikaz Hrvatske"
          onClick={() =>
            mapRef.current?.flyTo({
              center: [16.4, 44.7],
              zoom: 6,
              bearing: -8,
              pitch: terrain ? 48 : 0,
            })
          }
        >
          <RefreshCw />
        </Button>
      </div>
    </div>
  );
}
