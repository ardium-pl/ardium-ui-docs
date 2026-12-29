import { StylingPageData } from 'src/app/components/styling-page';

export const DateInputStylingData: StylingPageData = {
  name: 'Date Input',
  variables: [
    {
      name: '--ard-date-input-height',
      description: 'Height of the date input in normal density.',
      inheritsFrom: '--ard-form-field-height',
      default: '2.3125rem',
    },
    {
      name: '--ard-date-input-height-compact',
      description: 'Height of the date input in compact density.',
      inheritsFrom: '--ard-form-field-height-compact',
      default: '1.6875rem',
    },
    {
      name: '--ard-date-input-gap',
      description: 'Gap between Date Input internal elements.',
      default: '0.625rem',
    },
    {
      name: '--ard-date-input-font-size',
      description: 'Font size of Date Input value text.',
      inheritsFrom: '--ard-form-field-font-size',
      default: '1rem',
    },
    {
      name: '--ard-date-input-font-size-compact',
      description: 'Font size in compact density.',
      inheritsFrom: '--ard-form-field-font-size-compact',
      default: '0.875rem',
    },
    {
      name: '--ard-date-input-line-height',
      description: 'Line height of Date Input value text.',
      default: '1.25',
    },
    {
      name: '--ard-date-input-line-height-compact',
      description: 'Line height in compact density.',
      default: '1',
    },
    {
      name: '--ard-date-input-font-weight',
      description: 'Font weight of Date Input value text.',
      default: '400',
    },
    {
      name: '--ard-date-input-padding-top',
      description: 'Top padding of Date Input value content.',
      inheritsFrom: '--ard-form-field-padding-top',
      default: '0',
    },
    {
      name: '--ard-date-input-padding-right',
      description: 'Right padding of Date Input value content.',
      inheritsFrom: '--ard-form-field-padding-right',
      default: '0.375rem',
    },
    {
      name: '--ard-date-input-padding-bottom',
      description: 'Bottom padding of Date Input value content.',
      inheritsFrom: '--ard-form-field-padding-bottom',
      default: '0',
    },
    {
      name: '--ard-date-input-padding-left',
      description: 'Left padding of Date Input value content.',
      inheritsFrom: '--ard-form-field-padding-left',
      default: '0.375rem',
    },
    {
      name: '--ard-date-input-padding-top-compact',
      description: 'Compact top padding.',
      inheritsFrom: '--ard-form-field-padding-top-compact',
      default: '0',
    },
    {
      name: '--ard-date-input-padding-right-compact',
      description: 'Compact right padding.',
      inheritsFrom: '--ard-form-field-padding-right-compact',
      default: '0.375rem',
    },
    {
      name: '--ard-date-input-padding-bottom-compact',
      description: 'Compact bottom padding.',
      inheritsFrom: '--ard-form-field-padding-bottom-compact',
      default: '0',
    },
    {
      name: '--ard-date-input-padding-left-compact',
      description: 'Compact left padding.',
      inheritsFrom: '--ard-form-field-padding-left-compact',
      default: '0.375rem',
    },
    {
      name: '--ard-date-input-color',
      description: 'Text color of Date Input value content.',
      inheritsFrom: '--ard-text',
      default: 'rgba(0, 0, 0, 100%)',
    },
    {
      name: '--ard-date-input-placeholder-color',
      description: 'Text color of the Date Input placeholder.',
      inheritsFrom: '--ard-text',
      default: 'rgba(0, 0, 0, 100%)',
    },
    {
      name: '--ard-date-input-placeholder-opacity',
      description: 'Opacity of the Date Input placeholder.',
      default: '60%',
    },
    {
      name: '--ard-date-input-readonly-cursor',
      description: 'Cursor used for read-only Date Input controls.',
      inheritsFrom: '--ard-readonly-cursor',
      default: 'default',
    },
    {
      name: '--ard-date-input-multipage-gap',
      description: 'Gap between adjacent calendars in the multipage Date Range Input.',
      default: '0',
    },

    {
      name: '--ard-calendar-grid-size',
      description: 'Width and height of one calendar grid entry.',
      default: '2.25rem',
    },
    {
      name: '--ard-calendar-grid-gap',
      description: 'Gap between calendar grid entries.',
      default: '0.25rem',
    },
    {
      name: '--ard-calendar-padding',
      description: 'Padding around the calendar panel.',
      default: '0.375rem',
    },
    {
      name: '--ard-calendar-header-padding',
      description: 'Padding around the calendar header toolbar.',
      default: '0.375rem 0 0.75rem 0',
    },
    {
      name: '--ard-calendar-weekday-padding',
      description: 'Padding below weekday labels.',
      default: '0 0 0.5rem 0',
    },
    {
      name: '--ard-calendar-weekday-font-size',
      description: 'Font size of weekday labels.',
      default: '0.875rem',
    },
    {
      name: '--ard-calendar-weekday-font-weight',
      description: 'Font weight of weekday labels.',
      default: '500',
    },
    {
      name: '--ard-calendar-weekday-color',
      description: 'Text color of weekday labels.',
      inheritsFrom: '--ard-text',
      default: 'rgba(0, 0, 0, 100%)',
    },
    {
      name: '--ard-calendar-floating-month-transform',
      description: 'Transform applied to floating month labels.',
      default: 'none',
    },
    {
      name: '--ard-calendar-floating-month-padding',
      description: 'Padding around floating month labels.',
      default: '0 0 0 1rem',
    },
    {
      name: '--ard-calendar-floating-month-font-size',
      description: 'Font size of floating month labels.',
      default: '0.875rem',
    },
    {
      name: '--ard-calendar-floating-month-font-weight',
      description: 'Font weight of floating month labels.',
      default: '500',
    },
    {
      name: '--ard-calendar-floating-month-color',
      description: 'Text color of floating month labels.',
      inheritsFrom: '--ard-text3',
      default: 'rgba(0, 0, 0, 60%)',
    },
    {
      name: '--ard-calendar-entry-padding',
      description: 'Padding around each calendar entry.',
      default: '0',
    },
    {
      name: '--ard-calendar-entry-font-size',
      description: 'Font size of calendar entry labels.',
      default: '0.875rem',
    },
    {
      name: '--ard-calendar-entry-font-weight',
      description: 'Font weight of calendar entry labels.',
      default: '400',
    },
    {
      name: '--ard-calendar-entry-border-radius',
      description: 'Border radius of selected calendar entries.',
      default: '9999px',
    },
    {
      name: '--ard-calendar-entry-range-overlay-border-width',
      description: 'Border width for range overlay edges.',
      default: '1px',
    },
    {
      name: '--ard-calendar-entry-range-overlay-border-style',
      description: 'Border style for range overlay edges.',
      default: 'dashed',
    },
    {
      name: '--ard-calendar-entry-today-border-color',
      description: 'Border color used for today in calendar grids.',
      inheritsFrom: '--ard-detail',
      default: 'rgba(0, 0, 0, 30%)',
    },
    {
      name: '--ard-calendar-entry-today-selected-border',
      description: 'Border used for today when selected.',
      inheritsFrom: '--ard-bg',
      default: '2px solid rgba(255, 255, 255, 100%)',
    },
    {
      name: '--ard-calendar-entry-highlighted-overlay-opacity',
      description: 'Opacity of a highlighted entry overlay.',
      default: '20%',
    },
    {
      name: '--ard-calendar-entry-selected-overlay-opacity',
      description: 'Opacity of a selected entry overlay.',
      default: '100%',
    },
    {
      name: '--ard-calendar-entry-selected-range-overlay-opacity',
      description: 'Opacity of in-range selected date overlays.',
      default: '12%',
    },
    {
      name: '--ard-calendar-entry-disabled-overlay-opacity',
      description: 'Opacity of disabled entry overlays.',
      default: '50%',
    },
    {
      name: '--ard-calendar-entry-disabled-highlighted-overlay-opacity',
      description: 'Opacity of highlighted disabled entries.',
      default: '15%',
    },
    {
      name: '--ard-calendar-entry-disabled-opacity',
      description: 'Opacity of disabled calendars and entries.',
      default: '50%',
    },
  ],
};
