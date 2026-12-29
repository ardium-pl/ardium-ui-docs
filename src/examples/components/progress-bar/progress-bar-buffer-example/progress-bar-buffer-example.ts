import { Component, OnDestroy, signal } from '@angular/core';
import { ArdiumProgressBarModule } from '@ardium-pl/ui';

@Component({
  selector: 'progress-bar-buffer-example',
  templateUrl: './progress-bar-buffer-example.html',
  standalone: true,
  imports: [ArdiumProgressBarModule],
})
export class ProgressBarBufferExample implements OnDestroy {
  readonly value = signal(0);
  readonly bufferValue = signal(5);

  private intervalId: any;

  constructor() {
    this.intervalId = setInterval(() => {
      if (this.value() >= 100) {
        this.value.set(0);
        this.bufferValue.set(5);
      } else {
        this.value.update(v => v + 0.25 + Math.random() * 1);
        this.bufferValue.update(v => v + 0.5 + Math.random() * 0.75);
      }
    }, 200);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
