import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-event-form',
  imports: [ReactiveFormsModule, JsonPipe, RouterLink],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css'
})
export class EventForm {
  private readonly eventService = inject(EventService);
  private readonly router = inject(Router);

  readonly categories = ['Atelier', 'Conférence', 'Sport'];

  eventForm = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(50)]
    }),
    category: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    place: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    }),
    price: new FormControl<number | null>(0, [Validators.required, Validators.min(0)]),
    imageUrl: new FormControl('', { nonNullable: true }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)]
    })
  });

  formValue = toSignal(this.eventForm.valueChanges, {
    initialValue: this.eventForm.getRawValue()
  });

  formStatus = toSignal(this.eventForm.statusChanges, {
    initialValue: this.eventForm.status
  });

  addEvent(): void {
    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }

    const raw = this.eventForm.getRawValue();
    this.eventService.addEvent({
      title: raw.title.trim(),
      category: raw.category,
      date: raw.date,
      place: raw.place.trim(),
      price: Number(raw.price),
      imageUrl: raw.imageUrl.trim() || 'assets/atelier-ts.svg',
      description: raw.description.trim()
    });

    this.eventForm.reset({
      title: '',
      category: '',
      date: '',
      place: '',
      price: 0,
      imageUrl: '',
      description: ''
    });

    this.router.navigate(['/events']);
  }
}
