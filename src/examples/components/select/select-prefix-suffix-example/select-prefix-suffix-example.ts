import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-prefix-suffix-example',
  templateUrl: './select-prefix-suffix-example.html',
  styleUrl: './select-prefix-suffix-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectPrefixSuffixExample {
  readonly weights = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];

  readonly selectedWeight = signal(75);
}