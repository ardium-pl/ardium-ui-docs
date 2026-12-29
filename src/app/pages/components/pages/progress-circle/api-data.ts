import { ApiPageData } from 'src/app/components/api-page';

export const ProgressCircleApiData: ApiPageData = {
  name: 'Progress Circle',
  modules: [
    {
      name: 'ArdiumProgressCircleModule',
      exports: 'ArdiumProgressCircleComponent',
    },
  ],
  components: [
    {
      name: 'ArdiumProgressCircleComponent',
      selector: 'ard-progress-circle',
      exportedFrom: 'ArdiumProgressCircleModule',
      description:
        'Circular progress indicator component with configurable appearance, variant, direction, and value template support.',
      inputs: [
        {
          name: 'value',
          type: 'NumberLike',
          description: 'Current progress value used for fill calculation.',
          default: '0',
          required: false,
        },
        {
          name: 'max',
          type: 'NumberLike',
          description: 'Maximum value used as the completion denominator.',
          default: '100',
          required: false,
        },
        {
          name: 'appearance',
          type: 'ProgressCircleAppearance',
          description: 'Visual appearance mode of the circle background.',
          default: `ProgressCircleAppearance.Transparent`,
          required: false,
        },
        {
          name: 'color',
          type: 'SimpleComponentColor',
          description: 'Accent color used for the progress fill.',
          default: `'primary'`,
          required: false,
        },
        {
          name: 'variant',
          type: 'ProgressCircleVariant',
          description: 'Visual variant of the circle. Use <code>full</code> or <code>ring</code>.',
          default: `ProgressCircleVariant.Full`,
          required: false,
        },
        {
          name: 'hideValue',
          type: 'BooleanLike',
          description: 'Hides the center value text when set to true.',
          default: 'false',
          required: false,
        },
        {
          name: 'reverse',
          type: 'BooleanLike',
          description: 'Reverses the fill direction of the progress arc.',
          default: 'false',
          required: false,
        },
      ],
      templates: [
        {
          name: 'Value Template',
          selector: 'ng-template[ard-value-tmp]',
          description: 'Custom template used for rendering center value content.',
          context: [
            {
              name: '$implicit',
              type: 'number',
              description: 'Current percentage value.',
            },
            {
              name: 'value',
              type: 'number',
              description: 'Current raw value.',
            },
            {
              name: 'max',
              type: 'number',
              description: 'Configured max value.',
            },
            {
              name: 'percentValue',
              type: 'number',
              description: 'Current completion percentage.',
            },
          ],
          defaultHtmlContent: `{{ percentValue | number: '1.0-0' }}%`,
        },
      ],
    },
  ],
  directives: [
    {
      name: 'ArdProgressCircleValueTemplateDirective',
      selector: 'ard-progress-circle > ng-template[ard-value-tmp]',
      exportedFrom: 'ArdiumProgressCircleModule',
      description: 'Marks the custom center value template.',
    },
  ],
  injectionTokens: [
    {
      name: 'ARD_PROGRESS_CIRCLE_DEFAULTS',
      type: 'ArdProgressCircleDefaults',
      description: 'Used to provide default values for all Progress Circle inputs.',
      allOptional: false,
    },
  ],
  enums: [
    {
      name: 'ProgressCircleAppearance',
      description: 'Controls the progress circle background appearance.',
      definition: "export const ProgressCircleAppearance = { Transparent: 'transparent', Colorless: 'colorless', Colored: 'colored' } as const;",
    },
    {
      name: 'ProgressCircleVariant',
      description: 'Controls whether the progress circle is rendered full or as a ring.',
      definition: "export const ProgressCircleVariant = { Full: 'full', Ring: 'ring' } as const;",
    },
  ],
  interfaces: [
    {
      name: 'ArdProgressCircleDefaults',
      description: 'Type used for providing default values for the Progress Circle.',
    },
    {
      name: 'ProgressCircleValueContext',
      description: 'Template context type for custom center value rendering.',
    },
  ],
  functions: [
    {
      name: 'provideProgressCircleDefaults',
      description: 'Function used to provide default values for Progress Circle, merging them with library defaults.',
      returnType: 'Provider',
      params: [
        {
          name: 'config',
          type: 'Partial<ArdProgressCircleDefaults>',
          description: 'Object containing new default values for Progress Circle.',
        },
      ],
    },
  ],
};
