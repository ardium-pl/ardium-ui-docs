import { Component, computed, signal } from '@angular/core';
import {
  ArdCalendarView,
  ArdiumDateInputComponent,
  ArdiumDateInputModule,
} from '@ardium-pl/ui';

@Component({
  selector: 'calendar-month-year-example',
  templateUrl: './calendar-month-year-example.html',
  styleUrl: './calendar-month-year-example.scss',
  standalone: true,
  imports: [ArdiumDateInputModule],
})
export class CalendarMonthYearExample {
  readonly startView = ArdCalendarView.Years;
  readonly selectedYear = signal<number | null>(null);
  readonly selectedMonth = signal<number | null>(null);

  readonly selectedMonthYear = computed<Date | null>(() => {
    const year = this.selectedYear();
    const month = this.selectedMonth();
    if (year === null || month === null) return null;
    return new Date(year, month, 1);
  });

  readonly monthYearSerializer = (date: Date | null): string => {
    if (date === null) return '';
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    return `${year}-${month}`;
  };

  onMonthSelect(month: number, dateInput: ArdiumDateInputComponent): void {
    this.selectedMonth.set(month);
    dateInput.close();
  }
}
