import { Component, signal } from '@angular/core';
import { ArdiumOptionModule, ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-components-example',
  templateUrl: './select-components-example.html',
  styleUrl: './select-components-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule, ArdiumOptionModule],
})
export class SelectComponentsExample {
  readonly selectedSize = signal('m');
}
