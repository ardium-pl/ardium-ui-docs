import { Component, signal } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-header-example',
  templateUrl: './calendar-header-example.html',
  styleUrl: './calendar-header-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarHeaderExample {
  readonly selectedDate = signal<Date | null>(new Date());
}
