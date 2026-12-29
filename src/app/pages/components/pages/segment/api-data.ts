import { ApiPageData } from 'src/app/components/api-page';

export const SegmentApiData: ApiPageData = {
  name: 'Segment',
  modules: [
    {
      name: 'ArdiumSegmentModule',
      description: 'Declares and exports the Segment component and option template directive.',
      exports: ['ArdiumSegmentComponent', 'ArdSegmentOptionTemplateDirective'],
    },
  ],
  components: [
    {
      name: 'ArdiumSegmentComponent',
      selector: 'ard-segment',
      exportedFrom: 'ArdiumSegmentModule',
      description: 'Selectable option group with primitive/object option mapping, single/multiple selection, wrapping, uniform widths, and keyboard navigation.',
      inputs: [
        { name: 'options', type: 'any[]', description: 'Source options displayed by Segment.', default: '[]', required: false },
        { name: 'valueFrom', type: 'string', description: 'Property path used to derive an option value.', default: 'value', required: false },
        { name: 'labelFrom', type: 'string', description: 'Property path used to derive an option label.', default: 'label', required: false },
        { name: 'disabledFrom', type: 'string', description: 'Property path used to derive option disabled state.', default: 'disabled', required: false },
        { name: 'compareWith', type: 'CompareWithFn | null', description: 'Custom function used to compare selected values with option values.', default: 'undefined', required: false },
        { name: 'invertDisabled', type: 'BooleanLike', description: 'Inverts the mapped disabled flag.', default: 'false', required: false },
        { name: 'multiselectable', type: 'BooleanLike', description: 'Enables array-based multiple selection.', default: 'false', required: false },
        { name: 'requireValue', type: 'BooleanLike', description: 'Requires at least one selected value in single-select mode.', default: 'false', required: false },
        { name: 'maxLength', type: 'number | null', description: 'Maximum number of selected values in multiple-select mode.', default: 'null', required: false },
        { name: 'appearance', type: 'SegmentAppearance', description: 'Visual background and border appearance.', default: 'SegmentAppearance.Outlined', required: false },
        { name: 'variant', type: 'SegmentVariant', description: 'Shape and connected-option variant.', default: 'SegmentVariant.RoundedConnected', required: false },
        { name: 'color', type: 'ComponentColor', description: 'Accent color used for selected and highlighted states.', default: 'Primary', required: false },
        { name: 'align', type: 'OneAxisAlignment', description: 'Horizontal alignment of option content.', default: 'OneAxisAlignment.Center', required: false },
        { name: 'iconBased', type: 'BooleanLike', description: 'Optimizes layout for icon-oriented option content.', default: 'false', required: false },
        { name: 'compact', type: 'BooleanLike', description: 'Uses compact row height and spacing.', default: 'false', required: false },
        { name: 'autoFocus', type: 'BooleanLike', description: 'Moves focus into Segment after content initialization.', default: 'false', required: false },
        { name: 'uniformWidths', type: 'BooleanLike', description: 'Distributes equal widths across options in each row.', default: 'false', required: false },
        { name: 'itemsPerRow', type: 'NumberLike', description: 'Maximum number of options in each row; Infinity disables wrapping.', default: 'Infinity', required: false },
        { name: 'disabled', type: 'BooleanLike', description: 'Disables the complete Segment control.', default: 'false', required: false },
        { name: 'readonly', type: 'BooleanLike', description: 'Keeps selection visible while preventing changes.', default: 'false', required: false },
        { name: 'tabIndex', type: 'NumberLike', description: 'Component tab index; becomes -1 while disabled.', default: '0', required: false },
        { name: 'invalid', type: 'boolean', description: 'Marks the control invalid.', default: 'false', required: false },
        { name: 'touched', type: 'boolean', description: 'Marks the control touched.', default: 'false', required: false },
        { name: 'required', type: 'BooleanLike', description: 'Marks the segment control required.', default: 'false', required: false },
        { name: 'isSuccess', type: 'BooleanLike', description: 'Controls successful form-field state styling.', default: 'false', required: false },
        { name: 'htmlId', type: 'string', description: 'Host id applied to Segment.', required: false },
        { name: 'name', type: 'string', description: 'Form control name.', default: "''", required: false },
        { name: 'hasError', type: 'boolean | undefined', description: 'Explicit or derived form-field error state.', required: false },
      ],
      twoWayBindings: [
        { name: 'value', type: 'any[] | any', description: 'Selected value; array in multiselectable mode, otherwise a primitive or object value.', required: false },
      ],
      outputs: [
        { name: 'valueChange', type: 'any[] | any', description: 'Emitted when the selected value changes.' },
        { name: 'add', type: 'any[]', description: 'Emitted with option values newly selected.' },
        { name: 'remove', type: 'any[]', description: 'Emitted with option values removed from selection.' },
        { name: 'focus', type: 'FocusEvent', description: 'Emitted when Segment receives focus.' },
        { name: 'blur', type: 'FocusEvent', description: 'Emitted when Segment loses focus.' },
        { name: 'touch', type: 'void', description: 'Emitted when the control becomes touched.' },
        { name: 'change', type: 'never', description: 'Deprecated inherited output. Use valueChange instead.', deprecated: true },
        { name: 'selectedChange', type: 'never', description: 'Deprecated. Use valueChange instead.', deprecated: true },
      ],
      validationErrors: [
        {
          name: 'maxlength',
          type: '{ requiredLength: number; actualLength: number }',
          description:
            'More options are selected than allowed by <code>[maxLength]</code>. Only in multiple-select mode.',
        },
      ],
      publicMethods: [
        { name: 'selectItem', params: [{ name: 'items', type: 'ArdOptionSimple[]', required: true }], returnType: 'void', description: 'Selects one or more option items.' },
        { name: 'unselectItem', params: [{ name: 'items', type: 'ArdOptionSimple[]', required: true }], returnType: 'void', description: 'Unselects one or more option items.' },
        { name: 'toggleItem', params: [{ name: 'item', type: 'ArdOptionSimple', required: true }], returnType: 'void', description: 'Toggles an option item.' },
        { name: 'focus', params: [], returnType: 'void', description: 'Moves focus to Segment.' },
        { name: 'blur', params: [], returnType: 'void', description: 'Removes focus from Segment.' },
      ],
      templates: [
        {
          name: 'Option Template',
          selector: 'ng-template[ard-segm-option-tmp]',
          description: 'Custom renderer for each Segment option.',
          defaultHtmlContent: '{{ item.label }}',
          context: [
            { name: '$implicit', type: 'ArdOptionSimple', description: 'Current option item.' },
            { name: 'item', type: 'ArdOptionSimple', description: 'Current option item.' },
            { name: 'index', type: 'number', description: 'Index of the current option.' },
            { name: 'value', type: 'any', description: 'Resolved option value.' },
            { name: 'label', type: 'string', description: 'Resolved option label.' },
            { name: 'selected', type: 'boolean', description: 'Whether the option is selected.' },
            { name: 'highlighted', type: 'boolean', description: 'Whether the option is highlighted.' },
            { name: 'disabled', type: 'boolean', description: 'Whether the option is disabled.' },
            { name: 'itemData', type: 'object', description: 'Original source object or primitive wrapper.' },
          ],
        },
      ],
    },
  ],
  directives: [
    {
      name: 'ArdSegmentOptionTemplateDirective',
      selector: 'ng-template[ard-segm-option-tmp]',
      exportedFrom: 'ArdiumSegmentModule',
      description: 'Marks the custom option template projected into Segment.',
    },
  ],
  injectionTokens: [
    { name: 'ARD_SEGMENT_DEFAULTS', type: 'InjectionToken<ArdSegmentDefaults>', description: 'Provides default values for Segment.', allOptional: false },
  ],
  interfaces: [
    { name: 'ArdSegmentDefaults', description: 'Complete default configuration for Segment.' },
  ],
  enums: [
    {
      name: 'SegmentAppearance',
      description: 'Segment appearance modes.',
      definition: "export const SegmentAppearance = { Outlined: 'outlined', Transparent: 'transparent', Filled: 'filled', FilledStrong: 'filled-strong', OutlinedStrong: 'outlined-strong' } as const;",
    },
    {
      name: 'SegmentVariant',
      description: 'Segment shape and connected-option variants.',
      definition: "export const SegmentVariant = { Rounded: 'rounded', Sharp: 'sharp', Pill: 'pill', RoundedConnected: 'rounded-connected', SharpConnected: 'sharp-connected', PillConnected: 'pill-connected' } as const;",
    },
  ],
  functions: [
    {
      name: 'provideSegmentDefaults',
      description: 'Provides application-wide default values for Segment.',
      returnType: 'Provider',
      params: [{ name: 'config', type: 'Partial<ArdSegmentDefaults>', description: 'Segment default overrides.' }],
    },
  ],
};
