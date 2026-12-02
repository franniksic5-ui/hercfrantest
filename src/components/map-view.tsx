import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import type { Destination } from "@/data/destinations";
import type { JourneyProgress } from "./croatia-map";
const CroatiaMap = lazy(() => import("./croatia-map"));
export function MapView(props: {
  type?: string;
  selected?: Destination | undefined;
  onSelect?: (d: Destination) => void;
  journey?: string[];
  progress?: JourneyProgress;
}) {
  const fallback = (
    <div className="map-surface flex items-center justify-center text-muted-foreground">
      Učitavanje karte Hrvatske…
    </div>
  );
  const { selected, ...rest } = props;
  return (
    <ClientOnly fallback={fallback}>
      <Suspense fallback={fallback}>
        <CroatiaMap {...rest} {...(selected ? { selected } : {})} />
      </Suspense>
    </ClientOnly>
  );
}
