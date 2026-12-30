import { LiveStamp } from "./LiveStamp";

/**
 * "Termin minął" for an event that started. The server decides for events that are past at
 * build time, because a past event stays past. The browser decides for all others.
 */
export function EventStamp({ start, className }: { start: string; className?: string }) {
  return (
    <LiveStamp start={start} pastAtBuild={Date.parse(start) < Date.now()} className={className} />
  );
}
