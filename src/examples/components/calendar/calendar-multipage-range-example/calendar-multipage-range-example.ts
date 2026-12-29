import { Component, signal } from '@angular/core';
import { ArdiumMultipageDateRangeInputModule, DateRange } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-multipage-range-example',
  templateUrl: './calendar-multipage-range-example.html',
  styleUrl: './calendar-multipage-range-example.scss',
  standalone: true,
  imports: [ArdiumMultipageDateRangeInputModule],
})
export class CalendarMultipageRangeExample {
  readonly range = signal<DateRange | null>(null);
}
