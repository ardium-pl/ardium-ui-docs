import { StylingPageData } from 'src/app/components/styling-page';

export const RadioStylingData: StylingPageData = {
  name: 'Radio Button',
  variables: [
    {
      name: '--ard-radio-font-size',
      description: 'Font size of radio labels and control content.',
      inheritsFrom: '--ard-form-field-font-size',
      default: '1rem',
    },
    {
      name: '--ard-radio-group-gap',
      description: 'Gap between radios in a group.',
      default: '0.5rem 1rem',
    },
    {
      name: '--ard-radio-gap',
      description: 'Gap between the radio indicator and its label.',
      default: '0.75rem',
    },
    {
      name: '--ard-radio-size',
      description: 'Size of the outer radio circle.',
      default: '1.25em',
    },
    {
      name: '--ard-radio-outer-border-width',
      description: 'Border width of the outer radio circle.',
      default: '0.125em',
    },
    {
      name: '--ard-radio-border-radius',
      description: 'Border radius of radio circles and overlays.',
      default: '9999px',
    },
    {
      name: '--ard-radio-inner-circle-inset',
      description: 'Inset used to size the selected inner circle.',
      default: '25%',
    },
    {
      name: '--ard-radio-focus-overlay-size',
      description: 'Size of the radio focus overlay outside the indicator.',
      default: '0.375em',
    },
    {
      name: '--ard-radio-hitbox-offset',
      description: 'Offset that expands the clickable hitbox around the radio.',
      default: '-0.375em',
    },
    {
      name: '--ard-radio-hover-overlay-opacity',
      description: 'Overlay opacity on hover.',
      default: '7.5%',
    },
    {
      name: '--ard-radio-focus-overlay-opacity',
      description: 'Overlay opacity when focused.',
      default: '15%',
    },
    {
      name: '--ard-radio-active-overlay-opacity',
      description: 'Overlay opacity while active/pressed.',
      default: '25%',
    },
    {
      name: '--ard-radio-transition-duration',
      description: 'Transition duration for radio animation states.',
      default: '0.2s',
    },
    {
      name: '--ard-radio-disabled-opacity',
      description: 'Opacity applied to disabled radios.',
      default: '50%',
    },
    {
      name: '--ard-radio-readonly-cursor',
      description: 'Cursor used for readonly radio buttons.',
      inheritsFrom: '--ard-readonly-cursor',
      default: 'default',
    },
  ],
};
