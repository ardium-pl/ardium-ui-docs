import { StylingPageData } from 'src/app/components/styling-page';

export const CheckboxListStylingData: StylingPageData = {
  name: 'Checkbox List',
  variables: [
    {
      name: '--ard-checkbox-list-padding',
      description: 'Padding of the checkbox list container.',
      default: '0.375rem 0',
    },
    {
      name: '--ard-checkbox-list-item-hover-opacity',
      description: 'Opacity of the hover overlay for list items.',
      default: '5%',
    },
    {
      name: '--ard-checkbox-list-item-active-opacity',
      description: 'Opacity of the active/pressed overlay for list items.',
      default: '15%',
    },
    {
      name: '--ard-checkbox-list-item-height',
      description: 'Minimum height of each list item in default mode.',
      default: '3rem',
    },
    {
      name: '--ard-checkbox-list-item-height-compact',
      description: 'Height of each list item in compact mode.',
      default: '2rem',
    },
    {
      name: '--ard-checkbox-list-checkbox-min-width',
      description: 'Minimum width allocated for the checkbox area.',
      default: '1.25rem',
    },
    {
      name: '--ard-checkbox-list-checkbox-padding',
      description: 'Padding around each checkbox inside list rows.',
      default: '0.625rem',
    },
    {
      name: '--ard-checkbox-list-item-padding',
      description: 'Padding of each list row.',
      default: '0 0.5rem 0 0',
    },
    {
      name: '--ard-checkbox-list-gap',
      description: 'Gap between rows in default mode.',
      default: '0',
    },
    {
      name: '--ard-checkbox-list-gap-compact',
      description: 'Gap between rows in compact mode.',
      default: '0',
    },
    {
      name: '--ard-checkbox-list-item-gap',
      description: 'Gap between checkbox and label in each row.',
      default: '0.5rem',
    },
    {
      name: '--ard-checkbox-list-item-gap-compact',
      description: 'Gap between checkbox and label in compact mode.',
      default: '0.325rem',
    },
    {
      name: '--ard-checkbox-list-disabled-opacity',
      description: 'Opacity applied to disabled list items.',
      default: '50%',
    },
    {
      name: '--ard-checkbox-list-readonly-cursor',
      description: 'Cursor used when the checkbox list is readonly.',
      inheritsFrom: '--ard-readonly-cursor',
      default: 'default',
    },
  ],
};
