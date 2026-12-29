import { Component } from '@angular/core';
import { ArdiumDateInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'calendar-disabled-example',
  templateUrl: './calendar-disabled-example.html',
  styleUrl: './calendar-disabled-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarDisabledExample {}
