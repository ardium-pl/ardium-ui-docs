import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ArdiumDateRangeInputModule, DateRange } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-date-range-example',
  templateUrl: './calendar-date-range-example.html',
  styleUrl: './calendar-date-range-example.scss',
  standalone: true,
  imports: [ArdiumDateRangeInputModule, DatePipe],
})
export class CalendarDateRangeExample {
  readonly range = signal<DateRange | null>(new DateRange(new Date(2026, 11, 14), new Date(2026, 11, 18)));
}
