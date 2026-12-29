import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-primitives-example',
  templateUrl: './select-primitives-example.html',
  styleUrl: './select-primitives-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectPrimitivesExample {
  readonly languages = ['English', 'Polish', 'German', 'French'];
  readonly selectedLanguage = signal('English');
}
