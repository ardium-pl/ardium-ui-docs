import { Component, signal } from '@angular/core';
import { ArdiumProgressCircleModule } from '@ardium-pl/ui';

@Component({
  selector: 'progress-circle-basic-example',
  templateUrl: './progress-circle-basic-example.html',
  styleUrl: './progress-circle-basic-example.scss',
  standalone: true,
  imports: [ArdiumProgressCircleModule],
})
export class ProgressCircleBasicExample {
  readonly upload = signal(68);
  readonly tests = signal(42);
  readonly coverage = signal(87);
}
