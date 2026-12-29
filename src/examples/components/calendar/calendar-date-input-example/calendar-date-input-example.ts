import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-date-input-example',
  templateUrl: './calendar-date-input-example.html',
  styleUrl: './calendar-date-input-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule, DatePipe],
})
export class CalendarDateInputExample {
  readonly selectedDate = signal<Date | null>(new Date());
}
