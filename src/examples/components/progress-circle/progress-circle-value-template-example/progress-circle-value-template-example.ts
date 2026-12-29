import { Component, OnDestroy, signal } from '@angular/core';
import { ArdiumProgressCircleModule } from '@ardium-pl/ui';

@Component({
  selector: 'progress-circle-value-template-example',
  templateUrl: './progress-circle-value-template-example.html',
  styleUrl: './progress-circle-value-template-example.scss',
  standalone: true,
  imports: [ArdiumProgressCircleModule],
})
export class ProgressCircleValueTemplateExample implements OnDestroy {
  readonly done = signal(0);
  readonly total = signal(40);

  private readonly step = 2;
  private readonly intervalId = window.setInterval(() => {
    const next = this.done() + this.step;
    this.done.set(next > this.total() ? 0 : next);
  }, 900);

  ngOnDestroy(): void {
    window.clearInterval(this.intervalId);
  }
}
