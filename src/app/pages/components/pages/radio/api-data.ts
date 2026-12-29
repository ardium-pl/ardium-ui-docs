import { ApiPageData } from 'src/app/components/api-page';

export const RadioApiData: ApiPageData = {
  name: 'Radio Button',
  modules: [
    {
      name: 'ArdiumRadioModule',
      exports: ['ArdiumRadioGroupComponent', 'ArdiumRadioComponent'],
    },
  ],
  components: [
    {
      name: 'ArdiumRadioComponent',
      selector: 'ard-radio',
      exportedFrom: 'ArdiumRadioModule',
      description:
        'Single radio button option component that can be used standalone or inside an <code>ard-radio-group</code>.',
      inputs: [
        {
          name: 'htmlId',
          type: 'string',
          description: 'Optional id assigned to the internal native radio input element.',
          required: false,
        },
        {
          name: 'selected',
          type: 'BooleanLike',
          description: 'Selection state of the radio button.',
          default: 'false',
          required: false,
        },
        {
          name: 'value',
          type: 'any',
          description: 'Value represented by this radio button in a radio group.',
          required: false,
        },
        {
          name: 'color',
          type: 'SimpleComponentColor',
          description: 'Accent color of the selected radio indicator.',
          default: `'primary'`,
          required: false,
        },
        {
          name: 'tabIndex',
          type: 'NumberLike',
          description: 'Tab index of the focusable radio button element.',
          default: '0',
          required: false,
        },
        {
          name: 'disabled',
          type: 'BooleanLike',
          description: 'Disables interaction and keyboard focus.',
          default: 'false',
          required: false,
        },
        {
          name: 'readonly',
          type: 'BooleanLike',
          description: 'Prevents changing selection while preserving visual state and readability.',
          default: 'false',
          required: false,
        },
        {
          name: 'name',
          type: 'string | null',
          description: 'Native radio name; radio groups assign this automatically.',
          required: false,
        },
      ],
      twoWayBindings: [
        {
          name: 'selected',
          type: 'boolean',
          description: 'Two-way binding for the selected state of the radio.',
          required: false,
        },
      ],
      outputs: [
        {
          name: 'selectedChange',
          type: 'boolean',
          description: 'Emitted whenever the selected state changes.',
        },
        {
          name: 'select',
          type: 'void',
          description: 'Emitted when the radio becomes selected.',
        },
        {
          name: 'unselect',
          type: 'void',
          description: 'Emitted when the radio becomes unselected.',
        },
        {
          name: 'touch',
          type: 'void',
          description: 'Emitted when the radio is marked as touched.',
        },
        {
          name: 'focus',
          type: 'FocusEvent',
          description: 'Emitted when the radio receives focus.',
        },
        {
          name: 'blur',
          type: 'FocusEvent',
          description: 'Emitted when the radio loses focus.',
        },
        {
          name: 'change',
          type: 'void',
          description: 'Deprecated inherited radio selection output.',
          deprecated: true,
        },
      ],
      publicMethods: [
        {
          name: 'toggleSelected',
          params: [],
          returnType: 'void',
          description: 'Toggles between selected and unselected.',
        },
        {
          name: 'select',
          params: [],
          returnType: 'void',
          description: 'Sets the radio to selected.',
        },
        {
          name: 'unselect',
          params: [],
          returnType: 'void',
          description: 'Sets the radio to unselected.',
        },
        {
          name: 'focus',
          params: [],
          returnType: 'void',
          description: 'Moves focus to the radio.',
        },
        {
          name: 'blur',
          params: [],
          returnType: 'void',
          description: 'Removes focus from the radio.',
        },
        {
          name: 'markForCheck',
          params: [],
          returnType: 'void',
          description: 'Marks the radio for change detection.',
        },
      ],
    },
    {
      name: 'ArdiumRadioGroupComponent',
      selector: 'ard-radio-group',
      exportedFrom: 'ArdiumRadioModule',
      description: 'Container that coordinates selection across child radio buttons.',
      inputs: [
        {
          name: 'name',
          type: 'string',
          description: 'Name of the radio group. Child radios inherit this name.',
          default: `''`,
          required: false,
        },
        {
          name: 'readonly',
          type: 'BooleanLike',
          description: 'Sets all child radios to readonly state.',
          default: 'false',
          required: false,
        },
        {
          name: 'disabled',
          type: 'BooleanLike',
          description: 'Disables interaction for all child radios via inherited form-field behavior.',
          default: 'false',
          required: false,
        },
        {
          name: 'tabIndex',
          type: 'NumberLike',
          description: 'Tab index inherited by the group control.',
          default: '0',
          required: false,
        },
        {
          name: 'invalid',
          type: 'boolean',
          description: 'Marks the radio group invalid.',
          default: 'false',
          required: false,
        },
        {
          name: 'touched',
          type: 'boolean',
          description: 'Marks the radio group touched.',
          default: 'false',
          required: false,
        },
        {
          name: 'required',
          type: 'BooleanLike',
          description: 'Marks the radio group required.',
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
          name: 'htmlId',
          type: 'string',
          description: 'Host id for the radio group.',
          required: false,
        },
        {
          name: 'hasError',
          type: 'boolean | undefined',
          description: 'Explicit or derived error state.',
          required: false,
        },
      ],
      twoWayBindings: [
        {
          name: 'value',
          type: 'any',
          description: 'Current value selected in the radio group.',
          required: false,
        },
      ],
      outputs: [
        {
          name: 'valueChange',
          type: 'any',
          description: 'Emitted when the selected radio value changes.',
        },
        {
          name: 'focus',
          type: 'FocusEvent',
          description: 'Emitted when a child radio receives focus.',
        },
        {
          name: 'blur',
          type: 'FocusEvent',
          description: 'Emitted when focus leaves the radio group.',
        },
        {
          name: 'touch',
          type: 'void',
          description: 'Emitted when the radio group becomes touched.',
        },
      ],
      publicMethods: [
        {
          name: 'focus',
          params: [],
          returnType: 'void',
          description: 'Moves focus to the radio group.',
        },
        {
          name: 'blur',
          params: [],
          returnType: 'void',
          description: 'Removes focus from the radio group.',
        },
      ],
      contentChildren: [
        {
          selector: 'ArdiumRadioComponent',
          description: 'Radio button options inside the group.',
        },
      ],
    },
  ],
  injectionTokens: [
    {
      name: 'ARD_RADIO_DEFAULTS',
      type: 'ArdRadioDefaults',
      description: 'Used to provide default values for radio button inputs.',
      allOptional: false,
    },
  ],
  interfaces: [
    {
      name: 'ArdRadioDefaults',
      description: 'Type used for providing default values for the Radio component.',
    },
  ],
  functions: [
    {
      name: 'provideRadioDefaults',
      description: 'Function used to provide default values for Radio, merging them with library defaults.',
      returnType: 'Provider',
      params: [
        {
          name: 'config',
          type: 'Partial<ArdRadioDefaults>',
          description: 'Object containing new default values for Radio.',
        },
      ],
    },
  ],
};
