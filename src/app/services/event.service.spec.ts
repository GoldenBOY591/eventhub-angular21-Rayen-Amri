import { TestBed } from '@angular/core/testing';
import { EventService } from './event.service';

describe('EventService', () => {
  let service: EventService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventService);
  });

  it('should expose initial events and counters', () => {
    expect(service.eventCount()).toBe(7);
    expect(service.favoriteCount()).toBe(0);
    expect(service.freeEventCount()).toBe(3);
  });

  it('should find an event by id', () => {
    const event = service.getEventById(1);
    expect(event?.title).toBe('Atelier TypeScript');
    expect(service.getEventById(999)).toBeUndefined();
  });

  it('should add an event with a unique id and update counters', () => {
    service.addEvent({
      title: 'Tournoi de tennis de table',
      category: 'Sport',
      date: '2027-02-10',
      place: 'Gymnase B',
      price: 0,
      imageUrl: 'assets/atelier-ts.svg',
      description: 'Tournoi ouvert à tous les étudiants avec raquettes fournies.'
    });

    expect(service.eventCount()).toBe(8);
    expect(service.freeEventCount()).toBe(4);
    const created = service.events()[service.events().length - 1];
    expect(created.id).toBe(8);
  });

  it('should toggle favorites and remove favorite when event is deleted', () => {
    service.toggleFavorite(1);
    expect(service.favoriteCount()).toBe(1);
    expect(service.favorites()).toContain(1);

    service.deleteEvent(1);
    expect(service.eventCount()).toBe(6);
    expect(service.favoriteCount()).toBe(0);
    expect(service.favorites()).not.toContain(1);
    expect(service.freeEventCount()).toBe(2);
  });
});
