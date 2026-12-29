import { StylingPageData } from 'src/app/components/styling-page';

export const InputStylingData: StylingPageData = {
  name: 'Input',
  variables: [
    {
      name: '--ard-input-height',
      description: 'Height of the input component.',
      inheritsFrom: '--ard-form-field-height',
      default: '2.3125rem',
    },
    {
      name: '--ard-input-height-compact',
      description: 'Height of the input component in compact mode.',
      inheritsFrom: '--ard-form-field-height-compact',
      default: '1.6875rem',
    },
    {
      name: '--ard-input-gap',
      description: 'Gap between projected content and the input element.',
      default: '0.625rem',
    },
    {
      name: '--ard-input-font-size',
      description: 'Font size of input text.',
      inheritsFrom: '--ard-form-field-font-size',
      default: '1rem',
    },
    {
      name: '--ard-input-font-size-compact',
      description: 'Font size of input text in compact mode.',
      inheritsFrom: '--ard-form-field-font-size-compact',
      default: '0.875rem',
    },
    {
      name: '--ard-input-line-height',
      description: 'Line height of input text.',
      default: '1.25',
    },
    {
      name: '--ard-input-line-height-compact',
      description: 'Line height of input text in compact mode.',
      default: '1',
    },
    {
      name: '--ard-input-font-weight',
      description: 'Font weight of input text.',
      default: '400',
    },
    {
      name: '--ard-input-padding-top',
      description: 'Top padding of the input container.',
      inheritsFrom: '--ard-form-field-padding-top',
      default: '0',
    },
    {
      name: '--ard-input-padding-right',
      description: 'Right padding of the input container.',
      inheritsFrom: '--ard-form-field-padding-right',
      default: '0.375rem',
    },
    {
      name: '--ard-input-padding-bottom',
      description: 'Bottom padding of the input container.',
      inheritsFrom: '--ard-form-field-padding-bottom',
      default: '0',
    },
    {
      name: '--ard-input-padding-left',
      description: 'Left padding of the input container.',
      inheritsFrom: '--ard-form-field-padding-left',
      default: '0.375rem',
    },
    {
      name: '--ard-input-padding-top-compact',
      description: 'Top padding of the input container in compact mode.',
      inheritsFrom: '--ard-form-field-padding-top-compact',
      default: '0',
    },
    {
      name: '--ard-input-padding-right-compact',
      description: 'Right padding of the input container in compact mode.',
      inheritsFrom: '--ard-form-field-padding-right-compact',
      default: '0.375rem',
    },
    {
      name: '--ard-input-padding-bottom-compact',
      description: 'Bottom padding of the input container in compact mode.',
      inheritsFrom: '--ard-form-field-padding-bottom-compact',
      default: '0',
    },
    {
      name: '--ard-input-padding-left-compact',
      description: 'Left padding of the input container in compact mode.',
      inheritsFrom: '--ard-form-field-padding-left-compact',
      default: '0.375rem',
    },
    {
      name: '--ard-input-color',
      description: 'Text color of the input value.',
      inheritsFrom: '--ard-text',
      default: 'rgba(0, 0, 0, 100%)',
    },
    {
      name: '--ard-input-placeholder-color',
      description: 'Text color of the placeholder.',
      inheritsFrom: '--ard-text',
      default: 'rgba(0, 0, 0, 100%)',
    },
    {
      name: '--ard-input-placeholder-opacity',
      description: 'Opacity of placeholder text.',
      default: '60%',
    },
    {
      name: '--ard-input-readonly-cursor',
      description: 'Cursor displayed when the input is readonly.',
      inheritsFrom: '--ard-readonly-cursor',
      default: 'default',
    },
    {
      name: '--ard-input-min-width',
      description: 'Minimum width of the host <code>ard-input</code> element.',
      default: '10rem',
    },
    {
      name: '--ard-input-max-width',
      description: 'Maximum width of the host <code>ard-input</code> element.',
      default: '100%',
    },
  ],
};
