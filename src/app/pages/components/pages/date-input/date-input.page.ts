import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  ArdiumCalendarModule,
  ArdiumDateInputModule,
  ArdiumDateRangeInputModule,
  ArdiumMultipageDateRangeInputModule,
} from '@ardium-pl/ui';
import {
  CalendarDateInputExampleData,
  CalendarDateRangeExampleData,
  CalendarDisabledExampleData,
  CalendarEventsExampleData,
  CalendarFilterExampleData,
  CalendarHeaderExampleData,
  CalendarInlineExampleData,
  CalendarManualExampleData,
  CalendarMinMaxExampleData,
  CalendarMonthYearExampleData,
  CalendarMultipageRangeExampleData,
  CalendarStartViewExampleData,
} from '@examples';
import dedent from 'dedent';
import { ArticleSectionsModule } from 'src/app/components/article-sections/article-sections.module';
import { CodeExampleComponent } from 'src/app/components/code-example/code-example.component';
import { CodeComponent } from 'src/app/components/code/code.component';
import { HeadingsModule } from 'src/app/components/headings/headings.module';
import { KeyboardInteractionsComponent } from 'src/app/components/keyboard-interactions/keyboard-interactions.component';

@Component({
  selector: 'date-input-page',
  standalone: true,
  imports: [
    ArticleSectionsModule,
    CodeExampleComponent,
    CodeComponent,
    HeadingsModule,
    KeyboardInteractionsComponent,
    ArdiumCalendarModule,
    ArdiumDateInputModule,
    ArdiumDateRangeInputModule,
    ArdiumMultipageDateRangeInputModule,
    RouterModule,
  ],
  templateUrl: './date-input.page.html',
  styleUrl: './date-input.page.scss',
  encapsulation: ViewEncapsulation.None,
})
export class DateInputPage {
  readonly CalendarDateInputExampleData = CalendarDateInputExampleData;
  readonly CalendarDateRangeExampleData = CalendarDateRangeExampleData;
  readonly CalendarMultipageRangeExampleData = CalendarMultipageRangeExampleData;
  readonly CalendarStartViewExampleData = CalendarStartViewExampleData;
  readonly CalendarMonthYearExampleData = CalendarMonthYearExampleData;
  readonly CalendarMinMaxExampleData = CalendarMinMaxExampleData;
  readonly CalendarFilterExampleData = CalendarFilterExampleData;
  readonly CalendarEventsExampleData = CalendarEventsExampleData;
  readonly CalendarDisabledExampleData = CalendarDisabledExampleData;
  readonly CalendarManualExampleData = CalendarManualExampleData;
  readonly CalendarInlineExampleData = CalendarInlineExampleData;
  readonly CalendarHeaderExampleData = CalendarHeaderExampleData;

  readonly localeCode = dedent`import { LOCALE_ID } from '@angular/core';

    export const appConfig: ApplicationConfig = {
      providers: [
        { provide: LOCALE_ID, useValue: 'en-GB' },
      ],
    };`;

  readonly dateFormatsCode = dedent`<ard-date-input
      calendarDaysViewHeaderDateFormat="MMMM yyyy"
      calendarMonthsViewHeaderDateFormat="yyyy"
      calendarYearsViewHeaderDateFormat="yyyy"
      weekdayDateFormat="EEEEE"
      weekdayTitleDateFormat="EEEE"
      yearDateFormat="yyyy"
      monthDateFormat="MMM"
      dayDateFormat="d"
    />`;

  readonly firstWeekdayCode = dedent`<ard-calendar firstWeekday="0" />`;

  readonly serializationCode = dedent`readonly serializeDate = (date: Date | null) =>
      date ? date.toLocaleDateString('en-CA') : '';

    readonly deserializeDate = (text: string, previous: Date | null) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
      const [year, month, day] = text.split('-').map(Number);
      return new Date(year, month - 1, day);
    };`;

  readonly serializationCodeHtml = dedent`
    <ard-date-input
      [(value)]="selectedDate"
      [serializeFn]="serializeDate"
      [deserializeFn]="deserializeDate"
    />`;

  readonly headerTemplateCode = dedent`<ard-date-input [(value)]="selectedDate">
      <ng-template
        ard-header-tmp
        let-year="year"
        let-month="month"
        let-prevMonth="prevMonth"
        let-nextMonth="nextMonth"
        let-openYearsView="openYearsView"
      >
        <button (click)="prevMonth()">Previous</button>
        <button (click)="openYearsView()">{{ month + 1 }}/{{ year }}</button>
        <button (click)="nextMonth()">Next</button>
      </ng-template>
    </ard-date-input>`;

  readonly providingCalendarDefaultsCode = dedent`provideCalendarDefaults({
      activeView: ArdCalendarView.Days,
      firstWeekday: 1,
      staticHeight: true,
      filter: date => date.getDay() !== 0 && date.getDay() !== 6,
    });`;

  readonly providingDateInputDefaultsCode = dedent`provideDateInputDefaults({
      appearance: FormElementAppearance.Outlined,
      variant: FormElementVariant.Rounded,
      startView: ArdCalendarView.Days,
      inputReadOnly: false,
      calendarDisabled: false,
      calendarHidden: false,
    });`;
}
