import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-emitted-events-example',
  templateUrl: './select-emitted-events-example.html',
  styleUrl: './select-emitted-events-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectEmittedEventsExample {
  readonly products = [
    { id: 's-1', label: 'Stickers' },
    { id: 's-2', label: 'T-shirts' },
    { id: 's-3', label: 'Mugs' },
    { id: 's-4', label: 'Hats' },
    { id: 's-5', label: 'Posters' },
    { id: 's-6', label: 'Keychains' },
    { id: 's-7', label: 'Notebooks' },
    { id: 's-8', label: 'Phone Cases' },
    { id: 's-9', label: 'Water Bottles' },
    { id: 's-10', label: 'Backpacks' },
    { id: 's-11', label: 'Sweatshirts' },
    { id: 's-12', label: 'Socks' },
    { id: 's-13', label: 'Calendars' },
    { id: 's-14', label: 'Magnets' },
    { id: 's-15', label: 'Puzzles' },
  ];

  readonly selectedProductIds = signal<string[]>(['s-1']);
  readonly eventLog = signal<[string, string][]>([]);
  readonly scrollPositionFromEvent = signal<number | null>(null);
  readonly scrollEventCount = signal<number>(0);

  addEvent(name: string, event?: unknown) {
    const eventValue =
      event === undefined ? 'undefined' : typeof event === 'string' ? `"${event}"` : JSON.stringify(event);

    this.eventLog.update(log => [[name, eventValue], ...log]);
  }
  addScrollEvent(event: { start: number; end: number }) {
    this.scrollPositionFromEvent.set(event.start);
    this.scrollEventCount.update(count => count + 1);
  }
}
