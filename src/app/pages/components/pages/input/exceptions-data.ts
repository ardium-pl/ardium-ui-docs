import { SupportedLanguage } from 'src/app/components/code/code.types';
import { ExceptionsPageData } from 'src/app/components/exceptions-page/exceptions-page.types';

export const InputExceptionsData: ExceptionsPageData = {
  name: 'Input',
  exceptions: [
    {
      name: 'ArdiumInputComponent',
      exceptions: [
        {
          code: 'ARD-WA0020',
          exceptionText:
            'Trying to set <ard-input>\'s value to "<i>value</i>" (of type <i>type</i>), expected string or null.',
          description: [
            'This warning is emitted when a non-string and non-null value is assigned to <code>&lt;ard-input&gt;</code>.',
            'The component normalizes such values to strings, but the assignment still indicates invalid usage.',
          ],
          exampleResults: [
            {
              code: `<ard-input [value]="123"></ard-input>`,
              codeLanguage: SupportedLanguage.HTML,
              result:
                'ARD-WA0020: Trying to set <ard-input>\'s value to "123" (of type number), expected string or null.',
            },
          ],
        },
      ],
    },
  ],
};
