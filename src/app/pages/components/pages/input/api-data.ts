import { ApiPageData } from 'src/app/components/api-page';

export const InputApiData: ApiPageData = {
  name: 'Input',
  modules: [
    {
      name: 'ArdiumInputModule',
      exports: 'ArdiumInputComponent',
    },
  ],
  components: [
    {
      name: 'ArdiumInputComponent',
      selector: 'ard-input',
      exportedFrom: 'ArdiumInputModule',
      description:
        'Single-line text input component with clearable behavior, and support for prefix, suffix, and placeholder templates.',
      inputs: [
        {
          name: 'htmlId',
          type: 'string',
          description: 'Optional id value forwarded to the internal <code>input</code> element.',
          required: false,
        },
        {
          name: 'name',
          type: 'string',
          description: 'Optional name attribute of the internal native input.',
          default: `''`,
          required: false,
        },
        {
          name: 'placeholder',
          type: 'string',
          description: 'Placeholder text displayed when the input has no visible value.',
          default: `''`,
          required: false,
        },
        {
          name: 'type',
          type: 'ArdInputType',
          description:
            'Native text input type. Accepts values such as <code>text</code>, <code>email</code>, and <code>search</code>.',
          default: `'text'`,
          required: false,
        },
        {
          name: 'appearance',
          type: 'FormElementAppearance',
          description: 'Visual appearance style of the input frame.',
          default: `FormElementAppearance.Outlined`,
          required: false,
        },
        {
          name: 'variant',
          type: 'FormElementVariant',
          description: 'Shape variant of the input frame.',
          default: `FormElementVariant.Rounded`,
          required: false,
        },
        {
          name: 'alignText',
          type: 'SimpleOneAxisAlignment',
          description: 'Horizontal alignment of both text value and placeholder.',
          default: `SimpleOneAxisAlignment.Left`,
          required: false,
        },
        {
          name: 'compact',
          type: 'BooleanLike',
          description: 'Enables compact size and spacing for dense layouts.',
          default: 'false',
          required: false,
        },
        {
          name: 'clearable',
          type: 'BooleanLike',
          description: 'Shows a clear button when the input currently has a value.',
          default: 'false',
          required: false,
        },
        {
          name: 'clearButtonTitle',
          type: 'string',
          description: 'Accessible title attribute of the clear button.',
          default: `'Clear'`,
          required: false,
        },
        {
          name: 'autoTrim',
          type: 'BooleanLike',
          description: 'Automatically trims leading and trailing whitespace when the input loses focus.',
          default: 'false',
          required: false,
        },
        {
          name: 'maxLength',
          type: 'NumberLike',
          description: 'Maximum number of characters allowed in the input.',
          required: false,
        },
        {
          name: 'inputAttrs',
          type: 'Record<string, any>',
          description: 'Additional HTML attributes applied to the internal native input element.',
          default: '{}',
          required: false,
        },
        {
          name: 'disabled',
          type: 'BooleanLike',
          description: 'Disables interaction and removes the component from keyboard tab order.',
          default: 'false',
          required: false,
        },
        {
          name: 'readonly',
          type: 'BooleanLike',
          description: 'Keeps the value readable while preventing user edits.',
          default: 'false',
          required: false,
        },
        {
          name: 'tabIndex',
          type: 'NumberLike',
          description: 'Native input tab index; becomes -1 while disabled.',
          default: '0',
          required: false,
        },
        {
          name: 'invalid',
          type: 'boolean',
          description: 'Marks the input control invalid.',
          default: 'false',
          required: false,
        },
        {
          name: 'touched',
          type: 'boolean',
          description: 'Marks the input control touched.',
          default: 'false',
          required: false,
        },
        {
          name: 'required',
          type: 'BooleanLike',
          description: 'Marks the input required.',
          default: 'false',
          required: false,
        },
        {
          name: 'isSuccess',
          type: 'BooleanLike',
          description: 'Controls successful form-field state styling.',
          default: 'false',
          required: false,
        },
        {
          name: 'hasError',
          type: 'boolean | undefined',
          description: 'Explicitly controls error state or derives it from touched and invalid state.',
          required: false,
        },
      ],
      twoWayBindings: [
        {
          name: 'value',
          type: 'string',
          description: 'Current value of the input component.',
          required: false,
        },
      ],
      outputs: [
        {
          name: 'valueChange',
          type: 'string',
          description: 'Emitted when the model value changes.',
        },
        {
          name: 'input',
          type: 'string',
          description: 'Emitted when the input text changes.',
        },
        {
          name: 'clear',
          type: 'MouseEvent',
          description: 'Emitted when the clear button is used.',
        },
        {
          name: 'focus',
          type: 'FocusEvent',
          description: 'Emitted when the input receives focus.',
        },
        {
          name: 'blur',
          type: 'FocusEvent',
          description: 'Emitted when the input loses focus.',
        },
        {
          name: 'touch',
          type: 'void',
          description: 'Emitted when the control becomes touched after blur.',
        },
        {
          name: 'change',
          type: 'string',
          description: 'Deprecated. Use <code>valueChange</code> instead.',
          deprecated: true,
        },
      ],
      validationErrors: [
        {
          name: 'maxlength',
          type: '{ requiredLength: number; actualLength: number }',
          description: 'The text is longer than allowed by <code>[maxLength]</code>.',
        },
      ],
      publicMethods: [
        {
          name: 'focus',
          params: [],
          returnType: 'void',
          description: 'Moves focus to the internal native input.',
        },
        {
          name: 'blur',
          params: [],
          returnType: 'void',
          description: 'Removes focus from the internal native input.',
        },
        {
          name: 'onClearButtonClick',
          params: [
            {
              name: 'event',
              type: 'MouseEvent',
              required: true,
            },
          ],
          returnType: 'void',
          description: 'Clears the input value from the clear button.',
        },
      ],
      templates: [
        {
          name: 'Placeholder Template',
          selector: 'ng-template[ard-placeholder-tmp]',
          description: 'Custom template used for rendering placeholder content.',
          context: [
            {
              name: '$implicit',
              type: 'string',
              description: 'Current placeholder text.',
            },
            {
              name: 'placeholder',
              type: 'string',
              description: 'Current placeholder text.',
            },
          ],
          defaultHtmlContent: `<div class="ard-placeholder">{{ placeholder() }}</div>`,
        },
        {
          name: 'Prefix Template',
          selector: 'ng-template[ard-prefix-tmp]',
          description: 'Custom content projected before the input element.',
          defaultHtmlContent: '',
        },
        {
          name: 'Suffix Template',
          selector: 'ng-template[ard-suffix-tmp]',
          description: 'Custom content projected after the input element.',
          defaultHtmlContent: '',
        },
      ],
    },
  ],
  injectionTokens: [
    {
      name: 'ARD_SIMPLE_INPUT_DEFAULTS',
      type: 'ArdInputDefaults',
      description: 'Used to provide default values for all Input component settings.',
      allOptional: false,
    },
  ],
  interfaces: [
    {
      name: 'ArdInputDefaults',
      description: 'Type used for providing default values for Input.',
    },
  ],
  functions: [
    {
      name: 'provideInputDefaults',
      description: 'Function used to provide default values for Input, merging them with library defaults.',
      returnType: 'Provider',
      params: [
        {
          name: 'config',
          type: 'Partial<ArdInputDefaults>',
          description: 'Object containing new default values for Input.',
        },
      ],
    },
  ],
};
