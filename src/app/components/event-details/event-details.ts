import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EVENTS } from '../../data/events.data';
import { EventItem } from '../../models/event.model';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails {
  private readonly route = inject(ActivatedRoute);

  readonly event: EventItem | undefined;

  constructor() {
    const idParam = Number(this.route.snapshot.paramMap.get('id'));
    this.event = EVENTS.find((item) => item.id === idParam);
  }
}
