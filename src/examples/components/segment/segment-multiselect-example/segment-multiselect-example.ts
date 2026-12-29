import { Component, signal } from '@angular/core';
import { ArdiumSegmentModule } from '@ardium-pl/ui';

@Component({
  selector: 'segment-multiselect-example',
  templateUrl: './segment-multiselect-example.html',
  styleUrl: './segment-multiselect-example.scss',
  standalone: true,
  imports: [ArdiumSegmentModule],
})
export class SegmentMultiselectExample {
  readonly channels = ['Email', 'SMS', 'Push', 'Chat'];
  readonly selected = signal(['Email', 'Push']);
}
