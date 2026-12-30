import type { StreetLabel } from "@/lib/data/map";

export function MapLabels({ labels }: { labels: StreetLabel[] }) {
  return labels.map(({ text, size, x, y, angle }) => (
    <text
      key={`${text}-${x}`}
      fontSize={size}
      dy=".34em"
      transform={`translate(${x} ${y}) rotate(${angle})`}
    >
      {text}
    </text>
  ));
}
