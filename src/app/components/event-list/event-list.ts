import { Component, computed, inject, signal } from '@angular/core';
import { EventService } from '../../services/event.service';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {
  private readonly eventService = inject(EventService);

  readonly events = this.eventService.events;
  readonly favorites = this.eventService.favorites;
  readonly eventCount = this.eventService.eventCount;
  readonly favoriteCount = this.eventService.favoriteCount;
  readonly freeEventCount = this.eventService.freeEventCount;

  selectedCategory = signal<string>('Tous');

  readonly categories = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre', 'Compétition'];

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
    this.eventService.toggleFavorite(eventId);
  }

  onDeleteEvent(eventId: number): void {
    if (window.confirm('Voulez-vous vraiment supprimer cet événement ?')) {
      this.eventService.deleteEvent(eventId);
    }
  }

  isFavorite(eventId: number): boolean {
    return this.favorites().includes(eventId);
  }
}
