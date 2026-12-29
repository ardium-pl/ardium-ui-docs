import { Component, signal } from '@angular/core';
import { ArdiumCheckboxListModule } from '@ardium-pl/ui';

@Component({
  selector: 'checkbox-list-basic-example',
  templateUrl: './checkbox-list-basic-example.html',
  styleUrl: './checkbox-list-basic-example.scss',
  standalone: true,
  imports: [ArdiumCheckboxListModule],
})
export class CheckboxListBasicExample {
  readonly options = [
    { value: 'feature-updates', label: 'Feature updates' },
    { value: 'security-alerts', label: 'Security alerts' },
    { value: 'maintenance-news', label: 'Maintenance news' },
  ];

  readonly selected = signal<string[]>(['security-alerts']);
}
