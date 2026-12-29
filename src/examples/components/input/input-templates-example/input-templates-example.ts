import { Component, signal } from '@angular/core';
import { ArdiumInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'input-templates-example',
  templateUrl: './input-templates-example.html',
  styleUrl: './input-templates-example.scss',
  standalone: true,
  imports: [ArdiumInputModule],
})
export class InputTemplatesExample {
  readonly amount = signal('150.00');
  readonly query = signal('');
}
