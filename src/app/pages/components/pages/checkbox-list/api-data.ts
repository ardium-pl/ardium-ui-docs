import { ApiPageData } from 'src/app/components/api-page';

export const CheckboxListApiData: ApiPageData = {
  name: 'Checkbox List',
  modules: [
    {
      name: 'ArdiumCheckboxListModule',
      exports: 'ArdiumCheckboxListComponent',
    },
  ],
  components: [
    {
      name: 'ArdiumCheckboxListComponent',
      selector: 'ard-checkbox-list',
      exportedFrom: 'ArdiumCheckboxListModule',
      description:
        'Multi-select list component built on checkbox items, with support for custom option mapping, alignment, compact mode, and templates.',
      inputs: [
        {
          name: 'options',
          type: 'any[]',
          description: 'List of source option objects used to generate checkbox list items.',
          required: false,
        },
        {
          name: 'valueFrom',
          type: 'string',
          description: 'Name of the field used as option value when mapping source objects.',
          default: `'value'`,
          required: false,
        },
        {
          name: 'labelFrom',
          type: 'string',
          description: 'Name of the field used as label text when mapping source objects.',
          default: `'label'`,
          required: false,
        },
        {
          name: 'disabledFrom',
          type: 'string',
          description: 'Name of the field used as option disabled state when mapping source objects.',
          default: `'disabled'`,
          required: false,
        },
        {
          name: 'compareWith',
          type: 'CompareWithFn | null',
          description: 'Custom comparison function used to match selected values with option values.',
          default: 'null',
          required: false,
        },
        {
          name: 'invertDisabled',
          type: 'BooleanLike',
          description: 'Inverts option-level disabled mapping when set to true.',
          default: 'false',
          required: false,
        },
        {
          name: 'maxLength',
          type: 'NumberLike',
          description: 'Maximum number of items that can be selected at once.',
          default: 'Infinity',
          required: false,
        },
        {
          name: 'color',
          type: 'ComponentColor',
          description: 'Color variant applied to selected checkboxes.',
          default: `'primary'`,
          required: false,
        },
        {
          name: 'align',
          type: 'CheckboxListAlignType',
          description:
            'Layout alignment mode for checkbox and label positioning. Supports <code>left-clumped</code>, <code>left-split</code>, <code>right-split</code>, and <code>right-clumped</code>.',
          default: `CheckboxListAlignType.LeftClumped`,
          required: false,
        },
        {
          name: 'compact',
          type: 'BooleanLike',
          description: 'Enables compact item spacing and reduced row height.',
          default: 'false',
          required: false,
        },
        {
          name: 'disabled',
          type: 'BooleanLike',
          description: 'Disables interaction for the whole checkbox list.',
          default: 'false',
          required: false,
        },
        {
          name: 'readonly',
          type: 'BooleanLike',
          description: 'Prevents value changes while preserving readability of list state.',
          default: 'false',
          required: false,
        },
        {
          name: 'tabIndex',
          type: 'NumberLike',
          description: 'Tab index of the checkbox list; becomes -1 while disabled.',
          default: '0',
          required: false,
        },
        {
          name: 'invalid',
          type: 'boolean',
          description: 'Marks the checkbox list control invalid.',
          default: 'false',
          required: false,
        },
        {
          name: 'touched',
          type: 'boolean',
          description: 'Marks the checkbox list control touched.',
          default: 'false',
          required: false,
        },
        {
          name: 'required',
          type: 'BooleanLike',
          description: 'Marks the checkbox list control required.',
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
          description: 'Host id applied to the checkbox list.',
          required: false,
        },
        {
          name: 'name',
          type: 'string',
          description: 'Form control name.',
          default: "''",
          required: false,
        },
        {
          name: 'hasError',
          type: 'boolean | undefined',
          description: 'Explicitly controls error state or derives it from touched and invalid state.',
          required: false,
        },
        {
          name: 'maxSelectedItems',
          type: 'NumberLike',
          description: 'Deprecated. Use <code>[maxLength]</code> instead.',
          deprecated: true,
          required: false,
        },
        {
          name: 'items',
          type: 'any[]',
          description: 'Deprecated. Use <code>[options]</code> instead.',
          deprecated: true,
          required: false,
        },
        {
          name: 'selected',
          type: 'any[]',
          description: 'Deprecated. Use <code>[value]</code> or <code>[(value)]</code> instead.',
          deprecated: true,
          required: false,
        },
      ],
      twoWayBindings: [
        {
          name: 'value',
          type: 'any[]',
          description: 'Array of currently selected option values.',
          required: false,
        },
      ],
      outputs: [
        {
          name: 'valueChange',
          type: 'any[]',
          description: 'Emitted when the array of selected values changes.',
        },
        {
          name: 'focus',
          type: 'FocusEvent',
          description: 'Emitted when the checkbox list receives focus.',
        },
        {
          name: 'blur',
          type: 'FocusEvent',
          description: 'Emitted when the checkbox list loses focus.',
        },
        {
          name: 'touch',
          type: 'void',
          description: 'Emitted when the control becomes touched after blur or item interaction.',
        },
        {
          name: 'selectedChange',
          type: 'never',
          description: 'Deprecated. Use <code>valueChange</code> instead.',
          deprecated: true,
        },
        {
          name: 'change',
          type: 'never',
          description: 'Deprecated. Use <code>valueChange</code> instead.',
          deprecated: true,
        },
      ],
      validationErrors: [
        {
          name: 'maxlength',
          type: '{ requiredLength: number; actualLength: number }',
          description: 'More options are selected than allowed by <code>[maxLength]</code>.',
        },
      ],
      publicMethods: [
        {
          name: 'selectItem',
          params: [
            {
              name: 'item',
              type: 'ArdOptionSimple',
              required: true,
            },
          ],
          returnType: 'void',
          description: 'Selects an option item.',
        },
        {
          name: 'unselectItem',
          params: [
            {
              name: 'item',
              type: 'ArdOptionSimple',
              required: true,
            },
          ],
          returnType: 'void',
          description: 'Unselects an option item.',
        },
        {
          name: 'toggleItem',
          params: [
            {
              name: 'item',
              type: 'ArdOptionSimple',
              required: true,
            },
          ],
          returnType: 'void',
          description: 'Toggles an option item between selected and unselected.',
        },
        {
          name: 'focus',
          params: [],
          returnType: 'void',
          description: 'Moves focus to the checkbox list.',
        },
        {
          name: 'blur',
          params: [],
          returnType: 'void',
          description: 'Removes focus from the checkbox list.',
        },
      ],
      templates: [
        {
          name: 'Checkbox Template',
          selector: 'ng-template[ard-checkbox-tmp]',
          description: 'Custom template used for rendering each checkbox icon in the list.',
          defaultHtmlContent: '',
        },
        {
          name: 'Label Template',
          selector: 'ng-template[ard-label-tmp]',
          description: 'Custom template used for rendering each item label.',
          context: [
            {
              name: '$implicit',
              type: 'ArdOptionSimple',
              description: 'Current option item object.',
            },
            {
              name: 'item',
              type: 'ArdOptionSimple',
              description: 'Current option item object.',
            },
            {
              name: 'index',
              type: 'number',
              description: 'Index of the current option in the rendered list.',
            },
            {
              name: 'value',
              type: 'any',
              description: 'Value of the current option item.',
            },
            {
              name: 'label',
              type: 'string',
              description: 'Label text of the current option item.',
            },
            {
              name: 'selected',
              type: 'boolean',
              description: 'Whether the current item is selected.',
            },
            {
              name: 'highlighted',
              type: 'boolean',
              description: 'Whether the current item is highlighted by hover/focus.',
            },
            {
              name: 'itemData',
              type: 'object',
              description: 'Original source object used to create this option item.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Whether the current item is disabled.',
            },
          ],
          defaultHtmlContent: '{{ label }}',
        },
      ],
    },
  ],
  injectionTokens: [
    {
      name: 'ARD_CHECKBOX_LIST_DEFAULTS',
      type: 'ArdCheckboxListDefaults',
      description: 'Used to provide default values for all Checkbox List inputs.',
      allOptional: false,
    },
  ],
  interfaces: [
    {
      name: 'ArdCheckboxListDefaults',
      description: 'Type used for providing default values for the Checkbox List.',
    },
  ],
  functions: [
    {
      name: 'provideCheckboxListDefaults',
      description: 'Function used to provide default values for Checkbox List, merging them with library defaults.',
      returnType: 'Provider',
      params: [
        {
          name: 'config',
          type: 'Partial<ArdCheckboxListDefaults>',
          description: 'Object containing new default values for Checkbox List.',
        },
      ],
    },
  ],
};
