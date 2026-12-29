import { StylingPageData } from 'src/app/components/styling-page';

export const ProgressCircleStylingData: StylingPageData = {
  name: 'Progress Circle',
  variables: [
    {
      name: '--ard-progress-circle-size',
      description: 'Width and height of the progress circle.',
      default: '3em',
    },
    {
      name: '--ard-progress-circle-colorless-background-color',
      description: 'Background color used by the colorless appearance.',
      default: 'rgba(0, 0, 0, 20%)',
    },
    {
      name: '--ard-progress-circle-colorless-background-opacity',
      description: 'Opacity of the colorless appearance background.',
      default: '100%',
    },
    {
      name: '--ard-progress-circle-colored-background-opacity',
      description: 'Opacity of the colored appearance background.',
      default: '25%',
    },
    {
      name: '--ard-progress-circle-value-font-size',
      description: 'Font size of the center value label.',
      default: '0.875em',
    },
  ],
};
