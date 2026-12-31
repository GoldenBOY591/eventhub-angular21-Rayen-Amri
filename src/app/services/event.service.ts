import { computed, Injectable, signal } from '@angular/core';
import { EVENTS } from '../data/events.data';
import { EventItem } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private readonly _events = signal<EventItem[]>(EVENTS);
  private readonly _favorites = signal<number[]>([]);

  readonly events = this._events.asReadonly();
  readonly favorites = this._favorites.asReadonly();

  readonly eventCount = computed(() => this._events().length);
  readonly favoriteCount = computed(() => this._favorites().length);
  readonly freeEventCount = computed(
    () => this._events().filter((event) => event.price === 0).length
  );

  getEventById(id: number): EventItem | undefined {
    return this._events().find((event) => event.id === id);
  }

  addEvent(event: Omit<EventItem, 'id'>): void {
    this._events.update((events) => {
      const nextId = events.length > 0 ? Math.max(...events.map((e) => e.id)) + 1 : 1;
      return [...events, { ...event, id: nextId }];
    });
  }

  deleteEvent(id: number): void {
    this._events.update((events) => events.filter((event) => event.id !== id));
    this._favorites.update((ids) => ids.filter((favId) => favId !== id));
  }

  toggleFavorite(id: number): void {
    this._favorites.update((ids) =>
      ids.includes(id) ? ids.filter((favId) => favId !== id) : [...ids, id]
    );
  }
}
