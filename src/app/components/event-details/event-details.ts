import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventItem } from '../../models/event.model';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly eventService = inject(EventService);

  readonly event: EventItem | undefined;

  constructor() {
    const idParam = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.eventService.getEventById(idParam);
  }
}
