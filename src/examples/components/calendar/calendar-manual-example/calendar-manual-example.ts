import { Component, signal } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-manual-example',
  templateUrl: './calendar-manual-example.html',
  styleUrl: './calendar-manual-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarManualExample {
  readonly selectedDate = signal<Date | null>(null);
  readonly isOpen = signal(false);
}
