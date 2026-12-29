import { SupportedLanguage } from 'src/app/components/code/code.types';
import { ExceptionsPageData } from 'src/app/components/exceptions-page/exceptions-page.types';

export const CheckboxListExceptionsData: ExceptionsPageData = {
  name: 'Checkbox List',
  exceptions: [
    {
      name: 'ArdiumCheckboxListComponent',
      exceptions: [
        {
          code: 'ARD-FT3000m',
          exceptionText:
            'a multiselectable <ard-checkbox-list> expects its value to be an array, got "<i>value</i>".',
          description: [
            'This exception is raised when a non-array value is provided for checkbox list selection.',
            'Checkbox List is a multiselect component, so <code>[value]</code> must always be an array.',
          ],
          exampleResults: [
            {
              code: `<ard-checkbox-list [options]="['A', 'B']" [value]="'A'"></ard-checkbox-list>`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-FT3000m: a multiselectable <ard-checkbox-list> expects its value to be an array, got "A".',
            },
          ],
        },
        {
          code: 'ARD-FT3002',
          exceptionText:
            'Setting object <i>value</i> as your value is not allowed unless [compareWith] is used.',
          description: [
            'This error is emitted when object values are used without providing <code>[compareWith]</code>.',
            'Object identity cannot be reliably matched by default, so provide a custom comparer when using objects as values.',
          ],
          exampleResults: [
            {
              code: `<ard-checkbox-list [options]="[{ id: 1, label: 'Alpha' }]" [value]="[{ id: 1, label: 'Alpha' }]" valueFrom="id"></ard-checkbox-list>`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-FT3002: Setting object {"id":1,"label":"Alpha"} as your value is not allowed unless [compareWith] is used.',
            },
          ],
        },
        {
          code: 'ARD-WA3003',
          exceptionText: 'Couldn\'t find an item with value <i>value</i>. Value will be ignored.',
          description: [
            'This warning is emitted when a value in <code>[value]</code> does not exist in <code>[options]</code>.',
            'Unknown values are ignored and removed from the resulting selected value list.',
          ],
        },
      ],
    },
  ],
};
