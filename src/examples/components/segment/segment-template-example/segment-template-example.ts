import { Component, signal } from '@angular/core';
import { ArdiumSegmentModule } from '@ardium-pl/ui';

@Component({
  selector: 'segment-template-example',
  templateUrl: './segment-template-example.html',
  styleUrl: './segment-template-example.scss',
  standalone: true,
  imports: [ArdiumSegmentModule],
})
export class SegmentTemplateExample {
  readonly options = [
    { value: 'grid', label: 'Grid', symbol: '▦' },
    { value: 'list', label: 'List', symbol: '≡' },
    { value: 'cards', label: 'Cards', symbol: '▤' },
  ];
  readonly selected = signal('grid');
}
