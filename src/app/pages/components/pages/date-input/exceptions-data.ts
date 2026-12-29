import { SupportedLanguage } from 'src/app/components/code/code.types';
import { ExceptionsPageData } from 'src/app/components/exceptions-page/exceptions-page.types';

export const DateInputExceptionsData: ExceptionsPageData = {
  name: 'Date Input',
  exceptions: [
    {
      name: 'ArdiumDateInputComponent',
      exceptions: [
        {
          code: 'ARD-NF0081A',
          exceptionText: '[firstWeekday] must be a positive integer, got "<i>value</i>". Using default value instead.',
          description: [
            'This non-fatal error is raised when <code>[firstWeekday]</code> is not an integer.',
            'The Date Input falls back to its default first weekday value.',
          ],
          exampleResults: [
            {
              code: `<ard-date-input [firstWeekday]="1.5" />`,
              codeLanguage: SupportedLanguage.HTML,
              result: 'ARD-NF0081A: [firstWeekday] must be a positive integer, got "1.5". Using default value instead.',
            },
          ],
        },
        {
          code: 'ARD-WA0081B',
          exceptionText:
            '[firstWeekday] must be between 0 and 6, got "<i>value</i>". Using modulo operator to adjust the value.',
          description: [
            'This warning is raised when <code>[firstWeekday]</code> is outside 0-6.',
            'The value is normalized with the modulo operator so 7 becomes 0, 8 becomes 1, and so on.',
          ],
          exampleResults: [
            {
              code: `<ard-date-input [firstWeekday]="8" />`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-WA0081B: [firstWeekday] must be between 0 and 6, got "8". Using modulo operator to adjust the value.',
            },
          ],
        },
        {
          code: 'ARD-NF0082',
          exceptionText:
            '[multipleYearPageChangeModifier] must be a positive integer, got "<i>value</i>". Using default value instead.',
          description: [
            'This non-fatal error is raised when <code>[multipleYearPageChangeModifier]</code> is not a positive integer.',
            'The value falls back to the library default. Multipage Date Range Input uses the same code for an invalid <code>[numberOfCalendars]</code>.',
          ],
        },
        {
          code: 'ARD-NF0083',
          exceptionText: '<ard-date-input> [value] expected a Date or null, got "<i>value</i>".',
          description: [
            'This error is raised when <code>[value]</code> receives anything other than a JavaScript <code>Date</code> or <code>null</code>.',
            'Date Input is native-Date based and does not accept ambiguous strings as model values.',
          ],
          exampleResults: [
            {
              code: `<ard-date-input [value]="'2026-12-17'" />`,
              codeLanguage: SupportedLanguage.HTML,
              result: 'ARD-NF0083: <ard-date-input> [value] expected a Date or null, got "2026-12-17".',
            },
          ],
        },
        {
          code: 'ARD-NF0084',
          exceptionText:
            "<ard-date-input>'s [UTC] attribute should not be changed dynamically. This change will be ignored.",
          description: [
            'This non-fatal error is raised when <code>[UTC]</code> changes after the initial lifecycle pass.',
            'Configure UTC once when the Date Input is created.',
          ],
        },
      ],
    },
    {
      name: 'ArdiumDateRangeInputComponent',
      exceptions: [
        {
          code: 'ARD-NF0093',
          exceptionText:
            '<ard-date-range-input> [value] expected a { from: Date, to: Date } object or null, got "<i>value</i>".',
          description: [
            'This error is raised when <code>[value]</code> is not <code>null</code> or an object containing valid <code>from</code> and <code>to</code> Date properties.',
            'Use <code>DateRange</code>, <code>PartialDateRange</code>, or <code>null</code> rather than a plain object with missing or invalid dates.',
          ],
          exampleResults: [
            {
              code: `<ard-date-range-input [value]="{ from: '2026-12-01' }" />`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-NF0093: <ard-date-range-input> [value] expected a { from: Date, to: Date } object or null, got "[object Object]".',
            },
          ],
        },
      ],
    },
    {
      name: 'ArdiumMultipageDateRangeInputComponent',
      exceptions: [
        {
          code: 'ARD-NF0082',
          exceptionText:
            '[numberOfCalendars] must be a positive integer, got "<i>value</i>". Using default value instead.',
          description: [
            'This non-fatal error is raised when <code>[numberOfCalendars]</code> is zero, negative, or not an integer.',
            'The component falls back to its default number of visible calendars.',
          ],
          exampleResults: [
            {
              code: `<ard-multipage-date-range-input [numberOfCalendars]="0" />`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-NF0082: [numberOfCalendars] must be a positive integer, got "0". Using default value instead.',
            },
          ],
        },
        {
          code: 'ARD-NF0124',
          exceptionText:
            '<ard-multipage-date-range-input> [value] expected a { from: Date, to: Date } object or null, got "<i>value</i>".',
          description: [
            'This error is raised when the multipage range input receives an invalid range value.',
            'Use a complete or partial range object containing valid Date values, or null.',
          ],
        },
      ],
    },
    {
      name: 'ArdiumCalendarComponent',
      exceptions: [
        {
          code: 'ARD-NF2001A',
          exceptionText: '[firstWeekday] must be a positive integer, got "<i>value</i>". Using default value instead.',
          description: [
            'This non-fatal error is raised by the inline calendar helper when <code>[firstWeekday]</code> is not an integer.',
            'The calendar falls back to its default first weekday value.',
          ],
        },
        {
          code: 'ARD-NF2001B',
          exceptionText:
            '[firstWeekday] must be between 0 and 6, got "<i>value</i>". Using modulo operator to adjust the value.',
          description: [
            'This non-fatal error is raised by the inline calendar helper when <code>[firstWeekday]</code> is outside 0-6.',
            'The value is normalized with modulo arithmetic.',
          ],
        },
        {
          code: 'ARD-NF2002',
          exceptionText:
            '[multipleYearPageChangeModifier] must be a positive integer, got "<i>value</i>". Using default value instead.',
          description: ['The inline calendar raises this error when the multi-year page-change modifier is invalid.'],
        },
        {
          code: 'ARD-NF2003',
          exceptionText: '<ard-calendar> [value] expected a Date or null, got "<i>value</i>".',
          description: ['The inline calendar accepts only a JavaScript <code>Date</code> or <code>null</code> value.'],
          exampleResults: [
            {
              code: `<ard-calendar [value]="'2026-12-17'" />`,
              codeLanguage: SupportedLanguage.HTML,
              result: 'ARD-NF2003: <ard-calendar> [value] expected a Date or null, got "2026-12-17".',
            },
          ],
        },
        {
          code: 'ARD-NF2005',
          exceptionText:
            '[multipleYearPageSize] must be a positive integer, got "<i>value</i>". Using default value instead.',
          description: ['The inline calendar raises this error when [multipleYearPageSize] is not a positive integer.'],
        },
      ],
    },
    {
      name: 'ArdiumRangeCalendarComponent',
      exceptions: [
        {
          code: 'ARD-NF2003',
          exceptionText:
            '<ard-range-calendar> [value] expected a { from: Date, to: Date } object or null, got "<i>value</i>".',
          description: ['The inline range calendar requires a range object with valid from/to dates or null.'],
        },
      ],
    },
  ],
};
