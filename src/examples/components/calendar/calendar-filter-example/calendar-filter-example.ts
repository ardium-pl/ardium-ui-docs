import { Component, signal } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-filter-example',
  templateUrl: './calendar-filter-example.html',
  styleUrl: './calendar-filter-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarFilterExample {
  readonly selectedDate = signal<Date | null>(new Date());
  readonly weekdayFilter = (date: Date) => date.getDay() === 0 || date.getDay() === 6;
}
