import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-color-templates-example',
  templateUrl: './select-color-templates-example.html',
  styleUrl: './select-color-templates-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectColorTemplatesExample {
  readonly colors = [
    { value: '#2A9D8F', label: 'Sea Green', swatchClass: 'sea-green' },
    { value: '#E76F51', label: 'Coral', swatchClass: 'coral' },
    { value: '#264653', label: 'Deep Blue', swatchClass: 'deep-blue' },
    { value: '#E9C46A', label: 'Sand', swatchClass: 'sand' },
  ];

  readonly selectedColor = signal('#2A9D8F');
}