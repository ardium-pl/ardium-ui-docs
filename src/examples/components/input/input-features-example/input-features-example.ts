import { Component, signal } from '@angular/core';
import { ArdiumInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'input-features-example',
  templateUrl: './input-features-example.html',
  styleUrl: './input-features-example.scss',
  standalone: true,
  imports: [ArdiumInputModule],
})
export class InputFeaturesExample {
  readonly title = signal('Add leading and trailing spaces');
}
