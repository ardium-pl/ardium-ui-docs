import { Component, signal } from '@angular/core';
import { ArdiumSegmentModule } from '@ardium-pl/ui';

@Component({
  selector: 'segment-layout-example',
  templateUrl: './segment-layout-example.html',
  styleUrl: './segment-layout-example.scss',
  standalone: true,
  imports: [ArdiumSegmentModule],
})
export class SegmentLayoutExample {
  readonly options = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];
  readonly selected = signal('Three');
}
