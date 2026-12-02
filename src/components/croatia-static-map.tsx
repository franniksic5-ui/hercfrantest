import { destinations, type Destination } from "@/data/destinations";
import {
  croatiaHeight,
  croatiaPath,
  croatiaWidth,
  projectPoint,
} from "@/data/croatia-outline";
interface Props {
  visited: string[];
  current: string;
  order: string[];
}
export function CroatiaStaticMap({ visited, current, order }: Props) {
  const shown = order
    .map((slug) => destinations.find((d) => d.slug === slug))
    .filter((d): d is Destination => Boolean(d));
  const routePoints = shown
    .filter((d) => d.slug === current || visited.includes(d.slug))
    .map((d) => projectPoint(d.lng, d.lat).join(","))
    .join(" ");
  const here = shown.find((d) => d.slug === current);
  const [hx, hy] = here ? projectPoint(here.lng, here.lat) : [0, 0];
  const tagX = Math.max(70, Math.min(croatiaWidth - 70, hx));
  const tagY = Math.min(croatiaHeight - 20, hy + 46);
  return (
    <svg
      className="static-map"
      viewBox={`0 0 ${croatiaWidth} ${croatiaHeight}`}
      role="img"
      aria-label={`Karta Hrvatske: riješeno ${visited.length} od ${order.length} destinacija, trenutno ${here?.name ?? current}`}
    >
      <path d={croatiaPath} className="static-map__land" />
      {routePoints && <polyline points={routePoints} className="static-map__route" />}
      {shown.map((d) => {
        const [x, y] = projectPoint(d.lng, d.lat);
        const state = visited.includes(d.slug)
          ? "visited"
          : d.slug === current
            ? "current"
            : "locked";
        if (state === "current") {
          return (
            <g key={d.slug}>
              <circle cx={x} cy={y} r={30} className="static-map__ring" />
              <circle cx={x} cy={y} r={15} className="static-map__dot--current" />
              <text x={tagX} y={tagY} className="static-map__tag">
                Tu si
              </text>
            </g>
          );
        }
        return (
          <circle
            key={d.slug}
            cx={x}
            cy={y}
            r={state === "visited" ? 13 : 10}
            className={`static-map__dot--${state}`}
          />
        );
      })}
    </svg>
  );
}
