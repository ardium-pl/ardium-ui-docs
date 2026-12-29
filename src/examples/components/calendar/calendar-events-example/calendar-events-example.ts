import { Component, signal } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-events-example',
  templateUrl: './calendar-events-example.html',
  styleUrl: './calendar-events-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarEventsExample {
  readonly selectedDate = signal<Date | null>(null);
  readonly eventLog = signal<[string, string][]>([]);
  addEvent(name: string, event?: unknown): void {
    const value = event === undefined ? 'undefined' : typeof event === 'string' ? `"${event}"` : JSON.stringify(event);
    this.eventLog.update(log => [...log, [name, value]]);
  }
}
