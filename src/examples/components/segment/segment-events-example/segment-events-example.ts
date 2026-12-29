import { Component, signal } from '@angular/core';
import { ArdiumSegmentModule } from '@ardium-pl/ui';

@Component({
  selector: 'segment-events-example',
  templateUrl: './segment-events-example.html',
  styleUrl: './segment-events-example.scss',
  standalone: true,
  imports: [ArdiumSegmentModule],
})
export class SegmentEventsExample {
  readonly options = ['Draft', 'Review', 'Published'];
  readonly selected = signal('Review');
  readonly eventLog = signal<[string, string][]>([]);

  addEvent(name: string, event?: unknown): void {
    const value = event === undefined ? 'undefined' : typeof event === 'string' ? `"${event}"` : JSON.stringify(event);
    this.eventLog.update(log => [...log, [name, value]]);
  }
}
