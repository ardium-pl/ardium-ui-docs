import { SupportedLanguage } from 'src/app/components/code/code.types';
import { ExceptionsPageData } from 'src/app/components/exceptions-page/exceptions-page.types';

export const SelectExceptionsData: ExceptionsPageData = {
  name: 'Select',
  exceptions: [
    {
      name: 'ArdiumSelectComponent',
      exceptions: [
        {
          code: 'ARD-WA0000',
          exceptionText:
            '[valueFrom] can only point to a property of a primitive type. Define [compareWith] if using objects as a value is needed.',
          description: [
            'This warning is emitted by when selected values are object-like and no <code>[compareWith]</code> function is provided.',
            'Provide <code>[compareWith]</code> and compare by a stable field (for example id) whenever option values are objects.',
          ],
          exampleResults: [
            {
              code: `<ard-select
  [options]="[{ user: { id: 1, name: 'Alice' } }]"
  valueFrom="user"
  [value]="{ id: 1, name: 'Alice' }"
></ard-select>`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-WA0000: [valueFrom] can only point to a property of a primitive type. Define [compareWith] if using objects as a value is needed.',
            },
          ],
        },
        {
          code: 'ARD-WA0001',
          exceptionText: 'The value "<value>" does not match any of the available options.',
          description: [
            'This warning is emitted by when one of the selected values does not match any of the available options.',
          ],
          exampleResults: [
            {
              code: `<ard-select
  [options]="['A', 'B']"
  [value]="'C'"
></ard-select>`,
              codeLanguage: SupportedLanguage.HTML,
              result: 'ARD-WA0001: The value "C" does not match any of the available options.',
            },
          ],
        },
        {
          code: 'ARD-NF0002',
          exceptionText: 'Failed to add a custom option. The promise was rejected with the following error:',
          description: [
            'This non-fatal error is emitted when <code>[addCustom]</code> returns a rejected Promise.',
            'Return a resolved Promise or handle/recover errors inside your custom add function to avoid rejection.',
          ],
          exampleResults: [
            {
              code: `<ard-select
  [options]="['A', 'B']"
  searchable
  [addCustom]="async () => { throw new Error('Rejected by API'); }"
></ard-select>`,
              codeLanguage: SupportedLanguage.HTML,
              result: 'ARD-NF0002: Failed to add a custom option. The promise was rejected with the following error:',
            },
          ],
        },
        {
          code: 'ARD-WA0003',
          exceptionText:
            'Available options have changed and the following selected values are no longer available and have been unselected: <values>',
          description: [
            'This warning is emitted when the available options have changed and some selected values are no longer available.',
            'Ensure that the selected values always exist in the available options to avoid this warning.',
          ],
          exampleResults: [
            {
              code: `<ard-select
  [options]="['A', 'B', 'C']"
  [value]="['A', 'B', 'C']"
></ard-select>

<!-- Later in the code, the options change -->
<!-- [options]="['A']" -->
`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-WA0003: Available options have changed and the following selected values are no longer available and have been unselected: B, C',
            },
          ],
        },
      ],
    },
  ],
};
