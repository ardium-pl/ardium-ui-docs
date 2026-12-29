import { Component, signal } from '@angular/core';
import { ArdiumRadioModule } from '@ardium-pl/ui';

@Component({
  selector: 'radio-basic-example',
  templateUrl: './radio-basic-example.html',
  styleUrl: './radio-basic-example.scss',
  standalone: true,
  imports: [ArdiumRadioModule],
})
export class RadioBasicExample {
  readonly shippingMethod = signal('standard');
}
