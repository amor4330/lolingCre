import type { ShopEvent } from '../data/events';

interface EventResponse {
  name: string;
  venue?: string;
  startAt: string;
  endAt: string;
}

const mapEvents = (events: EventResponse[]): ShopEvent[] => events.map((event) => ({
  name: event.name,
  venue: event.venue,
  start: event.startAt,
  end: event.endAt,
}));

export const fetchAllEvents = async (signal?: AbortSignal): Promise<ShopEvent[]> => {
  const response = await fetch('/event', { signal });

  if (!response.ok) {
    throw new Error('Failed to fetch events');
  }

  const events = await response.json() as EventResponse[];

  return mapEvents(events);
};

export const fetchEvents = async (year: number, month: number, signal?: AbortSignal): Promise<ShopEvent[]> => {
  const params = new URLSearchParams({
    year: String(year),
    month: String(month),
  });
  const response = await fetch(`/event?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error('Failed to fetch events');
  }

  const events = await response.json() as EventResponse[];

  return mapEvents(events);
};
