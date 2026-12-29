import { Component, signal } from '@angular/core';
import { ArdiumCheckboxListModule } from '@ardium-pl/ui';

@Component({
  selector: 'checkbox-list-value-from-example',
  templateUrl: './checkbox-list-value-from-example.html',
  styleUrl: './checkbox-list-value-from-example.scss',
  standalone: true,
  imports: [ArdiumCheckboxListModule],
})
export class CheckboxListValueFromExample {
  readonly apiItems = [
    { id: 101, title: 'Dashboard', blocked: false },
    { id: 102, title: 'Billing', blocked: false },
    { id: 103, title: 'Admin panel', blocked: true },
    { id: 104, title: 'User reports', blocked: false },
  ];

  readonly selectedIds = signal<number[]>([101, 104]);
}
