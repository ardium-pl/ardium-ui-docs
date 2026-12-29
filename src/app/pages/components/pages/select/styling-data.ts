import { StylingPageData } from 'src/app/components/styling-page';

export const SelectStylingData: StylingPageData = {
  name: 'Select',
  variables: [
    {
      name: '--ard-select-gap',
      description: 'Gap between value content and control actions in default density.',
      default: '0.625rem',
    },
    {
      name: '--ard-select-gap-compact',
      description: 'Gap between value content and control actions in compact density.',
      default: '0.5rem',
    },
    {
      name: '--ard-select-controls-gap',
      description: 'Gap between clear and dropdown controls.',
      default: '0.625rem',
    },
    {
      name: '--ard-select-controls-gap-compact',
      description: 'Compact gap between clear and dropdown controls.',
      default: '0.5rem',
    },
    {
      name: '--ard-select-padding',
      description: 'Inner select control padding in default density.',
      default: '0 1em 0 0.375em',
    },
    {
      name: '--ard-select-padding-compact',
      description: 'Inner select control padding in compact density.',
      default: '0 0.625em 0 0.375em',
    },
    {
      name: '--ard-select-search-min-width',
      description: 'Minimum width reserved for searchable input area.',
      default: '10ch',
    },
    {
      name: '--ard-select-dropdown-arrow-active-transform',
      description: 'Transform applied to the arrow when dropdown is open.',
      default: 'rotate(180deg)',
    },
    {
      name: '--ard-select-dropdown-arrow-transition',
      description: 'Transition used for dropdown arrow animation.',
      default: '0.2s ease-in-out',
    },
    {
      name: '--ard-select-multiselect-padding',
      description: 'Vertical padding used in multiselect value container.',
      default: '0.25em 0',
    },
    {
      name: '--ard-select-multiselect-chip-gap',
      description: 'Gap between rendered chips in multiselect mode.',
      default: '0.375rem',
    },
    {
      name: '--ard-select-dropdown-max-height',
      description: 'Maximum dropdown panel height before scrolling.',
      default: '15em',
    },
    {
      name: '--ard-select-dropdown-padding',
      description: 'Padding of dropdown panel content wrapper.',
      default: '0.375em 0.625em',
    },
    {
      name: '--ard-select-dropdown-option-padding',
      description: 'Padding for each dropdown option item.',
      default: '0.375em 0.625em',
    },
    {
      name: '--ard-select-dropdown-option-selected-font-weight',
      description: 'Font weight of selected option entries.',
      default: '500',
    },
    {
      name: '--ard-select-dropdown-option-disabled-opacity',
      description: 'Opacity applied to disabled dropdown options.',
      default: '50%',
    },
    {
      name: '--ard-select-dropdown-optgroup-label-font-size',
      description: 'Font size of option group labels.',
      default: '0.875em',
    },
    {
      name: '--ard-select-dropdown-optgroup-label-font-weight',
      description: 'Font weight of option group labels.',
      default: '600',
    },
    {
      name: '--ard-select-dropdown-add-custom-gap',
      description: 'Gap between add-custom icon and label.',
      default: '0.375rem',
    },
    {
      name: '--ard-select-dropdown-add-custom-label-font-size',
      description: 'Font size of add-custom action label.',
      default: '85%',
    },
  ],
};
