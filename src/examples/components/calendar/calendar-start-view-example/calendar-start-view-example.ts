import { Component, signal } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-start-view-example',
  templateUrl: './calendar-start-view-example.html',
  styleUrl: './calendar-start-view-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarStartViewExample {
  readonly selectedDate = signal<Date | null>(new Date(2026, 5, 15));
}
