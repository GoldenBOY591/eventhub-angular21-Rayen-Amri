import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../app.routes';
import { EventService } from '../../services/event.service';
import { EventForm } from './event-form';

describe('EventForm', () => {
  let service: EventService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventForm],
      providers: [provideRouter(routes)]
    }).compileComponents();

    service = TestBed.inject(EventService);
    router = TestBed.inject(Router);
  });

  it('should be invalid when empty', () => {
    const fixture = TestBed.createComponent(EventForm);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.eventForm.invalid).toBe(true);
    expect(component.formStatus()).toBe('INVALID');
  });

  it('should reject short title and negative price', () => {
    const fixture = TestBed.createComponent(EventForm);
    const component = fixture.componentInstance;

    component.eventForm.controls.title.setValue('Test');
    component.eventForm.controls.price.setValue(-5);

    expect(component.eventForm.controls.title.hasError('minlength')).toBe(true);
    expect(component.eventForm.controls.price.hasError('min')).toBe(true);
    expect(component.eventForm.invalid).toBe(true);
  });

  it('should add valid event, reset form and navigate to /events', () => {
    const fixture = TestBed.createComponent(EventForm);
    const component = fixture.componentInstance;
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.eventForm.setValue({
      title: 'Atelier Angular Signals',
      category: 'Atelier',
      date: '2027-01-20',
      place: 'Salle A101',
      price: 0,
      imageUrl: '',
      description: 'Découverte complète des Signals et des formulaires réactifs avec Angular 21.'
    });

    expect(component.eventForm.valid).toBe(true);
    expect(component.formStatus()).toBe('VALID');

    component.addEvent();

    expect(service.eventCount()).toBe(8);
    expect(component.eventForm.controls.title.value).toBe('');
    expect(navigateSpy).toHaveBeenCalledWith(['/events']);
  });
});
