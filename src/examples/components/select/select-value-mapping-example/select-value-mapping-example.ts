import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-value-mapping-example',
  templateUrl: './select-value-mapping-example.html',
  styleUrl: './select-value-mapping-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectValueMappingExample {
  readonly apiItems = [
    { id: 501, title: 'Order queue', isActive: true },
    { id: 502, title: 'Inventory sync', isActive: true },
    { id: 503, title: 'Payroll export', isActive: false },
    { id: 504, title: 'Invoice ingestion', isActive: true },
  ];

  readonly selectedId = signal<number | null>(502);
}