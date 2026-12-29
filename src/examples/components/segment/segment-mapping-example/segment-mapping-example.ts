import { Component, signal } from '@angular/core';
import { ArdiumSegmentModule } from '@ardium-pl/ui';

@Component({
  selector: 'segment-mapping-example',
  templateUrl: './segment-mapping-example.html',
  styleUrl: './segment-mapping-example.scss',
  standalone: true,
  imports: [ArdiumSegmentModule],
})
export class SegmentMappingExample {
  readonly views = [
    { id: 'overview', title: 'Overview', unavailable: false },
    { id: 'timeline', title: 'Timeline', unavailable: false },
    { id: 'activity', title: 'Activity', unavailable: true },
  ];
  readonly selected = signal('timeline');
}
