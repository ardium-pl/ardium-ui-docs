import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ArdiumCalendarModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-inline-example',
  templateUrl: './calendar-inline-example.html',
  styleUrl: './calendar-inline-example.scss',
  standalone: true,
  imports: [ArdiumCalendarModule, DatePipe],
})
export class CalendarInlineExample {
  readonly selectedDate = signal<Date | null>(new Date());
}
