import { Component, signal } from '@angular/core';
import { ArdiumInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'input-basic-example',
  templateUrl: './input-basic-example.html',
  styleUrl: './input-basic-example.scss',
  standalone: true,
  imports: [ArdiumInputModule],
})
export class InputBasicExample {
  readonly value = signal<string>('Pizza');
}
