import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-basic-example',
  templateUrl: './select-basic-example.html',
  styleUrl: './select-basic-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectBasicExample {
  readonly options = [
    { value: 'starter', label: 'Starter' },
    { value: 'team', label: 'Team' },
    { value: 'enterprise', label: 'Enterprise' },
  ];

  readonly selectedPlan = signal('team');
}