import { Component, computed, signal } from '@angular/core';
import { EVENTS } from '../../data/events.data';
import { EventItem } from '../../models/event.model';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {
  events = signal<EventItem[]>(EVENTS);
  favoriteIds = signal<number[]>([]);
  selectedCategory = signal<string>('Tous');

  readonly categories = ['Tous', 'Atelier', 'Conférence', 'Rencontre', 'Compétition'];

  favoritesCount = computed(() => this.favoriteIds().length);

  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    if (category === 'Tous') {
      return this.events();
    }
    return this.events().filter((event) => event.category === category);
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  onToggleFavorite(eventId: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(eventId) ? ids.filter((id) => id !== eventId) : [...ids, eventId]
    );
  }

  isFavorite(eventId: number): boolean {
    return this.favoriteIds().includes(eventId);
  }
}
