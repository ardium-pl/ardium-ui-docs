import { Component, signal } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-min-max-example',
  templateUrl: './calendar-min-max-example.html',
  styleUrl: './calendar-min-max-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarMinMaxExample {
  readonly selectedDate = signal<Date | null>(new Date());
  readonly min = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 14);
  readonly max = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 14);
}
