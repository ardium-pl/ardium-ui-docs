import { Component, signal } from '@angular/core';
import { ArdiumRadioModule } from '@ardium-pl/ui';

@Component({
  selector: 'radio-states-example',
  templateUrl: './radio-states-example.html',
  styleUrl: './radio-states-example.scss',
  standalone: true,
  imports: [ArdiumRadioModule],
})
export class RadioStatesExample {
  readonly fruit = signal('banana');
  readonly readonlyFruit = signal('apple');
}
