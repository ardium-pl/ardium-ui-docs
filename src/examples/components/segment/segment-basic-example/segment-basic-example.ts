import { Component, signal } from '@angular/core';
import { ArdiumSegmentModule } from '@ardium-pl/ui';

@Component({
  selector: 'segment-basic-example',
  templateUrl: './segment-basic-example.html',
  styleUrl: './segment-basic-example.scss',
  standalone: true,
  imports: [ArdiumSegmentModule],
})
export class SegmentBasicExample {
  readonly options = ['Daily', 'Weekly', 'Monthly'];
  readonly selected = signal('Weekly');
}
